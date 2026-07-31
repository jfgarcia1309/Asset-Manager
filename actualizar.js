/**
 * actualizar.js — Sincronizador DATOS.xlsx → Dashboard USO Movistar México
 *
 * Uso:
 *   node actualizar.js
 *
 * Lee automáticamente:  datos/DATOS.xlsx
 * Actualiza:            artifacts/chip-dashboard/src/data/registros.json
 *
 * Columnas requeridas en DATOS.xlsx:
 *   Asesor | DN | Nombre Cliente | USO
 *
 * Valores aceptados en la columna USO:
 *   - Cualquier estado del sistema (ej. "YA TIENE EL CHIP", "PENDIENTE", etc.)
 *   - "SI" / "SÍ"  →  se mapea a "YA TIENE EL CHIP"
 *   - "NO"         →  se mapea a "NO VA A RECLAMAR EL CHIP"
 *   - Vacío / en blanco → se ignora (no actualiza ese registro)
 */

'use strict';

const XLSX  = require('xlsx');
const fs    = require('fs');
const path  = require('path');

// ─── Rutas ────────────────────────────────────────────────────────────────────
const EXCEL_PATH     = path.join(__dirname, 'datos', 'DATOS.xlsx');
const REGISTROS_PATH = path.join(
  __dirname,
  'artifacts', 'chip-dashboard', 'src', 'data', 'registros.json'
);

// ─── Estados válidos del sistema ──────────────────────────────────────────────
const ESTADOS_VALIDOS = new Set([
  'PENDIENTE',
  'YA TIENE EL CHIP',
  'EN ESPERA DEL CHIP',
  'YA LE LLEGÓ EL CHIP A DOMICILIO',
  'PASA A RECLAMAR EL CHIP',
  'NO LE LLEGÓ EL CHIP',
  'NO CONTACTO',
  'NO VA A RECLAMAR EL CHIP',
  'NO LE ENTREGAN EL CHIP',
]);

// ─── Normalización del valor USO ──────────────────────────────────────────────
/**
 * Convierte el valor crudo de la columna USO al estado interno del sistema.
 * Retorna null si el valor está vacío o no es reconocible.
 */
function normalizarUSO(valor) {
  if (valor === null || valor === undefined) return null;

  const v = String(valor).trim().toUpperCase();

  if (!v) return null;

  // Coincidencia directa con un estado conocido
  if (ESTADOS_VALIDOS.has(v)) return v;

  // Atajos comunes
  if (v === 'SI' || v === 'SÍ' || v === 'YES' || v === '1') {
    return 'YA TIENE EL CHIP';
  }
  if (v === 'NO' || v === '0') {
    return 'NO VA A RECLAMAR EL CHIP';
  }

  return null; // valor no reconocido
}

// ─── Lógica principal ─────────────────────────────────────────────────────────
function main() {
  console.log('='.repeat(60));
  console.log('  ACTUALIZADOR — DASHBOARD USO MOVISTAR MÉXICO');
  console.log('='.repeat(60));

  // 1. Verificar existencia del archivo Excel
  if (!fs.existsSync(EXCEL_PATH)) {
    console.error(`\n❌  No se encontró el archivo Excel:`);
    console.error(`    ${EXCEL_PATH}`);
    console.error('\n   Crea el archivo con las columnas: Asesor | DN | Nombre Cliente | USO\n');
    process.exit(1);
  }

  // 2. Leer Excel
  console.log(`\n📂  Leyendo Excel: ${EXCEL_PATH}`);
  const workbook  = XLSX.readFile(EXCEL_PATH);
  const sheetName = workbook.SheetNames[0];
  const sheet     = workbook.Sheets[sheetName];
  const filas     = XLSX.utils.sheet_to_json(sheet, { defval: '' });

  if (!filas.length) {
    console.warn('⚠️   El archivo Excel está vacío. No hay cambios que aplicar.\n');
    process.exit(0);
  }

  console.log(`    Hoja: "${sheetName}"  |  Filas encontradas: ${filas.length}`);

  // 3. Verificar columnas requeridas
  const columnas = Object.keys(filas[0]);
  const required = ['DN', 'USO'];
  for (const col of required) {
    if (!columnas.includes(col)) {
      console.error(`\n❌  Columna obligatoria no encontrada: "${col}"`);
      console.error(`    Columnas detectadas: ${columnas.join(', ')}`);
      console.error('    El archivo debe tener: Asesor | DN | Nombre Cliente | USO\n');
      process.exit(1);
    }
  }

  // 4. Leer registros actuales del dashboard
  if (!fs.existsSync(REGISTROS_PATH)) {
    console.error(`\n❌  No se encontró el archivo de registros:`);
    console.error(`    ${REGISTROS_PATH}\n`);
    process.exit(1);
  }

  const registros = JSON.parse(fs.readFileSync(REGISTROS_PATH, 'utf-8'));
  console.log(`\n📋  Registros en el dashboard: ${registros.length}`);

  // Índice por DN para búsqueda rápida (un DN puede tener múltiples registros)
  const indicePorDN = {};
  registros.forEach((reg, idx) => {
    const dn = String(reg.dn).trim();
    if (!indicePorDN[dn]) indicePorDN[dn] = [];
    indicePorDN[dn].push(idx);
  });

  // 5. Procesar cada fila del Excel
  console.log('\n🔄  Procesando filas...\n');

  let actualizados  = 0;
  let sinCambio     = 0;
  let noEncontrados = 0;
  let invalidos     = 0;
  const ahora = new Date().toISOString();

  filas.forEach((fila, i) => {
    const dnRaw    = fila['DN'];
    const usoRaw   = fila['USO'];
    const asesor   = fila['Asesor']          || '';
    const cliente  = fila['Nombre Cliente']  || '';

    const dn       = String(dnRaw).trim();
    const nuevoEstado = normalizarUSO(usoRaw);

    const prefijo = `  Fila ${String(i + 2).padStart(3)}: DN=${dn.padEnd(12)} USO="${usoRaw}"`;

    // Valor USO vacío o irreconocible → ignorar
    if (!nuevoEstado) {
      if (String(usoRaw).trim() === '') {
        console.log(`${prefijo}  →  ⏭️  (vacío, se omite)`);
      } else {
        console.log(`${prefijo}  →  ⚠️  Valor USO no reconocido, se omite`);
        invalidos++;
      }
      return;
    }

    // Buscar registro(s) coincidentes por DN
    const indices = indicePorDN[dn];
    if (!indices || indices.length === 0) {
      console.log(`${prefijo}  →  ❓  DN no encontrado en el dashboard`);
      noEncontrados++;
      return;
    }

    // Actualizar todos los registros con ese DN
    indices.forEach((idx) => {
      const reg = registros[idx];
      if (reg.estado === nuevoEstado) {
        console.log(`${prefijo}  →  ✅  Sin cambio (ya es "${nuevoEstado}")`);
        sinCambio++;
      } else {
        const estadoAnterior = reg.estado;
        registros[idx] = {
          ...reg,
          estado:    nuevoEstado,
          updatedAt: ahora,
        };
        console.log(`${prefijo}  →  🔄  "${estadoAnterior}" → "${nuevoEstado}"`);
        actualizados++;
      }
    });
  });

  // 6. Guardar registros actualizados
  fs.writeFileSync(
    REGISTROS_PATH,
    JSON.stringify(registros, null, 2),
    'utf-8'
  );

  // 7. Resumen final
  console.log('\n' + '─'.repeat(60));
  console.log('  RESUMEN');
  console.log('─'.repeat(60));
  console.log(`  ✅  Registros actualizados : ${actualizados}`);
  console.log(`  ⏭️   Sin cambio             : ${sinCambio}`);
  console.log(`  ❓  DN no encontrado       : ${noEncontrados}`);
  console.log(`  ⚠️   Valores inválidos      : ${invalidos}`);
  console.log('─'.repeat(60));

  if (actualizados > 0) {
    console.log(`\n🚀  Archivo actualizado: ${REGISTROS_PATH}`);
    console.log('    El dashboard se recargará automáticamente si está en ejecución.\n');
  } else {
    console.log('\n   No hubo cambios que aplicar.\n');
  }
}

main();

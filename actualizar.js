/**
 * actualizar.js — Sincronizador DATOS.xlsx → Dashboard USO Movistar México
 *
 * Uso:
 *   node actualizar.js
 *
 * Lee automáticamente:
 *   datos/DATOS.xlsx  →  hoja "USO"        → registros.json
 *                     →  hoja "COMISIONES" → comisiones.json
 *
 * Columnas requeridas en la hoja USO:
 *   Asesor | DN | Nombre Cliente | USO
 *
 * Valores aceptados en la columna USO:
 *   - Cualquier estado del sistema (ej. "YA TIENE EL CHIP", "PENDIENTE", etc.)
 *   - "SI" / "SÍ"  →  se mapea a "YA TIENE EL CHIP"
 *   - "NO"         →  se mapea a "NO VA A RECLAMAR EL CHIP"
 *   - Vacío / en blanco → se ignora (no actualiza ese registro)
 *
 * Columnas requeridas en la hoja COMISIONES:
 *   Piso | Líneas Mínimas | Líneas Máximas | Comisión
 */

'use strict';

const XLSX = require('xlsx');
const fs   = require('fs');
const path = require('path');

// ─── Rutas ────────────────────────────────────────────────────────────────────
const EXCEL_PATH      = path.join(__dirname, 'datos', 'DATOS.xlsx');
const REGISTROS_PATH  = path.join(__dirname, 'artifacts', 'chip-dashboard', 'src', 'data', 'registros.json');
const COMISIONES_PATH = path.join(__dirname, 'artifacts', 'chip-dashboard', 'src', 'data', 'comisiones.json');
const CONFIG_PATH     = path.join(__dirname, 'artifacts', 'chip-dashboard', 'src', 'data', 'config.json');
const ADVISORS_PATH   = path.join(__dirname, 'artifacts', 'chip-dashboard', 'src', 'data', 'advisors.json');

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
function normalizarUSO(valor) {
  if (valor === null || valor === undefined) return null;
  const v = String(valor).trim().toUpperCase();
  if (!v) return null;
  if (ESTADOS_VALIDOS.has(v)) return v;
  if (v === 'SI' || v === 'SÍ' || v === 'YES' || v === '1') return 'YA TIENE EL CHIP';
  if (v === 'NO' || v === '0') return 'NO VA A RECLAMAR EL CHIP';
  return null;
}

// ─── Procesar hoja USO ────────────────────────────────────────────────────────
function procesarUSO(workbook) {
  const sheetName = workbook.SheetNames.find(n => n.trim().toUpperCase() === 'USO');
  if (!sheetName) {
    console.warn('⚠️   No se encontró la hoja "USO" en el Excel. Se omite actualización de registros.');
    return;
  }

  const sheet = workbook.Sheets[sheetName];
  const filas = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  console.log(`\n📋  Hoja USO — Filas encontradas: ${filas.length}`);

  if (!filas.length) {
    console.warn('    La hoja USO está vacía.');
    return;
  }

  const columnas = Object.keys(filas[0]);
  for (const col of ['DN', 'USO']) {
    if (!columnas.includes(col)) {
      console.error(`\n❌  Columna obligatoria no encontrada en hoja USO: "${col}"`);
      console.error(`    Columnas detectadas: ${columnas.join(', ')}`);
      return;
    }
  }

  const registros = JSON.parse(fs.readFileSync(REGISTROS_PATH, 'utf-8'));
  console.log(`    Registros en el dashboard: ${registros.length}`);

  const indicePorDN = {};
  registros.forEach((reg, idx) => {
    const dn = String(reg.dn).trim();
    if (!indicePorDN[dn]) indicePorDN[dn] = [];
    indicePorDN[dn].push(idx);
  });

  console.log('\n🔄  Procesando filas USO...\n');
  let actualizados = 0, sinCambio = 0, noEncontrados = 0, invalidos = 0;
  const ahora = new Date().toISOString();

  filas.forEach((fila, i) => {
    const dn          = String(fila['DN']).trim();
    const usoRaw      = fila['USO'];
    const nuevoEstado = normalizarUSO(usoRaw);
    const prefijo     = `  Fila ${String(i + 2).padStart(3)}: DN=${dn.padEnd(12)} USO="${usoRaw}"`;

    if (!nuevoEstado) {
      if (String(usoRaw).trim() === '') {
        console.log(`${prefijo}  →  ⏭️  (vacío, se omite)`);
      } else {
        console.log(`${prefijo}  →  ⚠️  Valor no reconocido, se omite`);
        invalidos++;
      }
      return;
    }

    const indices = indicePorDN[dn];
    if (!indices || !indices.length) {
      console.log(`${prefijo}  →  ❓  DN no encontrado`);
      noEncontrados++;
      return;
    }

    indices.forEach(idx => {
      const reg = registros[idx];
      if (reg.estado === nuevoEstado) {
        console.log(`${prefijo}  →  ✅  Sin cambio ("${nuevoEstado}")`);
        sinCambio++;
      } else {
        const anterior = reg.estado;
        registros[idx] = { ...reg, estado: nuevoEstado, updatedAt: ahora };
        console.log(`${prefijo}  →  🔄  "${anterior}" → "${nuevoEstado}"`);
        actualizados++;
      }
    });
  });

  fs.writeFileSync(REGISTROS_PATH, JSON.stringify(registros, null, 2), 'utf-8');

  console.log('\n' + '─'.repeat(56));
  console.log('  RESUMEN USO');
  console.log('─'.repeat(56));
  console.log(`  ✅  Actualizados  : ${actualizados}`);
  console.log(`  ⏭️   Sin cambio    : ${sinCambio}`);
  console.log(`  ❓  No encontrados: ${noEncontrados}`);
  console.log(`  ⚠️   Inválidos     : ${invalidos}`);
  if (actualizados > 0) {
    console.log(`\n🚀  registros.json actualizado.`);
  }
}

// ─── Procesar hoja COMISIONES ─────────────────────────────────────────────────
function procesarCOMISIONES(workbook) {
  const sheetName = workbook.SheetNames.find(n => n.trim().toUpperCase() === 'COMISIONES');
  if (!sheetName) {
    console.warn('\n⚠️   No se encontró la hoja "COMISIONES" en el Excel. Se omite actualización de comisiones.');
    return;
  }

  const sheet = workbook.Sheets[sheetName];
  const filas = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  console.log(`\n💰  Hoja COMISIONES — Filas encontradas: ${filas.length}`);

  if (!filas.length) {
    console.warn('    La hoja COMISIONES está vacía.');
    return;
  }

  const columnas = Object.keys(filas[0]);
  const required = ['Piso', 'Líneas Mínimas', 'Líneas Máximas', 'Comisión'];
  for (const col of required) {
    if (!columnas.includes(col)) {
      console.error(`\n❌  Columna obligatoria no encontrada en hoja COMISIONES: "${col}"`);
      console.error(`    Columnas detectadas: ${columnas.join(', ')}`);
      return;
    }
  }

  const comisiones = [];
  filas.forEach((fila, i) => {
    // Piso: accept "PISO 1", "Piso 1", or plain "1"
    const pisoRaw = String(fila['Piso']).trim();
    const pisoNum = parseInt(pisoRaw.replace(/[^0-9]/g, ''), 10);
    if (isNaN(pisoNum)) {
      console.warn(`  Fila ${i + 2}: valor de Piso inválido ("${pisoRaw}"), se omite.`);
      return;
    }

    // Líneas Mínimas / Máximas — numeric
    const minVal = parseInt(String(fila['Líneas Mínimas']).replace(/[^0-9]/g, ''), 10);
    let   maxVal = parseInt(String(fila['Líneas Máximas']).replace(/[^0-9]/g, ''), 10);
    if (isNaN(minVal)) {
      console.warn(`  Fila ${i + 2}: Líneas Mínimas inválidas, se omite.`);
      return;
    }
    if (isNaN(maxVal)) maxVal = 999; // treat ∞ / blank as top floor

    // Comisión — strip currency symbols, dots, commas
    const comRaw = String(fila['Comisión']).replace(/[$,.]/g, '').trim();
    const comVal = parseInt(comRaw, 10);
    if (isNaN(comVal)) {
      console.warn(`  Fila ${i + 2}: Comisión inválida ("${fila['Comisión']}"), se usa 0.`);
    }

    const entry = {
      floor:      pisoNum,
      label:      `PISO ${pisoNum}`,
      min:        minVal,
      max:        maxVal,
      commission: isNaN(comVal) ? 0 : comVal,
    };

    console.log(`  Fila ${String(i + 2).padStart(3)}: ${entry.label}  ${entry.min}–${entry.max === 999 ? '∞' : entry.max} líneas  $${entry.commission.toLocaleString('es-CO')}`);
    comisiones.push(entry);
  });

  // Sort by floor number ascending
  comisiones.sort((a, b) => a.floor - b.floor);

  fs.writeFileSync(COMISIONES_PATH, JSON.stringify(comisiones, null, 2), 'utf-8');
  console.log(`\n🚀  comisiones.json actualizado (${comisiones.length} pisos).`);
}

// ─── Procesar hoja ASESORES ───────────────────────────────────────────────────
function procesarASESORES(workbook) {
  const sheetName = workbook.SheetNames.find(n => n.trim().toUpperCase() === 'ASESORES');
  if (!sheetName) {
    console.warn('\n⚠️   No se encontró la hoja "ASESORES". Se conserva la lista actual.');
    return;
  }

  const sheet = workbook.Sheets[sheetName];
  const filas = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  console.log(`\n👥  Hoja ASESORES — Filas encontradas: ${filas.length}`);

  if (!filas.length) {
    console.warn('    La hoja ASESORES está vacía.');
    return;
  }

  // Accept "Nombre" or "Asesor" as column name
  const columnas = Object.keys(filas[0]);
  const nameCol = columnas.find(c => ['NOMBRE', 'ASESOR'].includes(c.trim().toUpperCase()));
  if (!nameCol) {
    console.error(`\n❌  Columna "Nombre" no encontrada en hoja ASESORES.`);
    console.error(`    Columnas detectadas: ${columnas.join(', ')}`);
    return;
  }

  const advisors = [];
  filas.forEach((fila, i) => {
    const nombre = String(fila[nameCol]).trim();
    if (!nombre) return;
    advisors.push({ id: String(i + 1), name: nombre });
    console.log(`  ✅  Asesor ${i + 1}: ${nombre}`);
  });

  if (!advisors.length) {
    console.warn('    No se encontraron asesores válidos.');
    return;
  }

  fs.writeFileSync(ADVISORS_PATH, JSON.stringify(advisors, null, 2), 'utf-8');
  console.log(`\n🚀  advisors.json actualizado (${advisors.length} asesores).`);
}

// ─── Procesar hoja CONFIGURACION ─────────────────────────────────────────────
function procesarCONFIGURACION(workbook) {
  const sheetName = workbook.SheetNames.find(n => n.trim().toUpperCase() === 'CONFIGURACION');
  if (!sheetName) {
    console.warn('\n⚠️   No se encontró la hoja "CONFIGURACION". Se conservan las contraseñas actuales.');
    return;
  }

  const sheet = workbook.Sheets[sheetName];
  const filas = XLSX.utils.sheet_to_json(sheet, { defval: '' });
  console.log(`\n🔑  Hoja CONFIGURACION — Filas encontradas: ${filas.length}`);

  // Read existing config or start fresh
  let config = { passwordSupervisor: 'Colombia2040*', passwordExportacion: 'Colombia2040*' };
  if (fs.existsSync(CONFIG_PATH)) {
    try { config = JSON.parse(fs.readFileSync(CONFIG_PATH, 'utf-8')); } catch (_) {}
  }

  for (const fila of filas) {
    const param = String(fila['Parametro'] ?? '').trim();
    const valor = String(fila['Valor']     ?? '').trim();
    if (!param || !valor) continue;

    if (param === 'PasswordSupervisor') {
      config.passwordSupervisor = valor;
      console.log(`  ✅  PasswordSupervisor actualizado`);
    } else if (param === 'PasswordExportacion') {
      config.passwordExportacion = valor;
      console.log(`  ✅  PasswordExportacion actualizado`);
    } else {
      console.log(`  ⏭️  Parámetro desconocido ignorado: "${param}"`);
    }
  }

  fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2), 'utf-8');
  console.log(`\n🚀  config.json actualizado.`);
}

// ─── Lógica principal ─────────────────────────────────────────────────────────
function main() {
  console.log('='.repeat(60));
  console.log('  ACTUALIZADOR — DASHBOARD USO MOVISTAR MÉXICO');
  console.log('='.repeat(60));

  if (!fs.existsSync(EXCEL_PATH)) {
    console.error(`\n❌  No se encontró el archivo Excel:`);
    console.error(`    ${EXCEL_PATH}\n`);
    process.exit(1);
  }

  console.log(`\n📂  Leyendo: ${EXCEL_PATH}`);
  const workbook = XLSX.readFile(EXCEL_PATH);
  console.log(`    Hojas disponibles: ${workbook.SheetNames.join(', ')}`);

  procesarASESORES(workbook);
  procesarUSO(workbook);
  procesarCOMISIONES(workbook);
  procesarCONFIGURACION(workbook);

  console.log('\n' + '='.repeat(60));
  console.log('  El dashboard se recargará automáticamente.');
  console.log('='.repeat(60) + '\n');
}

main();

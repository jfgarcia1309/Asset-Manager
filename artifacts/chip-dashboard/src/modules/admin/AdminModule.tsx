/**
 * AdminModule — placeholder preparado para Sprint 4.
 *
 * Este módulo gestionará la lista de asesores desde la interfaz del supervisor
 * (alta, baja, edición de nombres) sin necesidad de modificar actualizar.js.
 *
 * Al completarse sustituirá la dependencia exclusiva de DATOS.xlsx para
 * la gestión de asesores, manteniendo DATOS.xlsx como fuente de carga masiva.
 *
 * Para activarlo en Sprint 4:
 *   1. Implementar los componentes dentro de este módulo.
 *   2. Agregar la ruta "/admin" en src/App.tsx (protegida por ADMIN_PASSWORD).
 *   3. Agregar un enlace en Header.tsx solo cuando la ruta sea "/admin".
 */

export type AdminAction =
  | { type: 'ADD_ADVISOR';    payload: { name: string } }
  | { type: 'REMOVE_ADVISOR'; payload: { id: string } }
  | { type: 'RENAME_ADVISOR'; payload: { id: string; name: string } }
  | { type: 'CHANGE_PASSWORD'; payload: { newPassword: string } };

// Placeholder — will render the Admin panel UI in Sprint 4.
export function AdminModule() {
  return null;
}

/**
 * DTO reducido para el Frontend (contrato BFF).
 *
 * Campos EXCLUIDOS intencionalmente por política de privacidad y seguridad:
 *   - pacienteRut           → datos sensibles del paciente
 *   - boxAtencion           → información operacional interna
 *   - observacionesInternas → notas clínicas confidenciales
 *   - sucursal              → dato de gestión administrativa interna
 *   - codigoArancelario     → código interno de facturación
 *   - valorConsulta         → arancel total (se reemplaza por copago calculado)
 */
export interface AtencionBffDto {
  /** Código identificador único de la atención médica (ej. AT-101) */
  id: string;

  /** Nombre del paciente formateado como "Inicial. Apellido" (ej. C. Valenzuela) */
  paciente: string;

  /** Nombre del médico formateado como "Inicial. Apellido" (ej. R. Munoz) */
  medico: string;

  /** Especialidad médica en minúsculas (ej. cardiologia) */
  especialidad: string;

  /** Fecha y hora de la cita en formato ISO 8601 */
  fechaHora: string;

  /** Previsión de salud: FONASA | ISAPRE | PARTICULAR */
  prevision: string;

  /** Estado administrativo de la cita (ej. CONFIRMADA, PENDIENTE, REALIZADA) */
  estado: string;

  /**
   * Copago calculado según previsión:
   *   FONASA     → 20% del valorConsulta
   *   ISAPRE     → 30% del valorConsulta
   *   PARTICULAR → 100% del valorConsulta
   */
  copago: number;
}

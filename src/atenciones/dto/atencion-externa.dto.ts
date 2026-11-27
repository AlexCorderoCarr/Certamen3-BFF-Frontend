/**
 * DTO que representa exactamente el esquema AtencionApi del swagger.yaml
 * expuesto por la API centralizada de SansanSalud en Mockoon (puerto 3001).
 */
export interface AtencionExternaDto {
  /** Código identificador único de la atención médica (ej. AT-101) */
  id: string;

  /** RUT del paciente (ej. 19876543-2) */
  pacienteRut: string;

  /** Nombre de pila del paciente */
  pacienteNombre: string;

  /** Apellido del paciente */
  pacienteApellido: string;

  /** Nombre de pila del médico tratante */
  medicoNombre: string;

  /** Apellido del médico tratante */
  medicoApellido: string;

  /** Especialidad médica registrada en mayúsculas (ej. CARDIOLOGIA) */
  especialidad: string;

  /** Fecha y hora de la cita en formato ISO 8601 (ej. 2026-12-01T09:30:00Z) */
  fechaHora: string;

  /** Previsión de salud: FONASA | ISAPRE | PARTICULAR */
  prevision: string;

  /** Valor arancelario total de la consulta en CLP */
  valorConsulta: number;

  /** Estado administrativo de la cita (ej. CONFIRMADA, PENDIENTE, REALIZADA) */
  estado: string;

  /** Ubicación física y box médico interno (ej. Box 304 - Piso 3) */
  boxAtencion: string;

  /** Notas clínicas confidenciales del hospital */
  observacionesInternas: string;

  /** Sucursal hospitalaria (ej. Clínica Viña del Mar) */
  sucursal: string;

  /** Código interno de facturación y arancel (ej. CARD-01-FON) */
  codigoArancelario: string;
}

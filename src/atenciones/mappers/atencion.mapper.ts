import { AtencionExternaDto } from '../dto/atencion-externa.dto';
import { AtencionBffDto } from '../dto/atencion-bff.dto';

/**
 * Mapper estático que transforma la respuesta cruda de la API externa
 * (AtencionExternaDto) al contrato reducido del Frontend (AtencionBffDto).
 */
export class AtencionMapper {
  /**
   * Formatea "Nombre" + "Apellido" → "N. Apellido"
   * Toma la primera letra del nombre, la convierte a mayúscula,
   * agrega punto y espacio, y concatena el apellido tal como viene.
   */
  private static formatearNombre(nombre: string, apellido: string): string {
    const inicial = nombre.trim().charAt(0).toUpperCase();
    return `${inicial}. ${apellido.trim()}`;
  }

  /**
   * Calcula el copago en CLP según la previsión del paciente (case-insensitive):
   *   FONASA     → 20% del valorConsulta
   *   ISAPRE     → 30% del valorConsulta
   *   PARTICULAR → 100% del valorConsulta
   * Si la previsión no coincide con ninguna de las anteriores, devuelve el 100%.
   */
  private static calcularCopago(prevision: string, valorConsulta: number): number {
    switch (prevision.toUpperCase().trim()) {
      case 'FONASA':
        return Math.round(valorConsulta * 0.2);
      case 'ISAPRE':
        return Math.round(valorConsulta * 0.3);
      case 'PARTICULAR':
      default:
        return Math.round(valorConsulta * 1.0);
    }
  }

  /**
   * Transforma un único AtencionExternaDto en AtencionBffDto.
   */
  static toDto(externa: AtencionExternaDto): AtencionBffDto {
    return {
      id: externa.id,
      paciente: AtencionMapper.formatearNombre(externa.pacienteNombre, externa.pacienteApellido),
      medico: AtencionMapper.formatearNombre(externa.medicoNombre, externa.medicoApellido),
      especialidad: externa.especialidad.toLowerCase(),
      fechaHora: externa.fechaHora,
      prevision: externa.prevision,
      estado: externa.estado,
      copago: AtencionMapper.calcularCopago(externa.prevision, externa.valorConsulta),
    };
  }

  /**
   * Transforma un arreglo de AtencionExternaDto en un arreglo de AtencionBffDto.
   */
  static toDtoList(externas: AtencionExternaDto[]): AtencionBffDto[] {
    return externas.map((e) => AtencionMapper.toDto(e));
  }
}

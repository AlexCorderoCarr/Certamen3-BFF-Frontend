import { Controller, Get, Param, HttpCode, HttpStatus } from '@nestjs/common';
import { AtencionesService } from './atenciones.service';
import { AtencionMapper } from './mappers/atencion.mapper';
import { AtencionBffDto } from './dto/atencion-bff.dto';

/**
 * Controlador REST del BFF para el recurso Atenciones.
 * Expone los endpoints al Frontend, aplicando siempre la transformación
 * mediante AtencionMapper antes de retornar la respuesta.
 */
@Controller('atenciones')
export class AtencionesController {
  constructor(private readonly atencionesService: AtencionesService) {}

  /**
   * GET /atenciones
   * Retorna la lista completa de atenciones transformadas al contrato BFF.
   * HTTP 200 en caso de éxito.
   */
  @Get()
  @HttpCode(HttpStatus.OK)
  async findAll(): Promise<AtencionBffDto[]> {
    const externas = await this.atencionesService.findAll();
    return AtencionMapper.toDtoList(externas);
  }

  /**
   * GET /atenciones/:id
   * Retorna el detalle de una atención transformada al contrato BFF.
   * HTTP 200 si existe, HTTP 404 si no existe, HTTP 500 si Mockoon está caído.
   */
  @Get(':id')
  @HttpCode(HttpStatus.OK)
  async findOne(@Param('id') id: string): Promise<AtencionBffDto> {
    const externa = await this.atencionesService.findOne(id);
    return AtencionMapper.toDto(externa);
  }
}

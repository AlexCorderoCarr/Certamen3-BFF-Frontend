import { AtencionExternaDto } from '../dto/atencion-externa.dto';
import { AtencionBffDto } from '../dto/atencion-bff.dto';
export declare class AtencionMapper {
    private static formatearNombre;
    private static calcularCopago;
    static toDto(externa: AtencionExternaDto): AtencionBffDto;
    static toDtoList(externas: AtencionExternaDto[]): AtencionBffDto[];
}

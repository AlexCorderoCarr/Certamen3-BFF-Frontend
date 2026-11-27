import { HttpService } from '@nestjs/axios';
import { AtencionExternaDto } from './dto/atencion-externa.dto';
export declare class AtencionesService {
    private readonly httpService;
    constructor(httpService: HttpService);
    findAll(): Promise<AtencionExternaDto[]>;
    findOne(id: string): Promise<AtencionExternaDto>;
    private handleServiceError;
}

import {
  Injectable,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';
import { AtencionExternaDto } from './dto/atencion-externa.dto';

/** URL base de la API central de SansanSalud (Mockoon, puerto 3001) */
const API_BASE_URL = 'http://localhost:3001';

/** Prefijo de ruta extraído del swagger.yaml */
const API_PREFIX = '/api/atenciones';

@Injectable()
export class AtencionesService {
  constructor(private readonly httpService: HttpService) {}

  /**
   * Obtiene la colección completa de atenciones médicas desde la API externa.
   * @throws InternalServerErrorException si Mockoon está caído (ECONNREFUSED) o responde 5xx.
   */
  async findAll(): Promise<AtencionExternaDto[]> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<AtencionExternaDto[]>(`${API_BASE_URL}${API_PREFIX}`),
      );
      return response.data;
    } catch (error) {
      this.handleServiceError(error);
    }
  }

  /**
   * Obtiene una atención médica por su identificador único desde la API externa.
   * @param id Código identificador de la atención (ej. AT-101)
   * @throws NotFoundException si la API externa responde con 404.
   * @throws InternalServerErrorException si Mockoon está caído o responde 5xx.
   */
  async findOne(id: string): Promise<AtencionExternaDto> {
    try {
      const response = await firstValueFrom(
        this.httpService.get<AtencionExternaDto>(`${API_BASE_URL}${API_PREFIX}/${id}`),
      );
      return response.data;
    } catch (error) {
      this.handleServiceError(error, id);
    }
  }

  /**
   * Maneja los errores de la comunicación con la API externa.
   * - 404 de la API externa → NotFoundException (HTTP 404 hacia el frontend)
   * - ECONNREFUSED / 5xx   → InternalServerErrorException (HTTP 500) sin exponer trazas
   */
  private handleServiceError(error: unknown, id?: string): never {
    const axiosError = error as AxiosError;

    if (axiosError.response) {
      const status = axiosError.response.status;

      if (status === 404) {
        throw new NotFoundException(
          id
            ? `Atención médica con id "${id}" no encontrada.`
            : 'Recurso no encontrado.',
        );
      }

      // Cualquier otro código 5xx de la API externa
      throw new InternalServerErrorException(
        'El servicio hospitalario no está disponible. Intente más tarde.',
      );
    }

    // Sin respuesta: ECONNREFUSED, timeout, etc.
    if (axiosError.code === 'ECONNREFUSED' || axiosError.request) {
      throw new InternalServerErrorException(
        'No se pudo conectar con el servicio hospitalario. Verifique que Mockoon esté activo.',
      );
    }

    // Error inesperado
    throw new InternalServerErrorException(
      'Ocurrió un error inesperado al procesar la solicitud.',
    );
  }
}

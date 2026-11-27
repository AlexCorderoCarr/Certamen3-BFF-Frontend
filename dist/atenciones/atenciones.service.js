"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtencionesService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
const API_BASE_URL = 'http://localhost:3001';
const API_PREFIX = '/api/atenciones';
let AtencionesService = class AtencionesService {
    httpService;
    constructor(httpService) {
        this.httpService = httpService;
    }
    async findAll() {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${API_BASE_URL}${API_PREFIX}`));
            return response.data;
        }
        catch (error) {
            this.handleServiceError(error);
        }
    }
    async findOne(id) {
        try {
            const response = await (0, rxjs_1.firstValueFrom)(this.httpService.get(`${API_BASE_URL}${API_PREFIX}/${id}`));
            return response.data;
        }
        catch (error) {
            this.handleServiceError(error, id);
        }
    }
    handleServiceError(error, id) {
        const axiosError = error;
        if (axiosError.response) {
            const status = axiosError.response.status;
            if (status === 404) {
                throw new common_1.NotFoundException(id
                    ? `Atención médica con id "${id}" no encontrada.`
                    : 'Recurso no encontrado.');
            }
            throw new common_1.InternalServerErrorException('El servicio hospitalario no está disponible. Intente más tarde.');
        }
        if (axiosError.code === 'ECONNREFUSED' || axiosError.request) {
            throw new common_1.InternalServerErrorException('No se pudo conectar con el servicio hospitalario. Verifique que Mockoon esté activo.');
        }
        throw new common_1.InternalServerErrorException('Ocurrió un error inesperado al procesar la solicitud.');
    }
};
exports.AtencionesService = AtencionesService;
exports.AtencionesService = AtencionesService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], AtencionesService);
//# sourceMappingURL=atenciones.service.js.map
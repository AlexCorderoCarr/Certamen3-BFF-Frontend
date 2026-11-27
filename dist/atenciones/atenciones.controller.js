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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtencionesController = void 0;
const common_1 = require("@nestjs/common");
const atenciones_service_1 = require("./atenciones.service");
const atencion_mapper_1 = require("./mappers/atencion.mapper");
let AtencionesController = class AtencionesController {
    atencionesService;
    constructor(atencionesService) {
        this.atencionesService = atencionesService;
    }
    async findAll() {
        const externas = await this.atencionesService.findAll();
        return atencion_mapper_1.AtencionMapper.toDtoList(externas);
    }
    async findOne(id) {
        const externa = await this.atencionesService.findOne(id);
        return atencion_mapper_1.AtencionMapper.toDto(externa);
    }
};
exports.AtencionesController = AtencionesController;
__decorate([
    (0, common_1.Get)(),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AtencionesController.prototype, "findAll", null);
__decorate([
    (0, common_1.Get)(':id'),
    (0, common_1.HttpCode)(common_1.HttpStatus.OK),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], AtencionesController.prototype, "findOne", null);
exports.AtencionesController = AtencionesController = __decorate([
    (0, common_1.Controller)('atenciones'),
    __metadata("design:paramtypes", [atenciones_service_1.AtencionesService])
], AtencionesController);
//# sourceMappingURL=atenciones.controller.js.map
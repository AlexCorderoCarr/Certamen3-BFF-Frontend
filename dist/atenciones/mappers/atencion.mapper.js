"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AtencionMapper = void 0;
class AtencionMapper {
    static formatearNombre(nombre, apellido) {
        const inicial = nombre.trim().charAt(0).toUpperCase();
        return `${inicial}. ${apellido.trim()}`;
    }
    static calcularCopago(prevision, valorConsulta) {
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
    static toDto(externa) {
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
    static toDtoList(externas) {
        return externas.map((e) => AtencionMapper.toDto(e));
    }
}
exports.AtencionMapper = AtencionMapper;
//# sourceMappingURL=atencion.mapper.js.map
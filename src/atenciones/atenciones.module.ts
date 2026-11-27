import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { AtencionesController } from './atenciones.controller';
import { AtencionesService } from './atenciones.service';

@Module({
  imports: [
    HttpModule, // Registra HttpService para consumo de API externa via @nestjs/axios
  ],
  controllers: [AtencionesController],
  providers: [AtencionesService],
})
export class AtencionesModule {}

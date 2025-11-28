import { Controller, Get } from '@nestjs/common';
import { VehiculeService } from './vehicule.service';

@Controller('vehicule')
export class VehiculeController {
  constructor(private vehiculeService: VehiculeService) {}

  @Get('run')
  runVehicule() {
    return this.vehiculeService.fonctionner();
  }
}

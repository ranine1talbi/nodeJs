import { Controller, Get } from '@nestjs/common';
import { GenerateurService } from './generateur.service';

@Controller('generateur')
export class GenerateurController {
  constructor(private generateurService: GenerateurService) {}

  @Get('power')
  generatePower() {
    return this.generateurService.produire();
  }
}

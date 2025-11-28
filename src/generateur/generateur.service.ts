import { Injectable } from '@nestjs/common';
import { GenerateurRepository } from './repository/generateur.repository';

@Injectable()
export class GenerateurService {
  constructor(private generateurRepository: GenerateurRepository) {}

  produire() {
    return this.generateurRepository.generatePower();
  }
}

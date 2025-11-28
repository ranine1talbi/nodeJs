import { Injectable } from '@nestjs/common';
import { PhareRepository } from './repository/phare.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class PhareService {
  constructor(
    private phareRepository: PhareRepository,
    private generateurService: GenerateurService,
  ) {}

  allumer() {
    this.generateurService.produire(); // utilise l'électricité
    return this.phareRepository.turnOn();
  }
}

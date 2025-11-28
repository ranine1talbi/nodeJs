import { Injectable } from '@nestjs/common';
import { MoteurRepository } from './repository/moteur.repository';

@Injectable()
export class MoteurService {
  constructor(private moteurRepository: MoteurRepository) {}

  demarrer() {
    return this.moteurRepository.start();
  }

  status() {
    return this.moteurRepository.getStatus();
  }
}

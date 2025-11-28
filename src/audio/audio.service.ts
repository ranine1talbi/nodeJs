import { Injectable } from '@nestjs/common';
import { AudioRepository } from './repository/audio.repository';
import { GenerateurService } from '../generateur/generateur.service';

@Injectable()
export class AudioService {
  constructor(
    private audioRepository: AudioRepository,
    private generateurService: GenerateurService,
  ) {}

  jouer() {
    this.generateurService.produire();
    return this.audioRepository.playMusic();
  }
}

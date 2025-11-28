import { Injectable } from '@nestjs/common';
import { MoteurService } from '../moteur/moteur.service';
import { GenerateurService } from '../generateur/generateur.service';
import { PhareService } from '../phare/phare.service';
import { AudioService } from '../audio/audio.service';

@Injectable()
export class VehiculeService {
    constructor(
        private moteurService: MoteurService,
        private generateurService: GenerateurService,
        private phareService: PhareService,
        private audioService: AudioService,
    ) { }

    fonctionner() {
        const moteur = this.moteurService.demarrer();
        const power = this.generateurService.produire();
        const phares = this.phareService.allumer();
        const musique = this.audioService.jouer();

        return { moteur, power, phares, musique };
    }
}

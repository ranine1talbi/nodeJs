export class MoteurRepository {
  private started = false;

  start() {
    this.started = true;
    return 'Moteur démarré 🚗';
  }

  getStatus() {
    return this.started ? 'Le moteur fonctionne' : 'Le moteur est éteint';
  }
}

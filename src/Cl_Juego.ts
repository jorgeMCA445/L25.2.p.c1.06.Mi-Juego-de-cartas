import Cl_Participante from './Cl_Participante';

export default class Cl_Juego {
    private participantes: { participante: Cl_Participante, puntuacion: number }[] = [];
    private cntParticipantesMenos10: number = 0;
    private cntParticipantes: number = 0;

    constructor() {}

    PuntuacionMenor10(Participante: Cl_Participante): number {
        const puntuacion = Participante.carta1 + Participante.carta2 + Participante.carta3;
        if (puntuacion < 10) {
            this.cntParticipantesMenos10 += 1;
        }
        return this.cntParticipantesMenos10;
    }

    TotalParticipantes(): number {
        return this.cntParticipantes;
    }

    porcJugadorMenos10(): number {
        let porc: number = 0;
        if (this.cntParticipantes > 0) {
            porc = (this.cntParticipantesMenos10 * 100) / this.cntParticipantes;
        }
        return porc;
    }

    puntuacionParticipantes(_Participante: Cl_Participante): number {
        return _Participante.carta1 + _Participante.carta2 + _Participante.carta3;
    }

    procesarParticipante(Participante: Cl_Participante): void {
        this.cntParticipantes += 1;
        const puntuacion = this.puntuacionParticipantes(Participante);
        this.participantes.push({ participante: Participante, puntuacion: puntuacion });
        this.PuntuacionMenor10(Participante);
    }

    ganador(): Cl_Participante | null {
        if (this.participantes.length === 0) {
            return null;
        }

        let mayorPuntuacion = -1;
        let ganador: Cl_Participante | null = null;

        for (const p of this.participantes) {
            if (p.puntuacion > mayorPuntuacion) {
                mayorPuntuacion = p.puntuacion;
                ganador = p.participante;
            }
        }
        return ganador;
    }
}
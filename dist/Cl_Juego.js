export default class Cl_Juego {
    constructor() {
        this.participantes = [];
        this.cntParticipantesMenos10 = 0;
        this.cntParticipantes = 0;
    }
    PuntuacionMenor10(Participante) {
        const puntuacion = Participante.carta1 + Participante.carta2 + Participante.carta3;
        if (puntuacion < 10) {
            this.cntParticipantesMenos10 += 1;
        }
        return this.cntParticipantesMenos10;
    }
    TotalParticipantes() {
        return this.cntParticipantes;
    }
    porcJugadorMenos10() {
        let porc = 0;
        if (this.cntParticipantes > 0) {
            porc = (this.cntParticipantesMenos10 * 100) / this.cntParticipantes;
        }
        return porc;
    }
    puntuacionParticipantes(_Participante) {
        return _Participante.carta1 + _Participante.carta2 + _Participante.carta3;
    }
    procesarParticipante(Participante) {
        this.cntParticipantes += 1;
        const puntuacion = this.puntuacionParticipantes(Participante);
        this.participantes.push({ participante: Participante, puntuacion: puntuacion });
        this.PuntuacionMenor10(Participante);
    }
    ganador() {
        if (this.participantes.length === 0) {
            return null;
        }
        let mayorPuntuacion = -1;
        let ganador = null;
        for (const p of this.participantes) {
            if (p.puntuacion > mayorPuntuacion) {
                mayorPuntuacion = p.puntuacion;
                ganador = p.participante;
            }
        }
        return ganador;
    }
}

export default class Cl_Participante {
    constructor(nombre, carta1, carta2, carta3) {
        this._nombre = nombre;
        this._carta1 = carta1;
        this._carta2 = carta2;
        this._carta3 = carta3;
    }
    get nombre() {
        return this._nombre;
    }
    set nombre(value) {
        this._nombre = value;
    }
    get carta1() {
        return this._carta1;
    }
    set carta1(value) {
        this._carta1 = value;
    }
    get carta2() {
        return this._carta2;
    }
    set carta2(value) {
        this._carta2 = value;
    }
    get carta3() {
        return this._carta3;
    }
    set carta3(value) {
        this._carta3 = value;
    }
}

export default class Cl_Participante {
    private _nombre: string;
    private _carta1: number;
    private _carta2: number;
    private _carta3: number;

    constructor(nombre: string, carta1: number, carta2: number, carta3: number) { 
        this._nombre = nombre; 
        this._carta1 = carta1; 
        this._carta2 = carta2; 
        this._carta3 = carta3; 
    }
    
    public get nombre(): string {
        return this._nombre;
    }
    public set nombre(value: string) {
        this._nombre = value;
    }
    public get carta1(): number {
        return this._carta1;
    }
    public set carta1(value: number) {
        this._carta1 = value;
    }
    public get carta2(): number {
        return this._carta2;
    }
    public set carta2(value: number) {
        this._carta2 = value;
    }
    public get carta3(): number {
        return this._carta3;
    }
    public set carta3(value: number) {
        this._carta3 = value;
    }
}
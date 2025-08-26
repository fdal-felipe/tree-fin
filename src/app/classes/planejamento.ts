export class Planejamento {

    constructor() {
        this.data = new Date();
        this.receita = 0;
        this.essencial = 0;
        this.investimento = 0;
        this.naoEssencial = 0;
        this.inesperado = 0;
    }

    id?: number;
    data!: Date;
    receita!: number;
    essencial!: number;
    investimento!: number;
    naoEssencial!: number;
    inesperado!: number;
}

class Carro {
    // atributos
    private modelo: string;
    private ano: number;
    private cor: string;

    // método construtor
    constructor(_modelo: string, _ano: number, _cor: string) {
        this.modelo = _modelo;
        this.ano = _ano;
        this.cor = _cor;
    }

    // métodos
    public ligar(): boolean {
        console.log(`O carro ${this.modelo} está ligado.`);
        return true;
    }

    public acelerar(velocidade: number): void {
        console.log(`O carro ${this.modelo} está acelerando a ${velocidade} km/h.`);
    }
}
export default Carro;
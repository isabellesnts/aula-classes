class Carro {
    // atributos
    modelo;
    ano;
    cor;
    // método construtor
    constructor(_modelo, _ano, _cor) {
        this.modelo = _modelo;
        this.ano = _ano;
        this.cor = _cor;
    }
    // métodos
    ligar() {
        console.log(`O carro ${this.modelo} está ligado.`);
        return true;
    }
    acelerar(velocidade) {
        console.log(`O carro ${this.modelo} está acelerando a ${velocidade} km/h.`);
    }
}
export default Carro;
//# sourceMappingURL=Carro.js.map
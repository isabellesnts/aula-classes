class Aluno {
    // atributos
    nome;
    matricula;
    curso;
    // método construtor
    constructor(_nome, _matricula, _curso) {
        this.nome = _nome;
        this.matricula = _matricula;
        this.curso = _curso;
    }
    // método
    estudar(materia) {
        console.log(`O aluno ${this.nome} está estudando sobre ${materia}.`);
    }
    entregarAtividade() {
        console.log(`O aluno ${this.nome} entregou a atividade.`);
    }
}
export default Aluno;
//# sourceMappingURL=Alunos.js.map
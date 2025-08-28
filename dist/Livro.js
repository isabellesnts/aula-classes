class Livro {
    // atributos
    titulo;
    autor;
    paginas;
    // método construtor
    constructor(_titulo, _autor, _paginas) {
        this.titulo = _titulo;
        this.autor = _autor;
        this.paginas = _paginas;
    }
    // métodos
    ler() {
        console.log(`Lendo o livro "${this.titulo}" do autor ${this.autor}.`);
    }
    exibirDetalhes() {
        console.log(`Título: ${this.titulo}, Autor: ${this.autor}, Páginas: ${this.paginas}`);
    }
}
export default Livro;
//# sourceMappingURL=Livro.js.map
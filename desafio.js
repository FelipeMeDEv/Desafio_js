class Aluno {
  constructor(nome, nota, matriculaAtiva = true) {
    this.nome = nome;
    this.nota = nota;
    this.matriculaAtiva = matriculaAtiva;
  }
}

class ListaAlunos {
  constructor() {
    this.max = 40;
    this.lista = [];
  }


  inserir(aluno, posicao) {
    if (this.lista.length >= this.max) {
      console.log("Erro: lista cheia.");
      return;
    }

    if (posicao < 1 || posicao > this.lista.length + 1) {
      console.log("Erro: posição inválida.");
      return;
    }

    this.lista.splice(posicao - 1, 0, aluno);
    console.log(`${aluno.nome} adicionado na posição ${posicao}.`);
  }


  remover(posicao) {
    if (posicao < 1 || posicao > this.lista.length) {
      console.log("Erro: posição inválida.");
      return;
    }

    const removido = this.lista.splice(posicao - 1, 1)[0];
    console.log(`${removido.nome} removido da posição ${posicao}.`);
  }


  ordenarPorNota() {
    this.lista.sort((a, b) => b.nota - a.nota);
  }


  listarTodos() {
    console.log("\nPos  Aluno  Nota  Status");
    console.log("--------------------------");
    this.lista.forEach((a, i) => {
      console.log(
        `${i + 1}  ${a.nome}  ${a.nota}  ${a.matriculaAtiva ? "A" : "I"}`
      );
    });
  }


  listarAtivos() {
    console.log("\nAlunos com matrícula ativa:");
    this.lista
      .filter(a => a.matriculaAtiva)
      .forEach(a => console.log(`${a.nome} - Nota ${a.nota}`));
  }
}


const turma = new ListaAlunos();


turma.inserir(new Aluno("Pedro", 8.9), 1);
turma.inserir(new Aluno("Ana", 8.7), 2);
turma.inserir(new Aluno("Maria", 9.3), 3);


turma.ordenarPorNota();
turma.listarTodos();


turma.remover(1);


turma.ordenarPorNota();
turma.listarTodos();


turma.inserir(new Aluno("Paula", 9.1), 1);


turma.ordenarPorNota();
turma.listarTodos();


turma.inserir(new Aluno("Pedro", 8.9), 2);
turma.inserir(new Aluno("João", 7.5, false), 5);


turma.listarTodos();


turma.listarAtivos();
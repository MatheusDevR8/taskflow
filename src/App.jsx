import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [tarefa, setTarefa] = useState("");

  const [tarefas, setTarefas] = useState(() => {
    const tarefasSalvas = JSON.parse(localStorage.getItem("tarefas")) || [];

    return tarefasSalvas.map((item) => {
      if (typeof item === "string") {
        return {
          texto: item,
          concluida: false,
        };
      }

      return item;
    });
  });

  const [erro, setErro] = useState("");

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  function adicionarTarefa() {
    if (tarefa.trim() === "") {
      setErro("⚠️ Digite uma tarefa antes de adicionar.");
      return;
    }

    setTarefas([
      ...tarefas,
      {
        texto: tarefa,
        concluida: false,
      },
    ]);

    setTarefa("");
    setErro("");
  }

  function removerTarefa(indexParaRemover) {
    const novaLista = tarefas.filter(
      (_, index) => index !== indexParaRemover
    );

    setTarefas(novaLista);
  }

  function concluirTarefa(index) {
    const novaLista = [...tarefas];

    novaLista[index].concluida = !novaLista[index].concluida;

    setTarefas(novaLista);
  }

  return (
    <div className="container">
      <div className="card">
        <h1>📋 TaskFlow</h1>

        <p>Organize suas tarefas diárias</p>

        <input
          type="text"
          placeholder="Digite uma tarefa..."
          value={tarefa}
          onChange={(e) => setTarefa(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              adicionarTarefa();
            }
          }}
        />

        <button
          className="botao-adicionar"
          onClick={adicionarTarefa}
        >
          ➕ Adicionar Tarefa
        </button>

        {erro && (
          <p style={{ color: "red", marginTop: "10px" }}>
            {erro}
          </p>
        )}

        <div className="lista">
          {tarefas.map((item, index) => (
            <div key={index} className="item-tarefa">
              <span className={item.concluida ? "concluida" : ""}>
  {item.texto}
</span>

<div className="acoes">

  <button
    className="botao-concluir"
    onClick={() => concluirTarefa(index)}
  >
    {item.concluida ? "✔ Concluída" : "✔ Concluir"}
  </button>

  <button
    className="botao-remover"
    onClick={() => removerTarefa(index)}
  >
    ❌
  </button>

</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
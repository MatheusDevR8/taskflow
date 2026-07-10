import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [tarefa, setTarefa] = useState("");
  const [tarefas, setTarefas] = useState(() => {
  const tarefasSalvas = localStorage.getItem("tarefas");

  return tarefasSalvas ? JSON.parse(tarefasSalvas) : [];
});

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  function adicionarTarefa() {

    if (tarefa.trim() === "") {
      return;
    }

    setTarefas([...tarefas, tarefa]);

    setTarefa("");

  }

  function removerTarefa(indexParaRemover) {

  const novaLista = tarefas.filter((_, index) => {
    return index !== indexParaRemover;
  });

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

        <button onClick={adicionarTarefa}>
  ➕ Adicionar Tarefa
</button>

      <div className="lista">

  {tarefas.map((item, index) => (
    <div
      key={index}
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "10px",
      }}
    >
      <span>☐ {item}</span>

      <button onClick={() => removerTarefa(index)}>
        ❌
      </button>
    </div>
  ))}

</div>

      </div>

    </div>
  );
}

export default App;
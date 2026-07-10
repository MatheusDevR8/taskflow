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
/>

        <button onClick={adicionarTarefa}>
  ➕ Adicionar Tarefa
</button>

        <div className="lista">

  {tarefas.map((item, index) => (
    <p key={index}>
      ☐ {item}
    </p>
  ))}

</div>

      </div>

    </div>
  );
}

export default App;
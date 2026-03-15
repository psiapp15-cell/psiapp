import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

function App() {

  const [psicologos, setPsicologos] = useState([]);
  const [especialidade, setEspecialidade] = useState("");

  const [darkMode, setDarkMode] = useState(false);

  function alternarTema() {
  setDarkMode(!darkMode);

  if (!darkMode) {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
}

  async function buscarPsicologos() {

    let url = "http://localhost:3000/api/psicologos";

    if (especialidade) {
      url = `http://localhost:3000/api/psicologos/buscar?especialidade=${especialidade}`;
    }

    const resposta = await fetch(url);
    const dados = await resposta.json();

    setPsicologos(dados);
  }

  useEffect(() => {
    buscarPsicologos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 dark:text-white p-10">

      <div className="max-w-5xl mx-auto">

        <h1 className="text-4xl font-bold text-center mb-8">
          PsiApp
        </h1>

        <button
          onClick={alternarTema}
          className="mb-6 flex items-center gap-2 bg-gray-800 text-white px-4 py-2 rounded hover:bg-gray-900 dark:bg-blue-400 dark:text-black"
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          {darkMode ? "Modo Claro" : "Modo Noturno"}
        </button>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow mb-8">

          <h2 className="text-lg font-semibold mb-4">
            Buscar psicólogos por especialidade
          </h2>

          <div className="flex gap-2">

            <input
              type="text"
              placeholder="Ex: ansiedade"
              value={especialidade}
              onChange={(e) => setEspecialidade(e.target.value)}
              className="border p-2 flex-1 rounded bg-white text-black dark:bg-gray-700 dark:text-white dark:border-gray-600"
            />

            <button
              onClick={buscarPsicologos}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              Buscar
            </button>

          </div>

        </div>

        <h2 className="text-2xl font-bold mb-6">
          Psicólogos disponíveis
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {psicologos.map((p) => (

            <div
              key={p.id}
              className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow hover:shadow-lg transition"
            >

              <h3 className="text-xl font-semibold mb-2">
                {p.nome}
              </h3>

              <p className="text-gray-700 mb-3 dark:text-gray-300 mb-3">
                {p.bio}
              </p>

              <p>
                <b>CRP:</b> {p.crp}
              </p>

              <p className="mb-4">
                <b>Consulta:</b> R$ {p.valor_consulta}
              </p>

              <button className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                Agendar Consulta
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>
  );
}

export default App;
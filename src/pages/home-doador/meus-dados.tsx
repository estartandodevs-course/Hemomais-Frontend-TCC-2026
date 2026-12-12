import { useEffect, useState } from "react";
import { buscarMeusDados, type DadosUsuario } from "@/services/buscar-meus-dados";

function formatarSexo(sexo: number | null) {
  const opcoes: Record<number, string> = {
    1: "Feminino",
    2: "Masculino",
  };

  return sexo !== null ? (opcoes[sexo] ?? "Não informado") : "Não informado";
}

export function MeusDados() {
  const [dados, setDados] = useState<DadosUsuario | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");

  useEffect(() => {
    async function carregarDados() {
      try {
        const resposta = await buscarMeusDados();
        setDados(resposta);
      } catch {
        setErro("Não foi possível carregar seus dados.");
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  if (carregando) {
    return (
      <main className="px-4 py-10 md:px-20">
        <p>Carregando seus dados...</p>
      </main>
    );
  }

  if (erro || !dados) {
    return (
      <main className="px-4 py-10 md:px-20">
        <p role="alert" className="text-vermelho">
          {erro || "Seus dados não estão disponíveis."}
        </p>
      </main>
    );
  }

  return (
    <main className="px-4 py-10 md:px-20 md:pb-20">
      <div className="mb-8">
        <h1 className="text-h1 text-azul-escuro">Meus dados</h1>

        <p className="mt-3 text-neutro-600">Confira as informações cadastradas na sua conta.</p>
      </div>

      <section className="w-full max-w-203.5 rounded-2xl bg-white p-6 md:p-8">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <span className="text-neutro-500 text-sm">Nome</span>
            <p className="text-neutro-700 mt-1 font-medium">{dados.nome}</p>
          </div>

          <div>
            <span className="text-neutro-500 text-sm">E-mail</span>
            <p className="text-neutro-700 mt-1 font-medium">{dados.email}</p>
          </div>

          <div>
            <span className="text-neutro-500 text-sm">Telefone</span>
            <p className="text-neutro-700 mt-1 font-medium">{dados.telefone || "Não informado"}</p>
          </div>

          <div>
            <span className="text-neutro-500 text-sm">Sexo informado</span>
            <p className="text-neutro-700 mt-1 font-medium">{formatarSexo(dados.sexo)}</p>
          </div>
        </div>
      </section>
    </main>
  );
}

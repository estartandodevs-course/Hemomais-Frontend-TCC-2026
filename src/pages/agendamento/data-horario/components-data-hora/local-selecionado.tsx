import { useNavigate } from "react-router";

interface LocalSelecionadoProps {
  local: {
    nome: string;
    endereco: string;
    img?: string;
  };
}

export function LocalSelecionado({ local }: LocalSelecionadoProps) {
  const navigate = useNavigate();

  return (
    <section className="mb-6 flex items-center gap-4 rounded-lg border border-azul-claro bg-white p-4">
      {local.img && (
        <img
          src={local.img}
          alt={local.nome}
          className="h-14 w-14 shrink-0 rounded-lg object-cover"
        />
      )}

      <div className="flex-1">
        <p className="font-semibold">{local.nome}</p>
        <p className="text-sm text-gray-500">{local.endereco}</p>
      </div>

      <button
        type="button"
        onClick={() => navigate("/locais-doacao")}
        className="text-button underline"
      >
        Alterar local
      </button>
    </section>
  );
}

import { useNavigate } from "react-router";
import { Icon } from "@iconify/react";
import { Button } from "@/components/modules/button";

export function NotFound() {
  const navigate = useNavigate();

  return (
    <section className="flex flex-col justify-center px-6 py-12 md:px-20">
      <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-azul-claro">
        <Icon icon="lucide:search-x" className="text-azul-escuro" width={40} />
      </div>

      <h1 className="text-h1">404</h1>

      <h2 className="mt-2 text-xl font-semibold text-azul-escuro">Página não encontrada</h2>

      <p className="mt-3 text-body text-gray-500">
        Parece que você tentou acessar uma página que não existe ou foi movida.
      </p>

      <div className="mt-6">
        <Button variant="primary" onClick={() => navigate("/")}>
          Voltar para a home
        </Button>
      </div>
    </section>
  );
}

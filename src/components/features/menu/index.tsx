import { useState } from "react";
import { Link } from "react-router";
import { Icon } from "@iconify/react";
import { Button } from "@/components/modules/button";

export function Menu() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <>
      <button onClick={() => setMenuAberto(true)} aria-label="Abrir menu">
        <Icon
          icon="mdi:menu"
          width="44"
          height="44"
          className="flex items-center text-azul-escuro"
        />
      </button>

      {menuAberto && (
        <div className="fixed inset-0 z-50 bg-black/50">
          <div className="ml-auto flex h-full w-full flex-col overflow-y-auto bg-white md:w-105">
            <div className="flex items-center justify-between border border-neutro-300 p-4 md:p-5">
              <h2 className="text-xl font-bold text-azul-escuro">Menu</h2>

              <button
                className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-azul-escuro text-azul-escuro"
                onClick={() => setMenuAberto(false)}
                aria-label="Fechar menu"
              >
                <Icon icon="lucide:x" width="24" height="24" />
              </button>
            </div>

            <nav>
              <Link
                to="/"
                onClick={() => setMenuAberto(false)}
                className="flex items-center justify-between border-b border-neutro-300 p-4 font-bold text-azul-escuro hover:border-l-4 hover:border-l-azul-escuro hover:bg-azul-suave md:p-6"
              >
                Início
                <Icon icon="lucide:arrow-right" width="20" height="20" />
              </Link>

              <Link
                to="/introducao"
                onClick={() => setMenuAberto(false)}
                className="flex items-center justify-between border-b border-neutro-300 p-4 font-bold text-azul-escuro hover:border-l-4 hover:border-l-azul-escuro hover:bg-azul-suave md:p-6"
              >
                Quando posso doar?
                <Icon icon="lucide:arrow-right" width="20" height="20" />
              </Link>

              <Link
                to="/locais-doacao"
                onClick={() => setMenuAberto(false)}
                className="flex items-center justify-between border-b border-neutro-300 p-4 font-bold text-azul-escuro hover:border-l-4 hover:border-l-azul-escuro hover:bg-azul-suave md:p-6"
              >
                Onde doar
                <Icon icon="lucide:arrow-right" width="20" height="20" />
              </Link>

              <Link
                to="/orientacoes"
                onClick={() => setMenuAberto(false)}
                className="flex items-center justify-between border-b border-neutro-300 p-4 font-bold text-azul-escuro hover:border-l-4 hover:border-l-azul-escuro hover:bg-azul-suave md:p-6"
              >
                Orientações para doar
                <Icon icon="lucide:arrow-right" width="20" height="20" />
              </Link>
            </nav>

            <div className="mt-auto border-t border-neutro-300 p-4 md:p-5">
              <Button variant="primary" type="button" className="w-full">
                <Link to="/identificacao" onClick={() => setMenuAberto(false)}>
                  Entrar
                </Link>
              </Button>

              <p className="mt-3 text-center text-sm text-azul-escuro">
                Acompanhe seus agendamentos e doações
              </p>

              <hr className="my-4 border-neutro-300" />

              <p className="text-medium text-azul-escuro">
                É de um hemocentro?{" "}
                <Link
                  to="/hemocentro"
                  onClick={() => setMenuAberto(false)}
                  className="font-button text-button text-azul-escuro underline"
                >
                  Acesse a área do hemocentro
                </Link>
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

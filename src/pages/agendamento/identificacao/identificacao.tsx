import { useState } from "react";
import { useLocation, useNavigate } from "react-router";

import { EtapasAvaliacao } from "@/components/features/etapas-avaliacao";

import { LoginForm } from "@/pages/agendamento/identificacao/components-identificacao/login-form";
import { CadastroForm } from "@/pages/agendamento/identificacao/components-identificacao/cadastro-form";
import { CardAgendamento } from "@/components/features/card-agendamento";

type Modo = "entrar" | "cadastro";

export function Identificacao() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const local = state?.local;
  const data: string | undefined = state?.data;
  const horario: string | undefined = state?.horario;

  const [modo, setModo] = useState<Modo>("entrar");

  function finalizarIdentificacao(dados: unknown) {
    navigate("/lembrete", {
      state: { dados, local, data, horario },
    });
  }

  const cadastro = modo === "cadastro";

  return (
    <EtapasAvaliacao etapaAtual={1} totalEtapas={2} linkVoltar="/agendamento">
      <div className="grid grid-cols-1 items-start gap-8 text-azul-escuro lg:grid-cols-[minmax(0,1fr)_376px]">
        {/* Formulário de login ou cadastro */}
        <div>
          {cadastro ? (
            <CadastroForm onSuccess={finalizarIdentificacao} />
          ) : (
            <LoginForm onSuccess={finalizarIdentificacao} contexto="agendamento" />
          )}

          <p className="mt-5 text-sm">
            {cadastro ? "Já tem cadastro? " : "Ainda não tem cadastro? "}

            <button
              type="button"
              onClick={() => setModo(cadastro ? "entrar" : "cadastro")}
              className="text-button underline"
            >
              {cadastro ? "Entrar" : "Criar cadastro"}
            </button>
          </p>
        </div>

        {/* Card de agendamento */}
        {data && horario && local && (
          <CardAgendamento
            local={local}
            data={data}
            horario={horario}
            variante="resumo"
            rotaAlterar="/agendamento"
          />
        )}
      </div>
    </EtapasAvaliacao>
  );
}

import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Button } from "@/components/modules/button";

import { LocalSelecionado } from "@/pages/agendamento/data-horario/components-data-hora/local-selecionado";
import { Calendario } from "@/pages/agendamento/data-horario/components-data-hora/calendario";
import { HorariosDisponiveis } from "@/pages/agendamento/data-horario/components-data-hora/horarios-disponiveis";

import { TextLink } from "@/components/modules/text-link";

/* Dados temporários - substituir pelos dados do back-end */

const DIAS_SEM_VAGA: string[] = ["2026-12-14", "2026-12-24"];

const HORARIOS = [
  { hora: "7h30", lotado: true },
  { hora: "8h30", lotado: false },
  { hora: "9h", lotado: false },
  { hora: "9h30", lotado: false },
  { hora: "10h30", lotado: false },
  { hora: "11h30", lotado: true },
];

const LOCAL_PADRAO = {
  nome: "Banco de Sangue - Santa Casa de Porto Alegre",
  endereco: "Av. Independência, 75 - Centro Histórico, Porto Alegre - RS",
  img: "/img/santa-casa.png",
};

export function DataHorario() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const local = state?.local ?? LOCAL_PADRAO;

  const [diaEscolhido, setDiaEscolhido] = useState<string | null>(null);
  const [horarioEscolhido, setHorarioEscolhido] = useState<string | null>(null);

  function escolherDia(dia: string) {
    setDiaEscolhido(dia);
    setHorarioEscolhido(null);
  }

  function continuar() {
    if (!diaEscolhido || !horarioEscolhido) return;

    navigate("/identificacao", {
      state: {
        local,
        data: diaEscolhido,
        horario: horarioEscolhido,
      },
    });
  }

  return (
    <main className="max-w-360 px-4.25 pt-7.5 pb-6 text-azul-escuro md:px-20 md:pt-10 md:pb-20">
      <TextLink destino="/locais-doacao" />

      <h1 className="mb-8 pt-16 text-h1">Escolha data e horário</h1>

      <LocalSelecionado local={local} />

      <div className="grid items-start gap-10.5 md:grid-cols-2">
        <Calendario
          diaEscolhido={diaEscolhido}
          aoSelecionarDia={escolherDia}
          diasSemVaga={DIAS_SEM_VAGA}
        />

        <HorariosDisponiveis
          diaEscolhido={diaEscolhido}
          horarioEscolhido={horarioEscolhido}
          horarios={HORARIOS}
          aoSelecionarHorario={setHorarioEscolhido}
        />
      </div>

      <Button
        variant="primary"
        disabled={!diaEscolhido || !horarioEscolhido}
        onClick={continuar}
        className="mt-6 w-fit"
      >
        Continuar
      </Button>
    </main>
  );
}

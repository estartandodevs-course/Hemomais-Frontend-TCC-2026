import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router";
import { Button } from "@/components/modules/button";
import { TextLink } from "@/components/modules/text-link";

import { LocalSelecionado } from "@/pages/agendamento/data-horario/components-data-hora/local-selecionado";
import { Calendario } from "@/pages/agendamento/data-horario/components-data-hora/calendario";
import { HorariosDisponiveis } from "@/pages/agendamento/data-horario/components-data-hora/horarios-disponiveis";

import { buscarHorariosDisponiveis } from "@/services/buscar-horarios-disponiveis";

const DIAS_SEM_VAGA: string[] = ["2026-12-14", "2026-12-24"];

interface Local {
  id: string;
  nome: string;
  endereco: string;
  img?: string;
}

function formatarHorario(horario: string) {
  const [hora, minuto] = horario.split(":");

  return Number(minuto) === 0 ? `${Number(hora)}h` : `${Number(hora)}h${minuto}`;
}

export function DataHorario() {
  const navigate = useNavigate();
  const { state } = useLocation();

  const local = state?.local as Local | undefined;

  const [diaEscolhido, setDiaEscolhido] = useState<string | null>(null);
  const [horarioEscolhido, setHorarioEscolhido] = useState<string | null>(null);

  const [horarios, setHorarios] = useState<{ hora: string; lotado: boolean }[]>([]);

  const [carregandoHorarios, setCarregandoHorarios] = useState(false);
  const [erroHorarios, setErroHorarios] = useState("");

  useEffect(() => {
    if (!local?.id) {
      navigate("/locais-doacao", {
        state: { avaliacaoConcluida: true },
        replace: true,
      });
    }
  }, [local, navigate]);

  useEffect(() => {
    if (!diaEscolhido || !local?.id) return;

    let cancelada = false;

    const dataSelecionada = diaEscolhido;
    const localId = local.id;

    async function carregarHorarios() {
      setCarregandoHorarios(true);
      setErroHorarios("");

      try {
        const dados = await buscarHorariosDisponiveis(localId, dataSelecionada);

        if (cancelada) return;

        const horariosFormatados = dados.map((horario) => ({
          hora: formatarHorario(horario),
          lotado: false,
        }));

        setHorarios(horariosFormatados);
      } catch (erro) {
        if (cancelada) return;

        setErroHorarios(
          erro instanceof Error ? erro.message : "Não foi possível carregar os horários.",
        );
      } finally {
        if (!cancelada) {
          setCarregandoHorarios(false);
        }
      }
    }

    carregarHorarios();

    return () => {
      cancelada = true;
    };
  }, [diaEscolhido, local?.id]);

  function escolherDia(dia: string) {
    setDiaEscolhido(dia);
    setHorarioEscolhido(null);
    setHorarios([]);
    setErroHorarios("");
  }

  function continuar() {
    if (!diaEscolhido || !horarioEscolhido || !local?.id) return;

    navigate("/identificacao", {
      state: {
        local,
        data: diaEscolhido,
        horario: horarioEscolhido,
      },
    });
  }

  if (!local?.id) return null;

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

        <div>
          {erroHorarios ? (
            <p role="alert" className="text-vermelho">
              {erroHorarios}
            </p>
          ) : (
            <HorariosDisponiveis
              diaEscolhido={diaEscolhido}
              horarioEscolhido={horarioEscolhido}
              horarios={horarios}
              aoSelecionarHorario={setHorarioEscolhido}
              carregando={carregandoHorarios}
            />
          )}
        </div>
      </div>

      <Button
        variant="primary"
        disabled={!diaEscolhido || !horarioEscolhido || carregandoHorarios || !!erroHorarios}
        onClick={continuar}
        className="mt-6 w-fit"
      >
        Continuar
      </Button>
    </main>
  );
}

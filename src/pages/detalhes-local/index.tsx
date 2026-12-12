import { Link, useLocation, useNavigate } from "react-router";
import { Icon } from "@iconify/react";
import { Button } from "@/components/modules/button";
import { TextLink } from "@/components/modules/text-link";

interface LocalSelecionado {
  id?: string | number;
  nome: string;
  endereco: string;
  img?: string;
}

const horarios = [
  { dia: "Segunda a sexta", horario: "7h30 às 17h30" },
  { dia: "Sábado", horario: "8h às 12h" },
];

const estrutura = [
  {
    icone: "lucide:message-circle",
    texto: "Doadores surdos devem vir com intérprete de Libras.",
  },
  {
    icone: "lucide:car",
    texto: "Estacionamento gratuito por 3 horas para doadores.",
  },
  {
    icone: "lucide:bus-front",
    texto: "Parada de ônibus a 100 m",
  },
  {
    icone: "mdi:water-outline",
    texto: "Doação de sangue e plaquetas",
  },
];

const antesDeIr = [
  {
    icone: "lucide:id-card",
    titulo: "Documento com foto",
    descricao: "Original e oficial, como RG ou CNH.",
  },
  {
    icone: "lucide:utensils",
    titulo: "Alimente-se",
    descricao: "Faça uma refeição leve até 3 horas antes.",
  },
  {
    icone: "lucide:moon",
    titulo: "Descanse",
    descricao: "Durma pelo menos 6 horas na noite anterior.",
  },
];

const contatos = [
  {
    icone: "lucide:phone",
    rotulo: "Telefone",
    texto: "(51) 3214-8025",
    href: "tel:5132148025",
  },
  {
    icone: "lucide:message-circle",
    rotulo: "WhatsApp",
    texto: "(51) 3214-8000",
    href: "https://wa.me/555132148000",
  },
  {
    icone: "lucide:mail",
    rotulo: "E-mail",
    texto: "doesangue@santacasa.org.br",
    href: "mailto:doesangue@santacasa.org.br",
  },
];

function IconeCirculo({ icone }: { icone: string }) {
  return (
    <div className="flex size-[34.2px] shrink-0 items-center justify-center rounded-full bg-azul-suave">
      <Icon icon={icone} className="size-5.5 text-azul-escuro" />
    </div>
  );
}

export function DetalhesLocal() {
  const navigate = useNavigate();
  const location = useLocation();

  const local = location.state?.local as LocalSelecionado | undefined;

  console.log("LOCAL RECEBIDO EM DETALHES:", local);
  console.log("ID DO LOCAL EM DETALHES:", local?.id);

  function comecarAgendamento() {
    if (!local?.id) {
      console.error("Não foi possível iniciar: ID do local não encontrado.", local);
      return;
    }

    console.log("LOCAL ENVIADO PARA INTRODUÇÃO:", local);

    navigate("/introducao-local", {
      state: {
        local: {
          ...local,
          id: local.id,
        },
      },
    });
  }

  if (!local) {
    return (
      <section className="px-5 py-10 md:px-20">
        <TextLink destino="/locais-doacao" />
        <p className="mt-8 text-azul-escuro">
          Local não encontrado. Volte à lista de locais e selecione novamente.
        </p>
      </section>
    );
  }

  return (
    <section className="px-5 pt-10 pb-20 md:px-20">
      <TextLink destino="/locais-doacao" />

      <h1 className="pt-8 text-h2">{local.nome}</h1>

      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-sm text-neutro-600">
        <span className="flex items-center gap-1">
          <Icon icon="lucide:clock" className="size-4" />
          Fecha às 18h
        </span>

        <span className="flex items-center gap-1">
          <Icon icon="lucide:map-pin" className="size-4" />
          Centro - Porto Alegre
        </span>
      </div>

      <div className="mt-8 flex flex-col gap-8 lg:flex-row lg:justify-between">
        <div className="flex w-full max-w-189 flex-col gap-6">
          <img
            src="/img/santa-casa-detalhes.png"
            alt="Sala de espera do Banco de Sangue da Santa Casa"
            className="h-58.75 w-full rounded-2xl object-cover"
          />

          <div className="rounded-2xl bg-white p-8">
            <h2 className="text-h4">Horários para doação</h2>

            <ul className="mt-4 divide-y divide-azul-claro border-t border-azul-claro">
              {horarios.map(({ dia, horario }) => (
                <li key={dia} className="flex items-center justify-between py-3 text-sm">
                  <span className="font-bold">{dia}</span>
                  <span>{horario}</span>
                </li>
              ))}

              <li className="flex items-center justify-between py-3 text-sm text-neutro-600">
                <span>Domingo e feriados</span>
                <span className="flex items-center gap-1">
                  <Icon icon="lucide:circle-minus" className="size-4" />
                  Fechado
                </span>
              </li>
            </ul>

            <p className="flex items-center gap-2 pt-3 text-caption text-neutro-600">
              <Icon icon="lucide:info" className="size-4 shrink-0" />O atendimento pode encerrar
              mais cedo quando o limite diário de doadores é atingido.
            </p>
          </div>

          <div className="overflow-hidden rounded-2xl bg-white">
            <img
              src="/img/santa-casa-mapa.png"
              alt="Mapa com a localização do Banco de Sangue Santa Casa"
              className="h-36 w-full object-cover"
            />

            <div className="p-8">
              <h2 className="text-h4">Como chegar</h2>

              <div className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-2">
                <div>
                  <h3 className="text-button">Endereço</h3>

                  <p className="pt-3 text-sm text-neutro-600">{local.endereco}</p>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(local.endereco)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 flex w-fit items-center gap-1 text-button text-azul-escuro underline"
                  >
                    Abrir no mapa
                    <Icon icon="lucide:external-link" className="size-4" />
                  </a>
                </div>

                <div>
                  <h3 className="text-button">Estrutura e acesso</h3>

                  <ul className="flex flex-col gap-3 pt-3">
                    {estrutura.map(({ icone, texto }) => (
                      <li key={texto} className="flex items-center gap-3 text-sm">
                        <IconeCirculo icone={icone} />
                        {texto}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-white p-8">
            <h2 className="text-h4">Antes de ir</h2>

            <div className="grid grid-cols-1 gap-6 pt-4 sm:grid-cols-3">
              {antesDeIr.map(({ icone, titulo, descricao }) => (
                <div key={titulo} className="flex flex-col gap-2">
                  <IconeCirculo icone={icone} />
                  <h3 className="text-button text-azul-escuro">{titulo}</h3>
                  <p className="text-sm text-neutro-600">{descricao}</p>
                </div>
              ))}
            </div>

            <Link
              to="/orientacoes"
              className="mt-6 flex w-fit items-center gap-1 text-button text-azul-escuro underline"
            >
              Consultar todas as orientações
              <Icon icon="akar-icons:arrow-right" className="size-4" />
            </Link>
          </div>
        </div>

        <aside className="flex w-full flex-col gap-6 lg:max-w-96.25">
          <div className="rounded-2xl bg-white p-8">
            <h2 className="text-h4">Quer doar neste local?</h2>

            <p className="pt-2 text-sm text-neutro-600">Agende sua doação em poucos passos.</p>

            <Button
              className="mt-4 w-full rounded-xl px-6 py-3 text-white"
              onClick={comecarAgendamento}
            >
              Começar agendamento
            </Button>

            <p className="flex items-start gap-2 pt-3 text-caption text-neutro-600">
              <Icon icon="lucide:info" className="mt-0.5 size-4 shrink-0" />
              No local de doação, a equipe de triagem também fará algumas perguntas rápidas para
              confirmar sua doação.
            </p>
          </div>

          <div className="rounded-2xl bg-white p-8">
            <h2 className="text-h4">Contato</h2>

            <ul className="flex flex-col gap-4 pt-4">
              {contatos.map(({ icone, rotulo, texto, href }) => (
                <li key={rotulo} className="flex items-center gap-3">
                  <IconeCirculo icone={icone} />

                  <div className="flex flex-col">
                    <span className="text-caption text-neutro-600">{rotulo}</span>
                    <a href={href} className="text-button text-azul-escuro underline">
                      {texto}
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </section>
  );
}

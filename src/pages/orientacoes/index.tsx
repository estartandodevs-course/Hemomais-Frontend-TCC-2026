import { CardOrientacao } from "@/components/modules/cards-orientacao";
import { Icon } from "@iconify/react";
import { useNavigate } from "react-router";

export function Orientacoes() {
  const navigate = useNavigate();

  return (
    <main>
      <section className="px-4.5 py-9.5 md:px-20 md:pt-10 md:pb-20">
        <div className="flex justify-start gap-2 text-button">
          <Icon icon="akar-icons:arrow-left" className="size-4" />
          <button onClick={() => navigate("/home-doador")}>Voltar</button>
        </div>

        <h2 className="pt-6 md:pt-10">Orientações para doar</h2>

        <p className="border-b-2 border-azul-claro pt-3 pb-8 md:pb-10">
          Saiba o que fazer antes, durante e depois da doação.
        </p>
      </section>

      {/* Antes da doação */}
      <section className="grid grid-cols-1 gap-6 border-b-2 border-azul-claro px-4.5 pb-8 md:grid-cols-[1fr_1fr] md:gap-10 md:px-20 md:py-10 xl:gap-25">
        <div className="w-full max-w-117.25">
          <h2>Antes da doação</h2>
          <p className="pt-3">
            Prepare-se com antecedência para chegar bem e doar com tranquilidade.
          </p>
        </div>

        <div className="w-full max-w-177.75">
          <CardOrientacao
            className="mb-4"
            icone="lucide:id-card"
            titulo="Documento"
            descricao="Leve um documento oficial com foto."
          />
          <CardOrientacao
            className="mb-4"
            icone="lucide:utensils"
            titulo="Alimentação"
            descricao="Alimente-se antes de doar e evite alimentos gordurosos nas 3 horas anteriores."
          />
          <CardOrientacao
            className="mb-4"
            icone="hugeicons:glass-water"
            titulo="Hidrate-se"
            descricao="Beba bastante água no dia da doação."
          />
          <CardOrientacao
            className="mb-4"
            icone="lucide:moon"
            titulo="Descanso"
            descricao="Durma pelo menos 6 horas nas últimas 24 horas."
          />
          <CardOrientacao
            className="mb-4"
            icone="lucide:clipboard"
            titulo="Verifique os critérios"
            descricao="Confira se você atende aos requisitos para doar sangue."
          />
          <CardOrientacao
            icone="icon-park-outline:liqueur"
            titulo="Evite bebidas alcoólicas"
            descricao="Não consuma álcool nas 12 horas anteriores à doação."
          />
        </div>
      </section>

      {/* Durante a doação */}
      <section className="grid grid-cols-1 gap-6 border-b-2 border-azul-claro px-4.5 py-8 md:grid-cols-[1fr_1fr] md:gap-10 md:px-20 md:py-10 xl:gap-25">
        <div className="w-full max-w-117.25">
          <h2>Durante a doação</h2>
          <p className="pt-3">Saiba o que esperar em cada etapa e como ajudar a equipe.</p>
        </div>

        <div className="w-full max-w-177.75">
          <CardOrientacao
            className="mb-4"
            icone="lucide:file-plus-corner"
            titulo="Faça seu cadastro"
            descricao="Apresente seus documentos e forneça as informações solicitadas."
          />
          <CardOrientacao
            className="mb-4"
            icone="streamline-ultimate:checkup-chart"
            titulo="Passe pela triagem"
            descricao="Responda com sinceridade às perguntas sobre sua saúde e seus hábitos."
          />
          <CardOrientacao
            icone="streamline:blood-bag-donation"
            titulo="Realize a coleta"
            descricao="A retirada do sangue costuma levar de 8 a 12 minutos."
          />
        </div>
      </section>

      {/* Após a doação */}
      <section className="grid grid-cols-1 gap-6 px-4.5 py-8 md:grid-cols-[1fr_1fr] md:gap-10 md:px-20 md:py-10 xl:gap-25">
        <div className="w-full max-w-117.25">
          <h2>Após a doação</h2>
          <p className="pt-3">
            Confira os cuidados necessários para se recuperar bem, evitar desconfortos e retomar
            suas atividades com segurança.
          </p>
        </div>

        <div className="w-full max-w-177.75">
          <CardOrientacao
            className="mb-4"
            icone="lucide:sandwich"
            titulo="Faça um lanche"
            descricao="Faça o lanche oferecido pelo hemocentro."
          />
          <CardOrientacao
            className="mb-4"
            icone="hugeicons:glass-water"
            titulo="Hidrate-se"
            descricao="Beba bastante água nas próximas 24 horas."
          />
          <CardOrientacao
            className="mb-4"
            icone="ic:outline-weekend"
            titulo="Descanse"
            descricao="Permaneça no local por pelo menos 15 minutos."
          />
          <CardOrientacao
            className="mb-4"
            icone="ic:outline-weekend"
            titulo="Evite esforços"
            descricao="Não pratique atividades físicas intensas nas próximas 12 horas."
          />
          <CardOrientacao
            icone="icon-park-outline:liqueur"
            titulo="Evite bebidas alcoólicas"
            descricao="Não consuma álcool nas 12 horas anteriores à doação."
          />
        </div>
      </section>
    </main>
  );
}

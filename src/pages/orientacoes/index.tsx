import { CardOrientacao } from "@/components/modules/cards-orientacao";
import { TextLink } from "@/components/modules/text-link";

export function Orientacoes() {
  return (
    <main className="px-20 pt-10 pb-20">
      <section>
        <TextLink destino="/" />
        <h2 className="pt-10">Orientações para doar</h2>
        <p className="border-b-2 border-azul-claro pt-3 pb-10">
          Saiba o que fazer antes, durante e depois da doação.
        </p>
      </section>

      <section className="flex flex-row justify-between border-b-2 border-azul-claro">
        <div className="max-w-117.25 pt-10">
          <h2>Antes da doação</h2>
          <p className="pt-3">
            Prepare-se com antecedência para chegar bem e doar com tranquilidade.
          </p>
        </div>
        <div className="max-w-177.75 pt-10 pb-10">
          <CardOrientacao
            icone="lucide:id-card"
            titulo="Documento"
            descricao="Leve um documento oficial com foto."
          />
          <CardOrientacao
            icone="food"
            titulo="Alimentação"
            descricao="Alimente-se antes de doar e evite alimentos gordurosos nas 3 horas anteriores."
          />
          <CardOrientacao
            icone="hugeicons:glass-water"
            titulo="Hidrate-se"
            descricao="Beba bastante água no dia da doação."
          />
          <CardOrientacao
            icone="sono"
            titulo="Descanso"
            descricao="Durma pelo menos 6 horas nas últimas 24 horas."
          />
          <CardOrientacao
            icone="share"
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

      <section className="flex flex-row justify-between border-b-2 border-azul-claro pt-10 pb-10">
        <div className="max-w-117.25">
          <h2>Durante a doação</h2>
          <p>Saiba o que esperar em cada etapa e como ajudar a equipe.</p>
        </div>
        <div className="max-w-177.75">
          <CardOrientacao
            icone="lucide:file-plus-corner"
            titulo="Faça seu cadastro"
            descricao="Apresente seus documentos e forneça as informações solicitadas."
          />
          <CardOrientacao
            icone="streamline-ultimate:checkup-chart"
            titulo="Passe pela triagem"
            descricao="Responda com sinceridade às perguntas sobre sua saúde e seus hábitos."
          />
          <CardOrientacao
            icone="streamline:blood-bag-donation"
            titulo="Realiza a coleta"
            descricao="A retirada do sangue costuma levar de 8 a 12 minutos."
          />
        </div>
      </section>

      <section className="flex flex-row justify-between pt-10">
        <div className="max-w-117.25">
          <h2>Após a doação</h2>
          <p>
            Confira os cuidados necessários para se recuperar bem, evitar desconfortos e retomar
            suas atividades com segurança.
          </p>
        </div>
        <div className="max-w-177.75">
          <CardOrientacao
            icone="lucide:sandwich"
            titulo="Faça um lanche"
            descricao="Faça o lanche oferecido pelo hemocentro."
          />
          <CardOrientacao
            icone="hugeicons:glass-water"
            titulo="Hidrate-se"
            descricao="Beba bastante água nas próximas 24 horas."
          />
          <CardOrientacao
            icone="ic:outline-weekend"
            titulo="Descanse"
            descricao="Permaneça no local por pelo menos 15 minutos."
          />
          <CardOrientacao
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

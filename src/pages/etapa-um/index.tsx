import { ProgressBar } from "@/components/modules/progress-bar";

export function EtapaUm() {
  return (
    <section>
      <ProgressBar etapaAtual={1} totalEtapas={5} linkVoltar="/avaliacao" />;
      <div className="px-[81.5px] pt-10">
        <h2 className="max-w-100 text-h2">Você já doou sangue alguma vez?</h2>
        <p className="max-w-112.75 pt-3 text-lead">
          Assim sabemos se é sua primeira doação e calculamos o intervalo certo.
        </p>
      </div>
    </section>
  );
}

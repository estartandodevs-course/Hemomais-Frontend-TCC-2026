import { Route, Routes } from "react-router";
import { RootLayout } from "@/components/layouts/root-layout";
import { Home } from "@/pages/home";
import { NotFound } from "@/pages/not-found";
import { Introducao } from "@/pages/avaliacao/introducao";
import { FormularioAvaliacao } from "@/pages/avaliacao/formulario-avaliacao";
import { EtapaUm } from "@/pages/avaliacao/etapa-um";
import { EtapaDois } from "@/pages/avaliacao/etapa-dois";
import { Orientacoes } from "@/pages/orientacoes";
import { EtapaTres } from "@/pages/avaliacao/etapa-tres";
import { EtapaQuatro } from "@/pages/avaliacao/etapa-quatro";
import { EtapaCinco } from "@/pages/avaliacao/etapa-cinco";
import { EtapaSeis } from "@/pages/avaliacao/etapa-seis-final";
import { LocaisDoacao } from "@/pages/locais-doacao";
import { IntroducaoComLocal } from "@/pages/avaliacao/introducao-local";
import { DetalhesLocal } from "@/pages/detalhes-local";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/orientacoes" element={<Orientacoes />} />
        <Route path="/introducao" element={<Introducao />} />
        <Route path="/introducao-local" element={<IntroducaoComLocal />} />
        <Route path="/locais-doacao" element={<LocaisDoacao />} />
        <Route path="/detalhes-local" element={<DetalhesLocal />} />

        <Route path="/avaliacao" element={<FormularioAvaliacao />}>
          <Route path="etapa-um" element={<EtapaUm />} />
          <Route path="etapa-dois" element={<EtapaDois />} />
          <Route path="etapa-tres" element={<EtapaTres />} />
          <Route path="etapa-quatro" element={<EtapaQuatro />} />
          <Route path="etapa-cinco" element={<EtapaCinco />} />
          <Route path="etapa-seis-final" element={<EtapaSeis />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

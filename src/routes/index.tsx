import { Route, Routes } from "react-router";
import { RootLayout } from "@/components/layouts/root-layout";
import { Home } from "@/pages/home";
import { HomeDoador } from "@/pages/home-doador";
import { Orientacoes } from "@/pages/orientacoes";
import { NotFound } from "@/pages/not-found";
import { Introducao } from "@/pages/avaliacao/introducao";
import { IntroducaoComLocal } from "@/pages/avaliacao/introducao-local";
import { EtapaUm } from "@/pages/avaliacao/etapa-um";
import { EtapaDois } from "@/pages/avaliacao/etapa-dois";
import { EtapaTres } from "@/pages/avaliacao/etapa-tres";
import { EtapaQuatro } from "@/pages/avaliacao/etapa-quatro";
import { EtapaCinco } from "@/pages/avaliacao/etapa-cinco";
import { EtapaSeis } from "@/pages/avaliacao/etapa-seis-final";
import { FormularioAvaliacao } from "@/pages/avaliacao/formulario-avaliacao";
import { LocaisDoacao } from "@/pages/locais-doacao";
import { DetalhesLocal } from "@/pages/detalhes-local";
import { DataHorario } from "@/pages/agendamento/data-horario";
import { Identificacao } from "@/pages/agendamento/identificacao/identificacao";
import { Login } from "@/pages/login-doador";
import { Lembrete } from "@/pages/agendamento/lembrete";
import { AgendamentoConfirmado } from "@/pages/agendamento/agendamento-confirmado";
import { ProtectedRoute } from "@/components/layouts/protected-route";
import { MeusDados } from "@/pages/home-doador/meus-dados";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/home-doador" element={<HomeDoador />} />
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
        <Route path="/agendamento" element={<DataHorario />} />
        <Route path="/identificacao" element={<Identificacao />} />
        <Route path="/lembrete" element={<Lembrete />} />
        <Route path="/agendamento-confirmado" element={<AgendamentoConfirmado />} />
        <Route path="/login" element={<Login />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/home-doador" element={<HomeDoador />} />

          <Route path="/home-doador" element={<HomeDoador />} />
          <Route path="/meus-dados" element={<MeusDados />} />
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

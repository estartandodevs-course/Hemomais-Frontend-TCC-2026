import { Route, Routes } from "react-router";
import { RootLayout } from "@/components/layouts/root-layout";
import { Home } from "@/pages/home";
import { NotFound } from "@/pages/not-found";
import { Avaliacao } from "@/pages/avaliacao";
import { EtapaUm } from "@/pages/etapa-um";
import { Orientacoes } from "@/pages/orientacoes";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/orientacoes" element={<Orientacoes />} />
        <Route path="/avaliacao" element={<Avaliacao />} />
        <Route path="/etapa-um" element={<EtapaUm />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

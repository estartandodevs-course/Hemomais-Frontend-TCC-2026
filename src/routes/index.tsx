import { Route, Routes } from "react-router";
import { RootLayout } from "@/components/layouts/root-layout";
import { Home } from "@/pages/home";
import { NotFound } from "@/pages/not-found";
import { AvaliaçaoIntroduçao } from "@/pages/avaliaçao-introduçao";

export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path="/avaliaçao-introduçao" element={<AvaliaçaoIntroduçao />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}

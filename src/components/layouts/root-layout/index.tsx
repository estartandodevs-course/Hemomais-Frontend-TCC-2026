import { Outlet } from "react-router";
import { Header } from "@/components/features/header";
import { Footer } from "@/components/features/footer";

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="root-layout-footer">
        <Footer />
      </footer>
    </div>
  );
}

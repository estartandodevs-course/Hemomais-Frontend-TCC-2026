import { Link } from "react-router";
import { Menu } from "@/components/features/menu";
import { Button } from "@/components/modules/button";

export function Header() {
  return (
    <header className="flex h-20 w-full items-center justify-between border-b-2 border-azul-claro px-5 py-3 md:px-10 lg:px-20">
      <Link to="/" className="h-10 w-35">
        <img src="img/logo.png" alt="Logo hemo+" />
      </Link>

      <div className="flex gap-5">
        <Button variant="secondary" type="button">
          <Link to="/entrar">Entrar</Link>
        </Button>

        <Menu />
      </div>
    </header>
  );
}

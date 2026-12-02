import type { ReactNode } from "react";
import { Link } from "react-router";
import { Icon } from "@iconify/react";

function FooterUl({ children }: { children: ReactNode }) {
  return <ul className="m-0 flex list-none flex-col gap-2 p-0 text-body">{children}</ul>;
}

function FooterLi({ children, caminho }: { children: ReactNode; caminho?: string }) {
  const classes = "flex items-center gap-2 text-inherit no-underline";

  return (
    <li>
      {caminho ? (
        <a href={caminho} className={classes}>
          {children}
        </a>
      ) : (
        <span className={classes}>{children}</span>
      )}
    </li>
  );
}

function FooterH3({ children }: { children: ReactNode }) {
  return <h3 className="mb-4 flex-wrap text-button text-azul-escuro">{children}</h3>;
}

export function Footer() {
  return (
    <footer className="min-h-75 w-full border-t-2 border-t-azul-claro px-5 pt-10 pb-6 md:px-20 md:pt-14.5 xl:px-20">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-[1.5fr_1fr_1fr_1fr] md:gap-x-10">
        <section className="flex flex-col gap-2">
          <Link to="/" className="footer-logo">
            <img className="h-7.25 w-27" src="img/logo.png" alt="logo hemo+" />
          </Link>

          <p>Sua doação faz a diferença.</p>
          <p>Volte a doar e continue salvando vidas!</p>
        </section>

        <section className="">
          <FooterH3>Institucional</FooterH3>

          <FooterUl>
            <FooterLi caminho="#">Sobre o Hemo+</FooterLi>
            <FooterLi caminho="#">Termos de uso</FooterLi>
            <FooterLi caminho="#">Privacidade</FooterLi>
            <FooterLi caminho="#"> Perguntas frequentes </FooterLi>
          </FooterUl>
        </section>

        <section className="">
          <FooterH3>Navegação</FooterH3>

          <FooterUl>
            <FooterLi caminho="#">Quando posso doar?</FooterLi>
            <FooterLi caminho="#">Onde você quer doar?</FooterLi>
            <FooterLi caminho="#">Para hemocentros</FooterLi>
          </FooterUl>
        </section>

        <section className="col-span-2 md:col-span-1">
          <FooterH3>Contato</FooterH3>

          <FooterUl>
            <FooterLi caminho="#">
              <Icon icon="mdi:email-outline" className="size-5" />
              contato@hemo+.com
            </FooterLi>
            <FooterLi>
              <Icon icon="mdi:map-marker-outline" className="size-5" />
              Brasil
            </FooterLi>
            <FooterLi>
              <Icon icon="mdi:card-account-details-outline" className="size-5" />
              CNPJ 00.000.000/0001-00
            </FooterLi>
          </FooterUl>
        </section>
      </div>

      <div className="mt-10 border-t-2 border-azul-claro pt-5">
        <small>© 2026 Hemo+. Todos os direitos reservados.</small>
      </div>
    </footer>
  );
}

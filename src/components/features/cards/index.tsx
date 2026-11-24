import { Link } from "react-router";
import { Button } from "@/components/modules/button";

interface CardProps {
  variant?: "primary" | "secondary";
  title: string;
  address: string;
  hours: string;
  aboutHref: string;
  scheduleHref?: string;
}

export function Card({ title, address, hours, aboutHref, scheduleHref }: CardProps) {
  return (
    <div className="flex max-w-100 flex-col justify-center rounded-xl bg-white px-8 py-10.5">
      <h4 className="pb-3 text-h4">{title}</h4>
      <p className="pb-4"> {address}</p>

      <p className="text-button">Horários para a doação</p>
      <p className="pb-10.5">{hours}</p>

      {scheduleHref ? (
        <>
          <Button variant="primary">
            <Link to={scheduleHref} className="flex justify-center text-button">
              Agendar pelo hemo+
            </Link>
          </Button>
          <Link
            to={aboutHref}
            className="flex w-full justify-center pt-2 pb-10.5 text-link-small underline"
          >
            Sobre o local
          </Link>
        </>
      ) : (
        <Button variant="secondary">
          <Link to={aboutHref} className="flex justify-center text-button">
            Sobre o local
          </Link>
        </Button>
      )}
    </div>
  );
}

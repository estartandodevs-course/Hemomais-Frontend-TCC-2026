import { useNavigate } from "react-router";

import { LoginForm } from "@/pages/agendamento/identificacao/components-identificacao/login-form";

export function Login() {
  const navigate = useNavigate();

  function finalizarLogin() {
    navigate("/home-doador");
  }

  return (
    <main className="px-4.5 py-10 md:px-20 md:py-16">
      <div className="w-full max-w-120">
        <h1 className="mb-3 text-h1 text-azul-escuro">Bem-vindo de volta!</h1>

        <p className="mb-8 text-neutro-600">
          Entre na sua conta para acessar suas informações e acompanhar suas doações.
        </p>

        <LoginForm onSuccess={finalizarLogin} contexto="doador" />
      </div>
    </main>
  );
}

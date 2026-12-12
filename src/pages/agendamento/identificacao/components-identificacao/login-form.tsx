import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/modules/button";
import { CampoFormulario } from "@/components/modules/campo-formulario/campo-formulario";
import { loginUsuario } from "@/services/login-usuario";

interface LoginFormProps {
  onSuccess: (dados: unknown) => void;
  contexto?: "agendamento" | "doador";
}

export function LoginForm({ onSuccess, contexto = "agendamento" }: LoginFormProps) {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  const formularioValido = email.trim() !== "" && senha !== "";

  const textos = {
    agendamento: {
      titulo: "Vamos entrar na sua conta",
      descricao: "Para confirmar sua doação, precisamos do seu e-mail e senha.",
    },
    doador: {
      titulo: "Entre na sua conta",
      descricao: "Acesse sua conta para consultar suas informações e acompanhar suas doações.",
    },
  };

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (!formularioValido || enviando) return;

    setErro("");
    setEnviando(true);

    try {
      const dados = await loginUsuario({ email, senha });

      sessionStorage.setItem("token", dados.token);
      sessionStorage.setItem("email", email.trim());

      onSuccess(dados);
    } catch (err) {
      const erroDoBack = err instanceof Error && err.message.startsWith("HTTP");

      setErro(
        erroDoBack ? "E-mail ou senha incorretos." : "Não foi possível conectar. Tente novamente.",
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} className="w-full max-w-120 space-y-5">
      <div>
        <h2 className="text-h2">{textos[contexto].titulo}</h2>

        <p className="mt-3 pb-8 text-lead">{textos[contexto].descricao}</p>
      </div>

      <CampoFormulario
        label="E-mail"
        name="email"
        type="email"
        value={email}
        onChange={setEmail}
        placeholder="seuemail@email.com"
        obrigatorio
      />

      <CampoFormulario
        label="Senha"
        name="senha"
        type="password"
        value={senha}
        onChange={setSenha}
        placeholder="Digite sua senha"
        helperText="Mínimo 8 caracteres"
        obrigatorio
      />

      <button type="button" className="block text-button underline">
        Esqueci minha senha
      </button>

      {erro && (
        <p role="alert" className="text-sm text-vermelho">
          {erro}
        </p>
      )}

      <Button
        type="submit"
        variant="primary"
        disabled={!formularioValido || enviando}
        loading={enviando}
        className="w-fit"
      >
        Entrar na conta
      </Button>
    </form>
  );
}

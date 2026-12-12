import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/modules/button";
import { CampoFormulario } from "@/components/modules/campo-formulario/campo-formulario";
import { cadastrarUsuario } from "@/services/cadastro-usuario";
import { loginUsuario } from "@/services/login-usuario";
import { formatarNome } from "@/utils/formata-nome";
interface CadastroFormProps {
  onSuccess: (dados: unknown) => void;
}

export function CadastroForm({ onSuccess }: CadastroFormProps) {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmar, setConfirmar] = useState("");
  const [enviando, setEnviando] = useState(false);
  const [erro, setErro] = useState("");

  const senhasDiferentes = confirmar !== "" && senha !== confirmar;

  const regrasSenha = {
    minimo: senha.length >= 8,
    maiuscula: /[A-Z]/.test(senha),
    minuscula: /[a-z]/.test(senha),
    especial: /[^a-zA-Z0-9]/.test(senha),
  };

  const senhaValida = Object.values(regrasSenha).every(Boolean);

  const formularioValido =
    nome.trim() !== "" && email.trim() !== "" && senhaValida && senha === confirmar;

  async function enviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();

    if (!formularioValido || enviando) return;

    setErro("");
    setEnviando(true);

    try {
      const preTriagemId = sessionStorage.getItem("preTriagemId");
      const sexoInformado = sessionStorage.getItem("sexoInformado");

      // Verifica se os dados da avaliação estão disponíveis.
      if (!preTriagemId || !sexoInformado) {
        setErro("Não encontramos os dados da avaliação. Por favor, realize a avaliação novamente.");
        return;
      }

      // Cria o cadastro do usuário.
      const dados = await cadastrarUsuario({
        nome: formatarNome(nome),
        email: email.trim(),
        senha,
        confirmarSenha: confirmar,
        sexo: Number(sexoInformado),
        preTriagemId,
      });

      // Realiza login automaticamente após o cadastro.
      const respostaLogin = await loginUsuario({
        email: email.trim(),
        senha,
      });

      // Salva o token e o e-mail.
      sessionStorage.setItem("token", respostaLogin.token);
      sessionStorage.setItem("email", email.trim());

      // Remove os dados temporários após o cadastro.
      sessionStorage.removeItem("preTriagemId");
      sessionStorage.removeItem("sexoInformado");

      onSuccess(dados);
    } catch (err) {
      const erroDoBack = err instanceof Error && err.message.startsWith("HTTP");

      setErro(
        erroDoBack
          ? "Não foi possível concluir o cadastro ou autenticar sua conta."
          : "Não foi possível conectar. Tente novamente.",
      );
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form onSubmit={enviar} className="max-w-120 space-y-5">
      <div>
        <h2 className="text-h2">Vamos criar seu cadastro</h2>

        <p className="mt-3 pb-16 text-lead">
          Para confirmar sua doação, precisamos do seu nome, e-mail e uma senha.
        </p>
      </div>

      <CampoFormulario
        label="Nome completo"
        name="nome"
        value={nome}
        onChange={setNome}
        placeholder="Digite seu nome completo"
        helperText="Como está no seu documento com foto."
        obrigatorio
      />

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
        placeholder="Crie uma senha"
        obrigatorio
      />

      {senha.length > 0 && (
        <ul className="mt-2 space-y-2 text-xs" aria-live="polite">
          <li className={regrasSenha.minimo ? "text-green-600" : "text-gray-500"}>
            {regrasSenha.minimo ? "✓" : "○"} Mínimo de 8 caracteres
          </li>

          <li className={regrasSenha.maiuscula ? "text-green-600" : "text-gray-500"}>
            {regrasSenha.maiuscula ? "✓" : "○"} Uma letra maiúscula (A-Z)
          </li>

          <li className={regrasSenha.minuscula ? "text-green-600" : "text-gray-500"}>
            {regrasSenha.minuscula ? "✓" : "○"} Uma letra minúscula (a-z)
          </li>

          <li className={regrasSenha.especial ? "text-green-600" : "text-gray-500"}>
            {regrasSenha.especial ? "✓" : "○"} Um caractere especial (@, #, !, $)
          </li>
        </ul>
      )}

      <CampoFormulario
        label="Confirmar senha"
        name="confirmarSenha"
        type="password"
        value={confirmar}
        onChange={setConfirmar}
        placeholder="Digite a senha novamente"
        helperText={senhasDiferentes ? "As senhas não são iguais." : undefined}
        error={senhasDiferentes}
        obrigatorio
      />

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
        Criar cadastro
      </Button>
    </form>
  );
}

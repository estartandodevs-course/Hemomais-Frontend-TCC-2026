# Hemo+ — Conectando pessoas à doação de sangue

O **Hemo+** é uma plataforma desenvolvida com o objetivo de facilitar o acesso à doação de sangue, aproximando doadores dos hemocentros e tornando o processo de agendamento mais simples, acessível e organizado.

O projeto foi desenvolvido como Trabalho de Conclusão de Curso (TCC) da **Estartando Devs**, com foco em tecnologia, saúde e impacto social.

## Objetivo do projeto

Incentivar a doação de sangue por meio de uma plataforma que permite aos usuários encontrar locais de doação, consultar orientações, realizar uma avaliação inicial e agendar sua doação.

O projeto também busca contribuir com o **ODS 3 — Saúde e Bem-Estar**, promovendo a conscientização sobre a importância da doação de sangue.

## Funcionalidades

- **Consulta de locais de doação:** visualização de hemocentros, endereços e informações dos locais.
- **Orientações para doação:** informações sobre os cuidados antes, durante e após a doação.
- **Avaliação inicial:** formulário para coleta de informações e identificação da previsão de quando o usuário poderá doar.
- **Agendamento:** seleção de local, data e horário conforme a disponibilidade.
- **Autenticação:** cadastro e login de usuários.
- **Área do doador:** consulta à próxima doação, informações da conta e histórico de agendamentos.

## Tecnologias utilizadas

### Front-end

- [React](https://react.dev/) — construção das interfaces e componentes.
- [TypeScript](https://www.typescriptlang.org/) — tipagem estática e maior segurança no desenvolvimento.
- [Tailwind CSS](https://tailwindcss.com/) — estilização das interfaces.
- [Vite](https://vite.dev/) — ferramenta de build e desenvolvimento.
- [React Router](https://reactrouter.com/) — gerenciamento de rotas e navegação.
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API) — comunicação com a API.
- [Iconify](https://iconify.design/) — utilização de ícones.

### Back-end

- C#
- ASP.NET Core
- MySQL
- API REST
- JSON Web Token (JWT)

## Arquitetura

O projeto utiliza uma arquitetura cliente-servidor:

- O **front-end**, desenvolvido em React e TypeScript, é responsável pela interface e pelas interações do usuário.
- O **back-end**, desenvolvido em C# com ASP.NET Core, concentra as regras de negócio e disponibiliza os endpoints da aplicação.
- O **MySQL** é utilizado para armazenamento dos dados.
- A comunicação entre front-end e back-end acontece por meio de requisições HTTP à API.

## Como executar o projeto

### Pré-requisitos

Antes de começar, você precisa ter instalado:

- [Node.js](https://nodejs.org/)
- npm
- Git

### 1. Clone o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### 2. Acesse a pasta do projeto

```bash
cd hemo-mais
```

### 3. Instale as dependências

```bash
npm install
```

### 4. Configure as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto:

```env
VITE_API_URL=https://tgej7y5vn6.execute-api.us-east-1.amazonaws.com/api
```

Caso utilize outra URL para a API, substitua o endereço pelo ambiente correspondente.

### 5. Execute o projeto

```bash
npm run dev
```

A aplicação estará disponível no endereço indicado pelo Vite no terminal, geralmente:

```text
http://localhost:5173
```

## Estrutura do projeto

A organização do front-end segue uma estrutura baseada na separação de responsabilidades:

```text
src/
├── components/
│   ├── features/
│   └── modules/
├── infra/
├── pages/
├── routes/
├── services/
├── types/
├── utils/
├── App.tsx
└── main.tsx
```

- `components/`: componentes reutilizáveis da aplicação.
- `features/`: componentes relacionados a funcionalidades específicas.
- `modules/`: componentes menores e reutilizáveis da interface.
- `infra/`: configurações e recursos de infraestrutura, como comunicação HTTP.
- `pages/`: páginas e telas da aplicação.
- `routes/`: configuração das rotas.
- `services/`: serviços responsáveis pela comunicação com a API.
- `types/`: definições de tipos TypeScript.
- `utils/`: funções auxiliares utilizadas no projeto.

## Hospedagem

O front-end está hospedado na AWS e disponibilizado por meio do CloudFront.

🔗 **Acesse o projeto:** https://d12ynw5pkis9he.cloudfront.net/

## Protótipo no Figma

Confira o protótipo e o design das telas do Hemo+:

[Visualizar protótipo no Figma](https://www.figma.com/design/wemCNA6JfUYzn5M0HiYdj9/Grupo-1---Hemo-?node-id=1291-5900&t=9MIF0niwSLdcQAoa-0)
O desenvolvimento buscou transformar o protótipo elaborado no Figma em uma aplicação funcional, mantendo a consistência visual por meio de componentes reutilizáveis e integração com a API.

## Desenvolvimento

O Hemo+ foi desenvolvido de forma colaborativa por uma equipe multidisciplinar, envolvendo as áreas de UX/UI Design, front-end e back-end.

## Propósito

## Propósito do Hemo+

Acreditamos que salvar vidas deve ser um gesto cada vez mais acessível.

O Hemo+ nasceu com o propósito de aproximar pessoas da doação de sangue, tornando essa jornada mais simples, informativa e acessível. Por meio da plataforma, conectamos potenciais doadores aos locais de doação, oferecemos orientações, avaliação inicial de elegibilidade e agendamento.

Mais do que facilitar um processo, queremos incentivar a solidariedade, fortalecer a cultura da doação e contribuir para que mais pessoas descubram que uma atitude pode fazer a diferença na vida de muitas outras.

**Hemo+: conectando pessoas à esperança de salvar vidas.**

**Doe sangue. Compartilhe vida.**

## Demonstração

Veja o Hemo+ em funcionamento:

![Demonstração do Hemo+](/public/demonstracao/demonstracao.gif)
![Demonstração do Hemo+](/public/demonstracao/menu.png)
![Demonstração do Hemo+](/public/demonstracao/locais-de-doacao.png)
![Demonstração do Hemo+](/public/demonstracao/avaliacao-um.png)
![Demonstração do Hemo+](/public/demonstracao/avaliacao-dois.png)
![Demonstração do Hemo+](/public/demonstracao/area-do-doador.png)
![Demonstração do Hemo+](/public/demonstracao/lembrete.png)

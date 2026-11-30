# 💼 Portfólio — Victor Reis Silva de Paula

> [!NOTE]
> Site de portfólio profissional para apresentar minha trajetória, habilidades, projetos e formas de contato, em português e inglês.

![Versão](https://img.shields.io/badge/Versão-v2.0.0-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.3-007ec6?style=for-the-badge&logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-5.4-007ec6?style=for-the-badge&logo=vite&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

---

## 📚 Índice
- [Links Úteis](#-links-úteis)
- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades Principais](#-funcionalidades-principais)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Dependências](#-dependências)
- [Arquitetura](#-arquitetura)
- [Instalação e Execução](#-instalação-e-execução)
- [Deploy](#-deploy)
- [Estrutura de Pastas](#-estrutura-de-pastas)
- [Demonstração](#-demonstração)
- [Documentações utilizadas](#-documentações-utilizadas)
- [Autor](#-autor)
- [Licença](#-licença)

---

## 🔗 Links Úteis
* 🌐 **Site publicado:** [curriculo-victor-eta.vercel.app](https://curriculo-victor-eta.vercel.app/)
* 💻 **Repositório:** [github.com/VCTRPL/curriculo-victor](https://github.com/VCTRPL/curriculo-victor)

---

## 📝 Sobre o Projeto
Trabalho da disciplina de **Desenvolvimento e Integração de Aplicações Web** (Engenharia de Software, PUC Minas).

O objetivo é ter um site de portfólio simples e direto, que um recrutador consiga ler em poucos minutos, no computador ou no celular. Por isso a identidade visual é limpa: fundo claro, uma única cor de destaque (azul), fonte do sistema e nenhuma animação desnecessária.

---

## ✨ Funcionalidades Principais
- 🌐 **Sobre Mim em PT/EN:** botão no menu troca o idioma do site inteiro sem recarregar a página.
- 🗂️ **Projetos em linha do tempo:** do mais antigo ao mais recente, cada um com nome, descrição, tecnologias, link do GitHub, link do site e imagem.
- 🎓 **Experiências:** instituição, cargo/atividade, período e descrição.
- 📨 **Contato:** ícones clicáveis (e-mail, WhatsApp, LinkedIn, GitHub) e formulário que envia e-mail pelo **EmailJS**.
- ✅ **Validação do formulário:** nome obrigatório, e-mail válido e mensagem com pelo menos 10 caracteres.
- 📱 **Responsivo:** em telas menores que 760px as colunas viram uma só.
- 📄 **Currículo em PDF** para download.

---

## 🛠 Tecnologias Utilizadas

### 💻 Front-end
* **Biblioteca:** React 18
* **Linguagem:** JavaScript (ES6+), JSX
* **Estilização:** CSS puro (variáveis CSS, Flexbox, Grid e media queries)
* **Gerenciamento de Estado:** `useState` do React
* **Build Tool:** Vite 5

### ⚙️ Infraestrutura
* **Hospedagem:** Vercel (gratuita)
* **Envio de e-mail:** EmailJS (sem back-end próprio)

---

## 📦 Dependências

| Pacote | Tipo | Função |
| :--- | :--- | :--- |
| `react`, `react-dom` | produção | Criação e renderização da interface |
| `@emailjs/browser` | produção | Envio do formulário de contato por e-mail |
| `react-icons` | produção | Ícones de e-mail, WhatsApp, LinkedIn e GitHub |
| `vite` | desenvolvimento | Servidor local e build de produção |
| `@vitejs/plugin-react` | desenvolvimento | Suporte a JSX/React no Vite |

---

## 🏗 Arquitetura
É uma **SPA (Single Page Application)**: o navegador carrega um único `index.html` e o React monta a página dentro da `<div id="root">`. O menu usa âncoras (`#sobre`, `#projetos`…) para rolar até cada seção.

- **`App.jsx`** guarda o idioma atual (`useState`) e o passa para as seções via **props**.
- **Componentes** (`Header`, `About`, `Projects`, `Experience`, `Contact`, `Footer`): uma seção por arquivo.
- **`data/content.js`** concentra todo o conteúdo (textos PT/EN, projetos, experiências). Os componentes só leem esses dados e geram o HTML com `.map()`. Para adicionar um projeto, basta incluir um objeto no array `projetos`.
- **Formulário:** campos controlados pelo estado, validação antes do envio e chamada assíncrona ao EmailJS.

```
index.html → main.jsx → App.jsx (idioma)
                           ├── Header      (menu + botão PT/EN)
                           ├── About       (foto, texto, habilidades)
                           ├── Projects    (linha do tempo)
                           ├── Experience  (formação)
                           ├── Contact     (ícones + formulário → EmailJS)
                           └── Footer
                 data/content.js → fornece o conteúdo para todos
```

---

## 🔧 Instalação e Execução

### Pré-requisitos
* **Node.js** 18 ou superior
* **npm**

### 🔑 Variáveis de Ambiente
Copie `.env.example` para `.env.local` e preencha com os dados da sua conta no [EmailJS](https://www.emailjs.com/):

| Variável | Descrição |
| :--- | :--- |
| `VITE_EMAILJS_SERVICE_ID` | ID do serviço de e-mail (ex.: Gmail) |
| `VITE_EMAILJS_TEMPLATE_ID` | ID do template (usa `{{from_name}}`, `{{from_email}}`, `{{message}}`, `{{reply_to}}`) |
| `VITE_EMAILJS_PUBLIC_KEY` | Chave pública da conta |

Sem essas variáveis, o site funciona normalmente e o formulário avisa para usar o e-mail direto.

### ⚡ Como Executar
```bash
git clone https://github.com/VCTRPL/curriculo-victor.git
cd curriculo-victor
npm install
npm run dev
```
Acesse `http://localhost:5173`.

---

## 🚀 Deploy
```bash
npm run build     # gera a pasta dist/
npm run preview   # testa o build localmente
```
Na **Vercel**: importe o repositório, use `npm run build` como comando de build e `dist` como pasta de saída, e cadastre as três variáveis do EmailJS em *Settings → Environment Variables*. Cada `git push` na branch `main` publica uma nova versão.

---

## 📂 Estrutura de Pastas
```
curriculo-victor/
├── public/
│   ├── foto.jpg                       # foto de perfil
│   ├── projects/                      # imagens dos projetos
│   │   ├── portfolio-3d.webp
│   │   ├── allmar.webp
│   │   └── fatboy.webp
│   └── Curriculo_Victor_Reis_Silva_de_Paula.pdf
├── src/
│   ├── components/
│   │   ├── Header.jsx                 # menu e botão de idioma
│   │   ├── About.jsx                  # Sobre Mim
│   │   ├── Projects.jsx               # linha do tempo de projetos
│   │   ├── Experience.jsx             # experiências
│   │   ├── Contact.jsx                # ícones + formulário (EmailJS)
│   │   └── Footer.jsx
│   ├── data/
│   │   └── content.js                 # todo o conteúdo do site
│   ├── App.jsx                        # junta as seções e guarda o idioma
│   ├── main.jsx                       # ponto de entrada do React
│   └── index.css                      # estilos e responsividade
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

---

## 🎥 Demonstração

| Portfólio 3D | All Mar Beach Sports | FatBoy Defumados |
| :---: | :---: | :---: |
| <img src="public/projects/portfolio-3d.webp" width="260"> | <img src="public/projects/allmar.webp" width="260"> | <img src="public/projects/fatboy.webp" width="260"> |

---

## 🔗 Documentações utilizadas
* 📖 [React](https://react.dev/)
* 📖 [Vite](https://vite.dev/)
* 📖 [EmailJS](https://www.emailjs.com/docs/)
* 📖 [React Icons](https://react-icons.github.io/react-icons/)
* 📖 [Vercel](https://vercel.com/docs)

---

## 👤 Autor
**Victor Reis Silva de Paula**: [GitHub](https://github.com/VCTRPL) · [LinkedIn](https://linkedin.com/in/victor-paula)

---

## 📄 Licença
Uso pessoal e acadêmico.

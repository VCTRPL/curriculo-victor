// Todo o conteúdo do site fica aqui.
// Para atualizar textos, projetos ou experiências, edite só este arquivo.

export const perfil = {
  nome: 'Victor Reis Silva de Paula',
  foto: '/foto.jpg',
  cidade: 'Betim, MG',
  email: 'victorrsdp@gmail.com',
  telefone: '(31) 99777-7135',
  whatsapp: 'https://wa.me/5531997777135',
  linkedin: 'https://linkedin.com/in/victor-paula',
  github: 'https://github.com/VCTRPL',
  curriculo: '/Curriculo_Victor_Reis_Silva_de_Paula.pdf',
};

// Sobre Mim em português e inglês
export const sobre = {
  pt: {
    titulo: 'Estudante de Engenharia de Software',
    texto: [
      'Sou estudante de Engenharia de Software na PUC Minas, com previsão de conclusão em 2029. Gosto de criar sites e sistemas bonitos, simples de usar e que funcionem bem.',
      'Tenho conhecimentos em HTML, CSS, JavaScript, React e Python, e estou estudando Java. Uso Git, GitHub e VS Code no dia a dia dos meus projetos.',
      'Sou fluente em inglês (diploma Cambridge). Meu objetivo é conquistar minha primeira oportunidade na área de desenvolvimento de software.',
    ],
  },
  en: {
    titulo: 'Software Engineering student',
    texto: [
      'I am a Software Engineering student at PUC Minas, expected to graduate in 2029. I enjoy building good-looking websites and systems that are simple to use and work well.',
      'I know HTML, CSS, JavaScript, React and Python, and I am currently studying Java. I use Git, GitHub and VS Code in my everyday projects.',
      'I am fluent in English (Cambridge diploma). My goal is to land my first opportunity in software development.',
    ],
  },
};

export const habilidades = ['HTML', 'CSS', 'JavaScript', 'React', 'Python', 'Java', 'Git', 'GitHub'];

// Projetos: do mais antigo para o mais recente (linha do tempo)
export const projetos = [
  {
    nome: 'Snakobra (JogoPy)',
    data: 'Jun/2026',
    descricao: {
      pt: 'Jogo da cobrinha em Python, projeto final da disciplina Introdução a Algoritmos, com pontuação, ranking Top 5 salvo em arquivo e testes automatizados.',
      en: 'Snake game in Python, the final project of the Introduction to Algorithms course, with score, a Top 5 ranking saved to file and automated tests.',
    },
    tecnologias: ['Python', 'Pygame', 'pytest'],
    repositorio: 'https://github.com/VCTRPL/JogoPy',
    site: null,
    imagem: null,
  },
  {
    nome: 'Portfólio 3D',
    data: 'Out/2026',
    descricao: {
      pt: 'Portfólio interativo em 3D: um escritório à noite com um computador retrô. Ao ligar o computador, o currículo aparece na tela do monitor como um site navegável.',
      en: 'Interactive 3D portfolio: a night-time office with a retro computer. When you turn it on, the résumé shows up on the monitor as a site you can browse.',
    },
    tecnologias: ['React', 'Three.js', 'React Three Fiber', 'Vite'],
    repositorio: 'https://github.com/VCTRPL/Portfolio-3D',
    site: 'https://vctrpl.vercel.app',
    imagem: '/projects/portfolio-3d.webp',
  },
  {
    nome: 'Catálogo de Produtos',
    data: 'Nov/2026',
    descricao: {
      pt: 'Catálogo de produtos em React integrado a uma API REST, com busca por nome e página de detalhes com estoque.',
      en: 'Product catalog in React integrated with a REST API, with search by name and a details page showing stock.',
    },
    tecnologias: ['React', 'Vite', 'Node.js', 'Express'],
    repositorio: 'https://github.com/VCTRPL/catalogo-produtos',
    site: null,
    imagem: null,
  },
  {
    nome: 'All Mar Beach Sports',
    data: 'Nov/2026',
    descricao: {
      pt: 'Site institucional de uma arena de esportes de areia em Betim (MG), com quadra em 3D, galeria, modalidades e botão de reserva.',
      en: 'Website for a beach sports arena in Betim (MG), with a 3D court, gallery, sports offered and a booking button.',
    },
    tecnologias: ['React', 'TypeScript', 'Vite', 'Three.js', 'GSAP'],
    repositorio: 'https://github.com/VCTRPL/allmar',
    site: 'https://allmar-beta.vercel.app',
    imagem: '/projects/allmar.webp',
  },
  {
    nome: 'FatBoy Defumados',
    data: 'Nov/2026',
    descricao: {
      pt: 'Site de uma hamburgueria American BBQ, com cardápio, carrossel de burgers no topo, horário de funcionamento e reserva de mesa pelo WhatsApp.',
      en: 'Website for an American BBQ burger restaurant, with menu, burger carousel, opening hours and table booking via WhatsApp.',
    },
    tecnologias: ['HTML', 'CSS', 'JavaScript', 'Vite', 'GSAP'],
    repositorio: 'https://github.com/VCTRPL/fatboy',
    site: 'https://fatboydefumados.vercel.app',
    imagem: '/projects/fatboy.webp',
  },
];

// Experiências e formação
export const experiencias = [
  {
    local: 'PUC Minas',
    cargo: { pt: 'Bacharelado em Engenharia de Software', en: 'Bachelor of Software Engineering' },
    periodo: { pt: 'Em andamento · conclusão prevista em 2029', en: 'In progress · expected graduation 2029' },
    descricao: {
      pt: 'Graduação em andamento, com projetos acadêmicos em desenvolvimento web, Python e Java.',
      en: 'Degree in progress, with academic projects in web development, Python and Java.',
    },
  },
  {
    local: 'HC School',
    cargo: { pt: 'Curso de inglês · Diploma Cambridge', en: 'English course · Cambridge diploma' },
    periodo: { pt: 'Concluído', en: 'Completed' },
    descricao: {
      pt: 'Curso concluído com diploma Cambridge, com fluência em inglês.',
      en: 'Completed with a Cambridge diploma, reaching fluency in English.',
    },
  },
];

// Textos fixos da interface em cada idioma
export const textos = {
  pt: {
    menu: { sobre: 'Sobre Mim', projetos: 'Projetos', experiencias: 'Experiências', contato: 'Contato' },
    baixarCv: 'Baixar currículo',
    habilidades: 'Habilidades',
    projetosSub: 'Do mais antigo ao mais recente.',
    semImagem: 'Imagem em breve',
    repositorio: 'Repositório',
    verSite: 'Ver site',
    contatoSub: 'Quer conversar sobre uma oportunidade ou um projeto? Me mande uma mensagem.',
    nome: 'Nome',
    email: 'E-mail',
    mensagem: 'Mensagem',
    enviar: 'Enviar',
    enviando: 'Enviando...',
    erroNome: 'Informe seu nome.',
    erroEmail: 'Informe um e-mail válido.',
    erroMensagem: 'A mensagem precisa ter pelo menos 10 caracteres.',
    sucesso: 'Mensagem enviada! Obrigado pelo contato.',
    falha: 'Não foi possível enviar agora. Tente de novo ou use o e-mail ao lado.',
    naoConfigurado: 'Formulário ainda não configurado. Use o e-mail ao lado.',
  },
  en: {
    menu: { sobre: 'About', projetos: 'Projects', experiencias: 'Experience', contato: 'Contact' },
    baixarCv: 'Download résumé',
    habilidades: 'Skills',
    projetosSub: 'From oldest to newest.',
    semImagem: 'Image coming soon',
    repositorio: 'Repository',
    verSite: 'Live site',
    contatoSub: 'Want to talk about an opportunity or a project? Send me a message.',
    nome: 'Name',
    email: 'Email',
    mensagem: 'Message',
    enviar: 'Send',
    enviando: 'Sending...',
    erroNome: 'Please enter your name.',
    erroEmail: 'Please enter a valid email.',
    erroMensagem: 'The message needs at least 10 characters.',
    sucesso: 'Message sent! Thanks for reaching out.',
    falha: 'Could not send right now. Try again or use the email on the side.',
    naoConfigurado: 'Form not configured yet. Please use the email on the side.',
  },
};

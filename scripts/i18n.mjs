// Textos fixos do site em cada idioma. Os textos que vêm de data/*.json têm a tradução
// dentro do próprio item (campos "en" e "es"). Usado por scripts/build.mjs.
// O português é o idioma principal: as outras versões são traduções dele.

export const LANGS = {
  pt: { code: "pt", hreflang: "pt-BR", htmlLang: "pt-BR", og: "pt_BR", prefix: "", name: "Português", short: "PT", casesDir: "trabalhos", privacyDir: "politica-de-privacidade", flag: "br" },
  en: { code: "en", hreflang: "en", htmlLang: "en", og: "en_US", prefix: "/en", name: "English", short: "EN", casesDir: "work", privacyDir: "privacy-policy", flag: "us" },
  es: { code: "es", hreflang: "es", htmlLang: "es", og: "es_ES", prefix: "/es", name: "Español", short: "ES", casesDir: "trabajos", privacyDir: "politica-de-privacidad", flag: "es" },
};

export const T = {
  /* ============================== PORTUGUÊS ============================== */
  pt: {
    meta: {
      title: "WAXLO | Criação de sites profissionais em Lages, SC",
      description: "A WAXLO cria sites profissionais para negócios de Lages e de todo o Brasil: design sob medida, presença no Google e contato direto pelo WhatsApp. Clientes no Brasil e na Irlanda.",
      ogAlt: "WAXLO, criação de sites profissionais em Lages, SC",
    },
    ui: {
      skip: "Pular para o conteúdo",
      navAria: "Principal",
      mnavAria: "Menu",
      logoAria: "WAXLO, página inicial",
      menuOpen: "Abrir menu",
      cta: "Pedir diagnóstico",
      wppAria: "Falar com a WAXLO no WhatsApp",
      langLabel: "Idioma",
      langCurrent: "Idioma atual",
      phone: "(49) 98891-3704",
    },
    nav: ["Trabalhos", "Serviços", "Processo", "Equipe", "Contato"],
    countries: { BR: "Brasil", IE: "Irlanda" },
    footer: {
      brand: "Empresa de tecnologia de Lages, SC. Sites profissionais, presença no Google e marketing.",
      services: "Serviços",
      serviceLinks: ["Sites e landing pages", "Presença no Google", "Marketing e conteúdo"],
      company: "Empresa",
      contact: "Contato",
      city: "Lages, SC, Brasil",
      privacy: "Política de Privacidade",
      cnpj: "CNPJ",
    },
    home: {
      h1: "Sites profissionais para negócios que querem ser encontrados e escolhidos.",
      sub: "A WAXLO é uma empresa de tecnologia de Lages, SC. Criamos o site do seu negócio, colocamos você no Google e organizamos o contato com o cliente pelo WhatsApp. Trabalhamos com clientes no Brasil e na Irlanda.",
      seeWork: "Ver trabalhos",
      pauseAnim: "Pausar animação",
      proof: "No ar em Lages (SC), Angatuba (SP) e Dublin (Irlanda).",
      problemH: "Quando o cliente procura e não encontra você, ele fecha com quem aparece.",
      problemList: ["Seu site não existe ou não explica o que você faz.", "Seu negócio não aparece quando o cliente procura no Google.", "O cliente quer falar com você e não sabe por onde começar."],
      problemBtn: "Conversar sobre isso",
      problemNote: "Primeira conversa gratuita e sem compromisso",
      diffH: "Por que escolher a WAXLO?",
      diffList: ["Uma equipe para tudo: site, Google e contato com o cliente.", "Cada projeto parte do seu negócio, não de um modelo pronto.", "Prazo e valor combinados na reunião e registrados em contrato antes de começar."],
      workH: "O que já entregamos.",
      filterAria: "Filtrar por nicho",
      all: "Todos",
      workAfter: "Quer ver como ficaria o site do seu negócio?",
      workAfterLink: "Fale com a nossa equipe",
      viewer: { title: "Site ao vivo", sizeAria: "Tamanho da tela", desktop: "Computador", mobile: "Celular", close: "Fechar visualização", note: "Se o site não aparecer aqui, ele bloqueia a visualização incorporada.", open: "Abrir site" },
      card: {
        alt: (n) => `Página inicial do site ${n}`,
        play: "Reproduzir vídeo",
        view: "Ver o projeto",
        live: "Ver ao vivo",
        open: "Abrir site",
        newTab: (n) => ` ${n} (nova aba)`,
        logo: (n) => `Logo ${n}`,
      },
      svcH: "O que fazemos pelo seu negócio.",
      svc: [
        ["Site profissional", "Sites e landing pages feitos para o seu negócio, com identidade visual, WhatsApp integrado e otimização para o Google."],
        ["Presença no Google", "Perfil no Google Maps, Search Console e SEO local, para você ser encontrado na sua cidade."],
        ["Marketing e conteúdo", "Posts, campanhas e conteúdo para manter o negócio visível depois que o site vai ao ar."],
      ],
      packH: "Tudo em um único projeto.",
      packP: "Uma equipe, um processo, um resultado.",
      packList: ["Site premium", "Identidade visual", "Presença no Google", "Posts e marketing", "Configuração completa"],
      packBtn: "Quero o pacote completo",
      soonAria: "Em breve",
      soonText: "Sistemas de gestão para clínicas, consultórios e academias estão em desenvolvimento.",
      soonLink: "Quero ser avisado",
      soonWa: "Quero ser avisado quando os sistemas de gestão da WAXLO abrirem.",
      procH: "Como a gente trabalha.",
      procLead: "Antes de qualquer entrega, existe uma conversa. Depois dela, existe um contrato. Só depois existe código.",
      steps: [
        ["Diagnóstico", "Uma conversa sem pressa. Você fala sobre o seu negócio, seus clientes, o que funciona e o que trava. A gente escuta."],
        ["Proposta e contrato", "Tudo documentado: o que será feito, em quanto tempo, por quanto. Sem surpresa depois."],
        ["Desenvolvemos juntos", "Reuniões de alinhamento ao longo do projeto. Você vê, aprova e sugere a cada etapa."],
        ["Entrega e parceria", "Seu projeto no ar, e a gente continua do lado. Suporte, melhorias e uma conexão que não acaba com a entrega."],
      ],
      teamH: "Quem está por trás da WAXLO",
      teamLead: "Uma empresa construída para ajudar negócios a crescer através da tecnologia.",
      faqH: "Perguntas frequentes",
      contactH: "Vamos conversar sobre o seu negócio.",
      contactLead: "Conte o que você faz e o que está travando.",
      wppLink: "WhatsApp (49) 98891-3704",
      igLink: "Instagram @waxlo.tech",
      form: {
        h: "Mini-diagnóstico",
        name: "Seu nome (opcional)",
        seg: "Segmento do negócio (ex.: clínica, restaurante, loja)",
        need: "Do que você precisa?",
        needs: ["Site novo", "Reformar meu site", "Aparecer no Google", "Marketing e conteúdo", "Ainda não sei"],
        site: "Já tem site?",
        yes: "Sim",
        no: "Não",
        msg: "Mensagem (opcional)",
        consent: (href) => `Li e concordo com a <a href="${href}" target="_blank">Política de Privacidade</a> e autorizo o uso destes dados para a WAXLO responder o meu contato.`,
        submit: "Enviar pelo WhatsApp",
      },
    },
    case: {
      crumbsAria: "Trilha",
      home: "Início",
      work: "Trabalhos",
      niche: "Nicho:",
      place: "Local:",
      title: (n) => `${n} | Trabalhos WAXLO`,
      defaultDesc: (n) => `${n}: site criado pela WAXLO.`,
      shotAlt: (i, n) => `Tela ${i} do site ${n}`,
      ldName: (n) => `Site ${n}`,
    },
    org: {
      description: "Criação de sites profissionais, presença no Google e marketing para negócios de Lages (SC) e de todo o Brasil, com clientes também na Irlanda.",
      catalog: "Serviços WAXLO",
      offers: ["Criação de sites", "Presença no Google (SEO local)", "Marketing e conteúdo"],
    },
    privacy: {
      title: "Política de Privacidade | WAXLO",
      description: "Como a WAXLO, de Lages/SC, trata os dados enviados pelo mini-diagnóstico do site, conforme a LGPD.",
      controladora: ({ razao, cnpj }) => ["WAXLO, Lages/SC", razao && `razão social ${razao}`, cnpj && `CNPJ ${cnpj}`].filter(Boolean).join(", "),
      body: ({ controladora, email }) => `<article class="page"><div class="wrap prose">
  <h1>Política de Privacidade</h1>
  <p style="margin-top:20px">Atualizada em 7 de outubro de 2026.</p>
  <h2>Quem cuida dos seus dados</h2>
  <p>A controladora dos dados é ${controladora}. Contato: WhatsApp (49) 98891-3704${email ? ` ou ${email}` : ""}.</p>
  <h2>Quais dados coletamos</h2>
  <p>Pelo mini-diagnóstico do site: nome (opcional), segmento do negócio, o que você precisa, se já tem site e a mensagem que você escrever. Esses dados não ficam guardados no site: o formulário só monta uma mensagem e abre o WhatsApp no seu aparelho. Nada é enviado até você tocar em enviar dentro do WhatsApp.</p>
  <h2>Para que usamos</h2>
  <p>Para responder o seu contato e preparar a conversa de diagnóstico. Não usamos esses dados para outra finalidade sem avisar você.</p>
  <h2>Base legal</h2>
  <p>Consentimento (art. 7º, I, da LGPD), que você dá ao marcar a caixa do formulário, e procedimentos preliminares relacionados a um contrato do qual você pode ser parte, a seu pedido (art. 7º, V). As partes definem os próximos passos na conversa.</p>
  <h2>Com quem compartilhamos</h2>
  <ul>
    <li>WhatsApp (Meta Platforms), por onde a mensagem é enviada e respondida.</li>
    <li>Vercel Inc., que hospeda este site e pode registrar dados técnicos de acesso, como endereço IP, para segurança e funcionamento.</li>
  </ul>
  <p>Não vendemos nem cedemos seus dados a terceiros.</p>
  <h2>Por quanto tempo guardamos</h2>
  <p>As conversas ficam no WhatsApp enquanto forem necessárias para o atendimento e para um eventual contrato. Se não houver contrato, você pode pedir a exclusão a qualquer momento.</p>
  <h2>Seus direitos</h2>
  <p>Pelo art. 18 da LGPD, você pode pedir: confirmação de que tratamos seus dados, acesso, correção, anonimização, bloqueio ou eliminação de dados desnecessários, portabilidade, informação sobre compartilhamento, eliminação dos dados tratados com consentimento e revogação do consentimento. Basta escrever para o nosso WhatsApp. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
  <h2>Cookies</h2>
  <p>Este site não usa cookies próprios nem ferramentas de analytics. O armazenamento local do navegador (localStorage) guarda apenas a data em que você viu a animação de entrada, para não repeti-la por 30 dias; nenhum dado pessoal é gravado. Os sites de clientes abertos pelo visualizador ao vivo seguem as políticas de cada um.</p>
</div></article>`,
    },
  },

  /* ============================== ENGLISH ============================== */
  en: {
    meta: {
      title: "WAXLO | Professional website design from Lages, Brazil",
      description: "WAXLO builds professional websites for businesses in Brazil and abroad: custom design, a presence on Google and direct contact through WhatsApp. Clients in Brazil and Ireland.",
      ogAlt: "WAXLO, professional website design from Lages, Brazil",
    },
    ui: {
      skip: "Skip to content",
      navAria: "Main",
      mnavAria: "Menu",
      logoAria: "WAXLO, home page",
      menuOpen: "Open menu",
      cta: "Book a consultation",
      wppAria: "Talk to WAXLO on WhatsApp",
      langLabel: "Language",
      langCurrent: "Current language",
      phone: "+55 49 98891-3704",
    },
    nav: ["Work", "Services", "Process", "Team", "Contact"],
    countries: { BR: "Brazil", IE: "Ireland" },
    footer: {
      brand: "Technology company from Lages, Brazil. Professional websites, presence on Google and marketing.",
      services: "Services",
      serviceLinks: ["Websites and landing pages", "Presence on Google", "Marketing and content"],
      company: "Company",
      contact: "Contact",
      city: "Lages, SC, Brazil",
      privacy: "Privacy Policy",
      cnpj: "CNPJ",
    },
    home: {
      h1: "Professional websites for businesses that want to be found and chosen.",
      sub: "WAXLO is a technology company from Lages, in southern Brazil. We build your business website, put you on Google and organize how customers reach you on WhatsApp. We work with clients in Brazil and Ireland.",
      seeWork: "See our work",
      pauseAnim: "Pause animation",
      proof: "Live in Lages (SC) and Angatuba (SP), Brazil, and in Dublin, Ireland.",
      problemH: "When customers search and can't find you, they go with whoever shows up.",
      problemList: ["Your website doesn't exist or doesn't explain what you do.", "Your business doesn't show up when customers search on Google.", "Customers want to talk to you and don't know where to start."],
      problemBtn: "Let's talk about it",
      problemNote: "First conversation is free, with no commitment",
      diffH: "Why choose WAXLO?",
      diffList: ["One team for everything: website, Google and customer contact.", "Every project starts from your business, not from a ready-made template.", "Timeline and price agreed in the meeting and set in a contract before we start."],
      workH: "What we've delivered.",
      filterAria: "Filter by industry",
      all: "All",
      workAfter: "Want to see how your business website could look?",
      workAfterLink: "Talk to our team",
      viewer: { title: "Live website", sizeAria: "Screen size", desktop: "Desktop", mobile: "Mobile", close: "Close preview", note: "If the website doesn't appear here, it blocks embedded viewing.", open: "Open website" },
      card: {
        alt: (n) => `Home page of the ${n} website`,
        play: "Play video",
        view: "View project",
        live: "View live",
        open: "Open website",
        newTab: (n) => ` ${n} (new tab)`,
        logo: (n) => `${n} logo`,
      },
      svcH: "What we do for your business.",
      svc: [
        ["Professional website", "Websites and landing pages built for your business, with visual identity, WhatsApp integration and Google optimization."],
        ["Presence on Google", "Google Maps profile, Search Console and local SEO, so people in your city can find you."],
        ["Marketing and content", "Posts, campaigns and content to keep your business visible after the website goes live."],
      ],
      packH: "Everything in a single project.",
      packP: "One team, one process, one result.",
      packList: ["Premium website", "Visual identity", "Presence on Google", "Posts and marketing", "Complete setup"],
      packBtn: "I want the complete package",
      soonAria: "Coming soon",
      soonText: "Management systems for clinics, medical practices and gyms are in development.",
      soonLink: "Notify me",
      soonWa: "I'd like to be notified when WAXLO's management systems launch.",
      procH: "How we work.",
      procLead: "Before any delivery, there's a conversation. After it, there's a contract. Only then is there code.",
      steps: [
        ["Diagnosis", "An unhurried conversation. You tell us about your business, your customers, what works and what's holding you back. We listen."],
        ["Proposal and contract", "Everything documented: what will be done, how long it will take and how much it costs. No surprises later."],
        ["We build it together", "Alignment meetings throughout the project. You see, approve and suggest at every stage."],
        ["Delivery and partnership", "Your project goes live, and we stay by your side. Support, improvements and a relationship that doesn't end at delivery."],
      ],
      teamH: "Who's behind WAXLO",
      teamLead: "A company built to help businesses grow through technology.",
      faqH: "Frequently asked questions",
      contactH: "Let's talk about your business.",
      contactLead: "Tell us what you do and what's holding you back.",
      wppLink: "WhatsApp +55 49 98891-3704",
      igLink: "Instagram @waxlo.tech",
      form: {
        h: "Quick diagnosis",
        name: "Your name (optional)",
        seg: "Type of business (e.g. clinic, restaurant, shop)",
        need: "What do you need?",
        needs: ["New website", "Redesign my website", "Show up on Google", "Marketing and content", "Not sure yet"],
        site: "Do you already have a website?",
        yes: "Yes",
        no: "No",
        msg: "Message (optional)",
        consent: (href) => `I have read and agree to the <a href="${href}" target="_blank">Privacy Policy</a> and allow WAXLO to use this information to reply to my message.`,
        submit: "Send via WhatsApp",
      },
    },
    case: {
      crumbsAria: "Breadcrumb",
      home: "Home",
      work: "Work",
      niche: "Industry:",
      place: "Location:",
      title: (n) => `${n} | WAXLO Work`,
      defaultDesc: (n) => `${n}: website built by WAXLO.`,
      shotAlt: (i, n) => `Screen ${i} of the ${n} website`,
      ldName: (n) => `${n} website`,
    },
    org: {
      description: "Professional website design, presence on Google and marketing for businesses in Lages (SC) and across Brazil, with clients in Ireland as well.",
      catalog: "WAXLO services",
      offers: ["Website design", "Presence on Google (local SEO)", "Marketing and content"],
    },
    privacy: {
      title: "Privacy Policy | WAXLO",
      description: "How WAXLO, from Lages, Brazil, handles the information sent through the website's quick diagnosis form, under Brazil's data protection law (LGPD).",
      controladora: ({ razao, cnpj }) => ["WAXLO, Lages/SC, Brazil", razao && `legal name ${razao}`, cnpj && `CNPJ (Brazilian company ID) ${cnpj}`].filter(Boolean).join(", "),
      body: ({ controladora, email, original }) => `<article class="page"><div class="wrap prose">
  <h1>Privacy Policy</h1>
  <p style="margin-top:20px">Updated on October 7, 2026.</p>
  <p>This is a translation of the <a href="${original}" lang="pt-BR" hreflang="pt-BR">original Portuguese version</a>. If there is any difference between them, the Portuguese version prevails.</p>
  <h2>Who looks after your data</h2>
  <p>The data controller is ${controladora}. Contact: WhatsApp +55 49 98891-3704${email ? ` or ${email}` : ""}.</p>
  <h2>What data we collect</h2>
  <p>Through the website's quick diagnosis form: your name (optional), type of business, what you need, whether you already have a website and the message you write. This data is not stored on the website: the form only puts together a message and opens WhatsApp on your device. Nothing is sent until you tap send inside WhatsApp.</p>
  <h2>What we use it for</h2>
  <p>To reply to your message and prepare the diagnosis conversation. We do not use this data for any other purpose without telling you.</p>
  <h2>Legal basis</h2>
  <p>Consent (article 7, I, of the LGPD, Brazil's General Data Protection Law, Law No. 13,709/2018), which you give by ticking the box on the form, and preliminary steps related to a contract to which you may be a party, at your request (article 7, V). The parties define the next steps during the conversation.</p>
  <h2>Who we share it with</h2>
  <ul>
    <li>WhatsApp (Meta Platforms), through which the message is sent and answered.</li>
    <li>Vercel Inc., which hosts this website and may record technical access data, such as IP address, for security and operation.</li>
  </ul>
  <p>We do not sell or hand over your data to third parties.</p>
  <h2>How long we keep it</h2>
  <p>Conversations stay on WhatsApp for as long as they are needed for the service and for a possible contract. If there is no contract, you can ask for them to be deleted at any time.</p>
  <h2>Your rights</h2>
  <p>Under article 18 of the LGPD, you can request: confirmation that we process your data, access, correction, anonymization, blocking or deletion of unnecessary data, portability, information about sharing, deletion of data processed with consent and withdrawal of consent. Just write to our WhatsApp. You can also file a complaint with Brazil's National Data Protection Authority (ANPD).</p>
  <h2>Cookies</h2>
  <p>This website does not use its own cookies or analytics tools. The browser's local storage (localStorage) only keeps the date on which you saw the intro animation, so it is not repeated for 30 days; no personal data is saved. Client websites opened in the live viewer follow their own policies.</p>
</div></article>`,
    },
  },

  /* ============================== ESPAÑOL ============================== */
  es: {
    meta: {
      title: "WAXLO | Creación de sitios web profesionales en Lages, Brasil",
      description: "WAXLO crea sitios web profesionales para negocios de Brasil y del exterior: diseño a medida, presencia en Google y contacto directo por WhatsApp. Clientes en Brasil e Irlanda.",
      ogAlt: "WAXLO, creación de sitios web profesionales en Lages, Brasil",
    },
    ui: {
      skip: "Saltar al contenido",
      navAria: "Principal",
      mnavAria: "Menú",
      logoAria: "WAXLO, página de inicio",
      menuOpen: "Abrir menú",
      cta: "Pedir diagnóstico",
      wppAria: "Hablar con WAXLO por WhatsApp",
      langLabel: "Idioma",
      langCurrent: "Idioma actual",
      phone: "+55 49 98891-3704",
    },
    nav: ["Trabajos", "Servicios", "Proceso", "Equipo", "Contacto"],
    countries: { BR: "Brasil", IE: "Irlanda" },
    footer: {
      brand: "Empresa de tecnología de Lages, Brasil. Sitios web profesionales, presencia en Google y marketing.",
      services: "Servicios",
      serviceLinks: ["Sitios web y landing pages", "Presencia en Google", "Marketing y contenido"],
      company: "Empresa",
      contact: "Contacto",
      city: "Lages, SC, Brasil",
      privacy: "Política de Privacidad",
      cnpj: "CNPJ",
    },
    home: {
      h1: "Sitios web profesionales para negocios que quieren ser encontrados y elegidos.",
      sub: "WAXLO es una empresa de tecnología de Lages, en el sur de Brasil. Creamos el sitio web de tu negocio, te ponemos en Google y organizamos el contacto con tus clientes por WhatsApp. Trabajamos con clientes en Brasil e Irlanda.",
      seeWork: "Ver trabajos",
      pauseAnim: "Pausar animación",
      proof: "En línea en Lages (SC) y Angatuba (SP), Brasil, y en Dublín, Irlanda.",
      problemH: "Cuando el cliente busca y no te encuentra, cierra con quien aparece.",
      problemList: ["Tu sitio web no existe o no explica lo que haces.", "Tu negocio no aparece cuando el cliente busca en Google.", "El cliente quiere hablar contigo y no sabe por dónde empezar."],
      problemBtn: "Conversemos sobre esto",
      problemNote: "Primera conversación gratuita y sin compromiso",
      diffH: "¿Por qué elegir WAXLO?",
      diffList: ["Un solo equipo para todo: sitio web, Google y contacto con el cliente.", "Cada proyecto parte de tu negocio, no de una plantilla prediseñada.", "Plazo y precio acordados en la reunión y registrados en contrato antes de empezar."],
      workH: "Lo que ya entregamos.",
      filterAria: "Filtrar por rubro",
      all: "Todos",
      workAfter: "¿Quieres ver cómo quedaría el sitio web de tu negocio?",
      workAfterLink: "Habla con nuestro equipo",
      viewer: { title: "Sitio en vivo", sizeAria: "Tamaño de pantalla", desktop: "Computadora", mobile: "Celular", close: "Cerrar vista", note: "Si el sitio no aparece aquí, es porque bloquea la visualización integrada.", open: "Abrir sitio" },
      card: {
        alt: (n) => `Página de inicio del sitio de ${n}`,
        play: "Reproducir video",
        view: "Ver el proyecto",
        live: "Ver en vivo",
        open: "Abrir sitio",
        newTab: (n) => ` ${n} (nueva pestaña)`,
        logo: (n) => `Logo de ${n}`,
      },
      svcH: "Lo que hacemos por tu negocio.",
      svc: [
        ["Sitio web profesional", "Sitios web y landing pages hechos para tu negocio, con identidad visual, WhatsApp integrado y optimización para Google."],
        ["Presencia en Google", "Perfil en Google Maps, Search Console y SEO local, para que te encuentren en tu ciudad."],
        ["Marketing y contenido", "Publicaciones, campañas y contenido para mantener tu negocio visible después de que el sitio sale al aire."],
      ],
      packH: "Todo en un solo proyecto.",
      packP: "Un equipo, un proceso, un resultado.",
      packList: ["Sitio web premium", "Identidad visual", "Presencia en Google", "Publicaciones y marketing", "Configuración completa"],
      packBtn: "Quiero el paquete completo",
      soonAria: "Próximamente",
      soonText: "Estamos desarrollando sistemas de gestión para clínicas, consultorios y gimnasios.",
      soonLink: "Quiero que me avisen",
      soonWa: "Quiero que me avisen cuando estén disponibles los sistemas de gestión de WAXLO.",
      procH: "Cómo trabajamos.",
      procLead: "Antes de cualquier entrega, hay una conversación. Después, hay un contrato. Solo entonces hay código.",
      steps: [
        ["Diagnóstico", "Una conversación sin prisa. Nos cuentas sobre tu negocio, tus clientes, lo que funciona y lo que te frena. Nosotros escuchamos."],
        ["Propuesta y contrato", "Todo documentado: qué se hará, en cuánto tiempo y por cuánto. Sin sorpresas después."],
        ["Desarrollamos juntos", "Reuniones de alineación durante todo el proyecto. Ves, apruebas y sugieres en cada etapa."],
        ["Entrega y acompañamiento", "Tu proyecto en línea, y seguimos a tu lado. Soporte, mejoras y una relación que no termina con la entrega."],
      ],
      teamH: "Quiénes están detrás de WAXLO",
      teamLead: "Una empresa creada para ayudar a los negocios a crecer a través de la tecnología.",
      faqH: "Preguntas frecuentes",
      contactH: "Hablemos de tu negocio.",
      contactLead: "Cuéntanos qué haces y qué te está frenando.",
      wppLink: "WhatsApp +55 49 98891-3704",
      igLink: "Instagram @waxlo.tech",
      form: {
        h: "Mini diagnóstico",
        name: "Tu nombre (opcional)",
        seg: "Rubro del negocio (ej.: clínica, restaurante, tienda)",
        need: "¿Qué necesitas?",
        needs: ["Sitio web nuevo", "Renovar mi sitio web", "Aparecer en Google", "Marketing y contenido", "Todavía no lo sé"],
        site: "¿Ya tienes sitio web?",
        yes: "Sí",
        no: "No",
        msg: "Mensaje (opcional)",
        consent: (href) => `Leí y acepto la <a href="${href}" target="_blank">Política de Privacidad</a> y autorizo el uso de estos datos para que WAXLO responda mi mensaje.`,
        submit: "Enviar por WhatsApp",
      },
    },
    case: {
      crumbsAria: "Ruta de navegación",
      home: "Inicio",
      work: "Trabajos",
      niche: "Rubro:",
      place: "Ubicación:",
      title: (n) => `${n} | Trabajos WAXLO`,
      defaultDesc: (n) => `${n}: sitio web creado por WAXLO.`,
      shotAlt: (i, n) => `Pantalla ${i} del sitio de ${n}`,
      ldName: (n) => `Sitio web de ${n}`,
    },
    org: {
      description: "Creación de sitios web profesionales, presencia en Google y marketing para negocios de Lages (SC) y de todo Brasil, con clientes también en Irlanda.",
      catalog: "Servicios WAXLO",
      offers: ["Creación de sitios web", "Presencia en Google (SEO local)", "Marketing y contenido"],
    },
    privacy: {
      title: "Política de Privacidad | WAXLO",
      description: "Cómo WAXLO, de Lages, Brasil, trata los datos enviados por el mini diagnóstico del sitio, conforme a la ley brasileña de protección de datos (LGPD).",
      controladora: ({ razao, cnpj }) => ["WAXLO, Lages/SC, Brasil", razao && `razón social ${razao}`, cnpj && `CNPJ (registro de empresa en Brasil) ${cnpj}`].filter(Boolean).join(", "),
      body: ({ controladora, email, original }) => `<article class="page"><div class="wrap prose">
  <h1>Política de Privacidad</h1>
  <p style="margin-top:20px">Actualizada el 7 de octubre de 2026.</p>
  <p>Esta es una traducción de la <a href="${original}" lang="pt-BR" hreflang="pt-BR">versión original en portugués</a>. Si hay alguna diferencia entre ambas, prevalece la versión en portugués.</p>
  <h2>Quién cuida tus datos</h2>
  <p>La responsable del tratamiento de los datos es ${controladora}. Contacto: WhatsApp +55 49 98891-3704${email ? ` o ${email}` : ""}.</p>
  <h2>Qué datos recopilamos</h2>
  <p>A través del mini diagnóstico del sitio: nombre (opcional), rubro del negocio, lo que necesitas, si ya tienes sitio web y el mensaje que escribas. Estos datos no quedan guardados en el sitio: el formulario solo arma un mensaje y abre WhatsApp en tu dispositivo. No se envía nada hasta que tocas enviar dentro de WhatsApp.</p>
  <h2>Para qué los usamos</h2>
  <p>Para responder tu mensaje y preparar la conversación de diagnóstico. No usamos estos datos para otra finalidad sin avisarte.</p>
  <h2>Base legal</h2>
  <p>Consentimiento (art. 7, I, de la LGPD, Ley General de Protección de Datos de Brasil, Ley n.º 13.709/2018), que das al marcar la casilla del formulario, y procedimientos preliminares relacionados con un contrato del que puedes ser parte, a tu pedido (art. 7, V). Las partes definen los próximos pasos en la conversación.</p>
  <h2>Con quién los compartimos</h2>
  <ul>
    <li>WhatsApp (Meta Platforms), por donde se envía y se responde el mensaje.</li>
    <li>Vercel Inc., que aloja este sitio y puede registrar datos técnicos de acceso, como la dirección IP, por seguridad y funcionamiento.</li>
  </ul>
  <p>No vendemos ni cedemos tus datos a terceros.</p>
  <h2>Por cuánto tiempo los guardamos</h2>
  <p>Las conversaciones quedan en WhatsApp mientras sean necesarias para la atención y para un eventual contrato. Si no hay contrato, puedes pedir su eliminación en cualquier momento.</p>
  <h2>Tus derechos</h2>
  <p>Según el art. 18 de la LGPD, puedes pedir: confirmación de que tratamos tus datos, acceso, corrección, anonimización, bloqueo o eliminación de datos innecesarios, portabilidad, información sobre con quién se comparten, eliminación de los datos tratados con consentimiento y revocación del consentimiento. Solo tienes que escribir a nuestro WhatsApp. También puedes presentar una reclamación ante la Autoridad Nacional de Protección de Datos de Brasil (ANPD).</p>
  <h2>Cookies</h2>
  <p>Este sitio no usa cookies propias ni herramientas de analítica. El almacenamiento local del navegador (localStorage) solo guarda la fecha en que viste la animación de entrada, para no repetirla durante 30 días; no se graba ningún dato personal. Los sitios de clientes abiertos en el visor en vivo siguen sus propias políticas.</p>
</div></article>`,
    },
  },
};

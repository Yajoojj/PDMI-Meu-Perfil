import type { User } from "../types/User";

export const userProfile: User = {
  name: "Yago Kurashiki",
  username: "Yajoojj",
  bio: "Sou um desenvolvedor apaixonado por criar soluções limpas e escaláveis. Meu foco atual é dominar a integração entre interfaces modernas e backends robustos.",
  followers: 120,
  following: 80,
  repositories: 15,


  avatar: require('../assets/images/ykimg.png'),

  socials: [
    {
      id: 1,
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/yago-kurashiki-rios-bb772323b/",
      badgeImageUrl:
        "https://img.shields.io/badge/LinkedIn-000000.png?style=for-the-badge&logo=linkedin&logoColor=FF0000",
    },
    {
      id: 2,
      label: "Gmail",
      url: "mailto:yago.rios@fatec.sp.gov.br",
      badgeImageUrl:
        "https://img.shields.io/badge/Gmail-000000.png?style=for-the-badge&logo=gmail&logoColor=FF0000",
    },
    {
      id: 3,
      label: "GitHub",
      url: "https://github.com/Yajoojj",
      badgeImageUrl:
        "https://img.shields.io/badge/GitHub-000000.png?style=for-the-badge&logo=github&logoColor=FF0000",
    },
  ],

  techArsenal: {
    backendAndCore: ["Java", "Spring", "Python", "Node.js"],
    frontendAndUi: ["React", "TypeScript", "HTML5", "CSS3"],
    toolsAndCloud: ["Git", "MySQL", "AWS", "Figma"],
  },

  pinnedRepos: [
    {
      id: 1,
      name: "Axios Cassava IA",
      description:
        "Modelo de IA para classificação e detecção de doenças em folhas de mandioca.",
      language: "Python",
    },
    {
      id: 2,
      name: "Eco-Commit",
      description:
        "CLI que monitora consumo de energia e calcula pegada de carbono.",
      language: "Python",
    },
    {
      id: 3,
      name: "Central Multiplataforma",
      description: "Projetos JS diversos (jogos, calculadora e utilitários).",
      language: "JavaScript",
    },
  ],

  projects: [
    {
      id: 1,
      name: "Axios Cassava IA",
      url: "https://github.com/Yajoojj/Axios_Cassava_IA",
      stack: "Python • TensorFlow",
      description:
        "Modelo de IA para classificação e detecção de doenças em folhas de mandioca (Cassava).",
    },
    {
      id: 2,
      name: "Eco-Commit",
      url: "https://github.com/Yajoojj/Eco-Commit/tree/master",
      stack: "Python • CLI",
      description:
        "Ferramenta que monitora consumo de energia e estima impacto (Green IT).",
    },
    {
      id: 3,
      name: "Central Multiplataforma",
      url: "https://yajoojj.github.io/Central-Multiplataforma/",
      stack: "JavaScript • Frontend",
      description: "Coleção de mini apps (jogo da memória, calculadora e etc).",
    },
  ],

  currentStudies: [
    "I.A para APIs e aprendizagem profunda",
    "Java + Spring Boot para APIs REST",
    "React para SPAs e componentes reutilizáveis",
    "Modelagem de banco de dados com MySQL",
    "Boas práticas de arquitetura e integração frontend/backend",
  ],
};

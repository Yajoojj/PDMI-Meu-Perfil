import type { ImageSourcePropType } from "react-native";

export interface Repo {
  id: number;
  name: string;
  description: string;
  language: string;
}

export interface SocialLink {
  id: number;
  label: string;
  url: string;
  badgeImageUrl: string; // use PNG (Image do RN não renderiza SVG)
}

export interface Project {
  id: number;
  name: string;
  url: string;
  stack: string;
  description: string;
}

export interface User {
  name: string;
  username: string;
  bio: string;
  followers: number;
  following: number;
  repositories: number;

  // Foto do perfil (use require('../assets/images/sua-foto.png') ou null)
  avatar: ImageSourcePropType | null;

  pinnedRepos: Repo[];
  socials: SocialLink[];

  techArsenal: {
    backendAndCore: string[];
    frontendAndUi: string[];
    toolsAndCloud: string[];
  };

  currentStudies: string[];
  projects: Project[];
}

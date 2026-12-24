import { Code2, Database, Layers, Workflow, FlaskConical, Wrench, Network, type LucideIcon } from "lucide-react";

export const profile = {
  name: "Ikram Daoudi",
  role: "Software Engineering Student | Full-Stack Developer",
  email: "daoudiekrame@gmail.com",
  github: "https://github.com/Ik2338",
  linkedin: "https://www.linkedin.com/in/ikram-daoudi-515545279/",
  cv: "/CV_DAOUDI_Ikram.pdf",
};

export const skills: { title: string; icon: LucideIcon; items: string[] }[] = [
  { title: "Langages", icon: Code2, items: ["C", "C++", "Java", "JavaScript", "TypeScript", "PHP", "Python", "SQL", "HTML", "CSS", "Shell"] },
  { title: "Frameworks et bibliothèques", icon: Layers, items: ["Spring Boot", "Spring Security", "Hibernate", "JEE", "Node.js", "NestJS", "React", "Next.js", "React Native", ".NET"] },
  { title: "Bases de données", icon: Database, items: ["MySQL", "PostgreSQL", "MongoDB", "Redis"] },
  { title: "Conception et architecture", icon: Network, items: ["UML", "Merise", "Design Patterns", "Architecture MVC", "Microservices", "API REST"] },
  { title: "Tests et qualité logicielle", icon: FlaskConical, items: ["JUnit 5", "Mockito", "JaCoCo", "Postman", "Swagger"] },
  { title: "DevOps et outils", icon: Wrench, items: ["Git", "GitHub", "Maven", "Docker", "Docker Compose", "GitHub Actions", "Linux"] },
  { title: "Méthodologies", icon: Workflow, items: ["Scrum", "Kanban", "RUP"] },
];

export const projects: { name: string; desc: string; features: string[]; tech: string[]; github?: string }[] = [
  {
    name: "CampusMe",
    desc: "Application mobile pour la vie sur le campus, avec un parcours étudiant et un parcours professeur.",
    features: ["Emploi du temps, notes, présences et annonces", "Scan de QR code avec la caméra", "Carte interactive et géolocalisation", "Authentification sécurisée et API REST"],
    tech: ["React Native", "Expo", "TypeScript", "Redux Toolkit", "Axios"],
  },
  {
    name: "Site e-commerce",
    desc: "Application web MVC de vente en ligne, projet fil rouge du module Assurance Qualité Logicielle.",
    features: ["Catalogue, panier et commandes", "Profils visiteur, client et administrateur", "Règles métier : stock, commande définitive", "20 tests réussis sur 20, couverture mesurée"],
    tech: ["Java", "Spring Boot", "Spring Security", "JPA / Hibernate", "JUnit 5", "Mockito", "JaCoCo"],
  },
  {
    name: "Gestion de magasin",
    desc: "Application web de gestion et de vente de produits électroniques et connectés.",
    features: ["Catalogue organisé en catégories", "Suivi du stock", "Authentification par rôles : administrateur, manager, utilisateur", "Intégration d’un LLM (Gemini)"],
    tech: ["ASP.NET Core MVC", ".NET", "SQL Server", "Entity Framework Core"],
  },
  {
    name: "Gestion de matchs de football",
    desc: "Application web avec trois espaces pour suivre et organiser les matchs.",
    features: ["Client : matchs, résultats et actualité du football", "Administrateur : joueurs, équipes, stades, arbitres", "Administrateur de tournoi : équipes, stades, arbitres, horaires et matchs"],
    tech: ["Web", "POO"],
  },
];

export const education = [
  { period: "2024 – aujourd’hui", title: "Cycle d’ingénieur en génie logiciel et intégration des systèmes informatiques", place: "Faculté des Sciences et Techniques, Université Hassan II, Mohammedia" },
  { period: "2022 – 2024", title: "DEUST en Mathématiques, Informatique et Physique", place: "Mention Bien · Faculté des Sciences et Techniques, Université Hassan II" },
];

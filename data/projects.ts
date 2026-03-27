export type Project = {
  icon: string
  titleKey: string
  descriptionKey: string
  stack: string[]
  link: string | null
}

export const projects: Project[] = [
  {
    icon: "🐘",
    titleKey: "projects.symfonyDocker.title",
    descriptionKey: "projects.symfonyDocker.description",
    stack: [
      "Symfony 8",
      "FrankenPHP",
      "Docker",
      "PostgreSQL",
      "GitHub Actions",
    ],
    link: "https://github.com/melany-mai/symfony-docker-template",
  },
  {
    icon: "🏥",
    titleKey: "projects.saas.title",
    descriptionKey: "projects.saas.description",
    stack: ["Symfony 6", "API Platform", "Angular", "PostgreSQL"],
    link: null,
  },
  {
    icon: "🏠",
    titleKey: "projects.crm.title",
    descriptionKey: "projects.crm.description",
    stack: ["Vue 3", "Nuxt", "Vuex", "Vuetify"],
    link: null,
  },
  {
    icon: "🎓",
    titleKey: "projects.training.title",
    descriptionKey: "projects.training.description",
    stack: ["Symfony", "Stimulus", "Twig"],
    link: null,
  },
  {
    icon: "🌏",
    titleKey: "projects.nepal.title",
    descriptionKey: "projects.nepal.description",
    stack: ["Symfony", "Twig", "React", "i18n"],
    link: null,
  },
]

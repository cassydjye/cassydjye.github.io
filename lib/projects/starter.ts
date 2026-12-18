export type PortfolioProject = {
  slug: string;
  title: string;
  description: string;
  technologies: string[];
  demoUrl?: `https://${string}`;
};

// Ordre d’affichage du filtre « Sélection ». Image dans public/images/<slug>.webp.
export const selection: PortfolioProject[] = [
  {
    slug: 'astreintes',
    title: 'Gestion des astreintes',
    description: 'J’ai développé une application pour organiser les astreintes des agents de la mairie de Saint-André.',
    technologies: ['Application métier'],
  },
  {
    slug: 'cahier-de-transmission',
    title: 'Cahier de transmission',
    description: 'J’ai remplacé le cahier papier de la DSI par une application web et mobile. Quand le service donne ou prête un ordinateur, un vidéoprojecteur ou un enrouleur de câble, les agents y enregistrent le matériel et peuvent suivre les retours.',
    technologies: ['Flutter', 'Node.js', 'PostgreSQL', 'Docker'],
  },
  {
    slug: 'planning-stagiaires',
    title: 'Planning des stagiaires',
    description: 'J’ai créé un planning web qui récupère les dates de stage depuis une base de données gérée avec un outil no-code. Grâce au diagramme de Gantt, la DSI visualise les périodes de présence des stagiaires et repère les chevauchements.',
    technologies: ['Web', 'Diagramme de Gantt'],
  },
  {
    slug: 'bons-de-commande',
    title: 'Bons de commande',
    description: 'J’ai développé un site web pour que les agents de la mairie puissent suivre l’avancement de leurs bons de commande.',
    technologies: ['Web'],
  },
  {
    slug: 'elections-app',
    title: 'Bureau de vote',
    description: 'J’ai mis à jour l’application Android qui permet aux électeurs de Saint-André de retrouver leur bureau de vote à partir de leur nom ou de leur date de naissance.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Android'],
  },
  {
    slug: 'dashboard',
    title: 'Dashboard',
    description: 'À Epitech, j’ai travaillé sur une application qui réunit la météo, l’activité GitHub et les actualités Steam. Chaque utilisateur peut créer plusieurs tableaux de bord, choisir parmi huit widgets et les déplacer ou les redimensionner. L’application mémorise chaque mise en page.',
    technologies: ['React', 'TypeScript', 'FastAPI', 'PostgreSQL', 'Docker Compose'],
  },
];

// Projets supplémentaires du filtre « Tous ».
const archive: PortfolioProject[] = [
  {
    slug: 'agents-directory',
    title: 'Annuaire des agents',
    description: 'Un annuaire interne pour rechercher un agent et filtrer les résultats par service. Les droits d’administration dépendent du rôle de chaque utilisateur.',
    technologies: ['Python', 'Flask', 'MySQL', 'JavaScript'],
  },
  {
    slug: 'saint-andre-city-portal',
    title: 'Portail de Saint-André',
    description: 'Un portail conçu en équipe pour réunir les actualités de la ville et les liens vers les applications municipales, sur ordinateur et sur mobile.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    slug: 'article-builder',
    title: 'Éditeur d’articles WordPress',
    description: 'J’ai créé un formulaire pour que les contributeurs puissent rédiger leurs articles. Dès l’envoi, l’article arrive directement dans les brouillons WordPress de la personne chargée de le relire, de le valider puis de le publier.',
    technologies: ['PHP', 'WordPress', 'JavaScript'],
  },
];

export const projects = [...selection, ...archive];

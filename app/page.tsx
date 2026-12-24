import { Journey } from '@/components/Journey';
import { NextStop } from '@/components/Transitions';
import { Hero } from '@/components/Hero';
import { Projects } from '@/components/Projects';
import { ArrowDown, ArrowUpRight, GithubIcon, Spark } from '@/components/Icons';
import './portfolio.css';
import './journey.css';

const cv = '/CV_Seedjye_Malbrouck_2027.pdf';
const github = 'https://github.com/cassydjye';
const linkedin = 'https://www.linkedin.com/in/seedjye-malbrouck-99401934a/';

const experiences = [
  {
    title: 'Lycée Sarda Garriga',
    role: 'Baccalauréat général',
    cadence: '2024',
    description: 'J’ai choisi les spécialités « Mathématiques » et « Numérique et sciences informatiques » (NSI).',
  },
  {
    title: 'Epitech La Réunion',
    role: 'Programme Grande École · Informatique',
    cadence: 'Depuis septembre 2024',
    description: 'J’ai intégré Epitech, une école d’informatique qui privilégie l’apprentissage par projets, l’autonomie et le travail en équipe.',
  },
  {
    title: 'Ambassadrice Epitech',
    role: 'Programme TekTek · La Réunion',
    cadence: 'Depuis oct. 2024',
    description: 'Je représente mon école lors des forums et des journées portes ouvertes. J’explique la pédagogie par projets aux futurs étudiants et à leurs familles.',
  },
  {
    title: 'Mairie de Saint-André',
    role: 'Stage en développement informatique à la Direction des systèmes d’information (DSI)',
    cadence: 'Juil. – déc. 2025',
    description: 'J’ai repensé le portail interne de la mairie et développé une application mobile pour les agents et les administrateurs. J’ai aussi créé un annuaire qui tient compte de la hiérarchie des services et des droits d’accès.',
  },
  {
    title: 'Fondatrice et présidente d’E-girls',
    role: 'Association · La Réunion',
    cadence: 'Depuis juillet 2026',
    description: 'J’ai fondé E-girls pour encourager les jeunes filles à découvrir des métiers où les femmes sont encore sous-représentées. Pour cela, nous organisons des ateliers, des conférences et des événements.',
  },
  {
    title: 'Mairie de Saint-André',
    role: 'Stage en développement web et mobile à la DSI',
    cadence: 'Sept. 2026 – févr. 2027 · 2 jours par semaine',
    description: 'Je recueille les besoins des agents et je transforme leurs demandes en fonctionnalités. Je développe des outils pour gérer les astreintes, enregistrer les dons et les prêts de matériel, visualiser les périodes de stage et suivre les bons de commande. J’ai aussi mis à jour l’application qui aide les électeurs à trouver leur bureau de vote.',
  },
];

export default function Home() {
  return (
    <Journey>
      <Hero />
      <Projects />

      <section id="experience" className="experience" tabIndex={-1} aria-labelledby="experience-title">
        <div className="shell section-inner">
          <h1 className="section-title" id="experience-title" data-reveal>Mon <em>parcours</em></h1>
          <div className="timeline">
            {experiences.map(item => (
              <article key={item.cadence} data-reveal>
                <div>
                  <h2>{item.title}</h2>
                  <p>{item.role}</p>
                  <span className="kicker">{item.cadence}</span>
                </div>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
        <NextStop to="about" />
      </section>

      <section id="about" className="about" tabIndex={-1} aria-labelledby="about-title">
        <div className="shell section-inner">
          <div className="about-visual">
            <img src="/images/portrait.webp" width="1024" height="1536" alt="Seedjye Malbrouck souriante devant une paroi volcanique" loading="lazy" />
            <Spark size={90} />
          </div>
          <div>
            <h1 className="section-title" id="about-title">À <em>propos</em></h1>
            <p>Étudiante en troisième année à Epitech La Réunion, j’aime imaginer et concevoir des sites web. Pour ce portfolio, je voulais qu’on prenne le téléphérique pour découvrir mes projets et qu’on ouvre un carnet pour faire ma connaissance. J’ai partagé mes idées avec Astra, qui s’est chargé de développer le site.</p>
            <p>Je préside l’association E-girls. Notre objectif est de briser les stéréotypes et de permettre à chaque femme et chaque fille de réaliser ses ambitions, quel que soit le domaine choisi. Nous organisons des soirées, des ateliers et des conférences pour sensibiliser les plus jeunes et encourager les filles à se lancer dans ce domaine. Je participe aussi aux actions d’Elles Bougent.</p>
            <p>En 2026, mon équipe et moi avons remporté la première place au hackathon Justice Tech.</p>
          </div>
        </div>
        <NextStop to="contact" />
      </section>

      <footer id="contact" className="contact" tabIndex={-1} aria-labelledby="contact-title">
        <div className="shell">
          <div className="contact-main" data-reveal>
            <p className="kicker"><Spark />Stage de 4 mois · Avril à juillet 2027</p>
            <h1 className="section-title" id="contact-title">On en <em>parle ?</em></h1>
            <div>
              <a className="cta" href={linkedin} target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={22} /></a>
              <a className="cta" href={cv} download>Télécharger mon CV <ArrowDown size={19} /></a>
            </div>
          </div>

          <div className="credits">
            <span>© 2026 Seedjye Malbrouck</span>
            <a className="profile-link" href={github} target="_blank" rel="noreferrer" aria-label="Mon profil GitHub"><GithubIcon size={18} /></a>
          </div>
        </div>
      </footer>
    </Journey>
  );
}

import { Journal } from '@/components/Journal';
import { ArrowDown, Spark } from '@/components/Icons';
import '../portfolio.css';
import './waiting.css';

export const metadata = { title: 'Projets en construction — Seedjye Malbrouck' };

export default function ProjectsPreview() {
  return (
    <main className="waiting shell">
      <div>
        <p className="kicker"><Spark /> Dans les coulisses</p>
        <h1>En <em>construction</em></h1>
        <p>Je prépare une présentation plus détaillée de mes projets, avec des captures d’écran, les choix techniques et les étapes de leur réalisation. Encore un peu de patience !</p>
        <a className="cta" href="/#projects"><ArrowDown size={18} /> Retour au portfolio</a>
      </div>
      <div className="notebook"><Journal /></div>
    </main>
  );
}

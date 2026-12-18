import type { Metadata } from 'next';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource-variable/dm-sans';
import './globals.css';

const title = 'Seedjye Malbrouck — Développeuse web et mobile';
const description = 'Étudiante en troisième année à Epitech La Réunion, je recherche un stage de 4 mois en développement web ou mobile, d’avril à juillet 2027. Découvrez mes projets et mon CV.';

export const metadata: Metadata = {
  metadataBase: new URL('https://cassydjye.github.io'),
  title,
  description,
  openGraph: {
    title,
    description,
    locale: 'fr_FR',
    images: ['/images/mafate.webp'],
    url: 'https://cassydjye.github.io',
    siteName: 'Seedjye Malbrouck',
    type: 'website',
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

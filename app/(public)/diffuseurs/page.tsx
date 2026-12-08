import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { DemoPlayer } from '@/components/diffuseurs/demo-player';
import { StatusLed } from '@/components/shared/StatusLed';
import { loadDiffuseursStats } from '@/lib/diffuseurs-stats';
import './diffuseurs.css';

const url = 'https://interferencemetalicielle.fr';
const description = 'Découvrez la bande démo et le dossier de présentation d’Interférence Metalicielle, émission Metal hebdomadaire proposée gratuitement aux diffuseurs.';
const og = `${url}/assets/diffuseurs/diffuseurs-og.jpg`;
export const metadata: Metadata = {
  title: 'Espace diffuseurs', description,
  alternates: { canonical: `${url}/diffuseurs/` },
  openGraph: { title: 'Interférence Metalicielle — Espace diffuseurs', description, url: `${url}/diffuseurs/`, type: 'website', locale: 'fr_FR', siteName: 'Interférence Metalicielle', images: [{ url: og, width: 1200, height: 630 }] },
  twitter: { card: 'summary_large_image', title: 'Interférence Metalicielle — Espace diffuseurs', description, images: [og] },
};
export default async function DiffuseursPage() {
  const stats = await loadDiffuseursStats().catch(error => { console.error('Diffuseurs:', error); return null; });
  const values = [['Émissions', stats?.emissions], ['Heures de programme', stats?.heures], ['Groupes et artistes', stats?.artistes], ['Pays représentés', stats?.pays], ['Titres uniques', stats?.titres], ['Albums', stats?.albums]] as const;
  return <section className="diffPage">
    <header className="diffIntro">
      <p className="im-kicker diffKicker"><StatusLed color="red" /> Espace diffuseurs</p>
      <h1>Rejoignez l’Interférence</h1>
      <p>Une nouvelle fréquence. Une mémoire partagée. La vôtre.</p>
    </header>
    <DemoPlayer values={values} />
    <section className="im-panel diffPanel diffPresentation"><div><h2>Interférence Metalicielle</h2><p>Une émission radiophonique indépendante consacrée au Metal et à sa culture, associant narration, découverte musicale et transmission culturelle. Diffusée depuis le 9 juin 2025 sur Radio Pons 97 FM.</p></div><Image src="/assets/diffuseurs/diffuseurs-hero.webp" alt="YEM dans un centre de transmission post-apocalyptique" width={1671} height={941} /></section>
    <section className="im-panel diffPanel"><h2>Modalités de diffusion</h2><ul className="diffConditions"><li>Programme prêt à diffuser, en français.</li><li>Nouvelles émissions ou reprise chronologique depuis la première émission, hors hors-séries événementiels.</li><li>Playlist et visuel fournis.</li><li>Libre choix du jour et de l’heure de diffusion.</li><li>Mise à disposition gratuite et non exclusive.</li></ul><p>Le diffuseur reste responsable des droits et autorisations nécessaires à la diffusion.</p><Link className="diffLink" href="/im/">Consulter les archives publiques →</Link></section>
    <section className="im-panel diffPanel diffContact"><h2>Contact partenariat</h2><p>Vous souhaitez intégrer l’émission à votre programmation ? Contactez la production.</p><p>yem@interferencemetalicielle.fr</p><a className="diffAction diffActionPrimary" href="mailto:yem@interferencemetalicielle.fr?subject=Interf%C3%A9rence%20Metalicielle%20%E2%80%94%20Partenariat%20de%20diffusion">Contacter la production</a></section>
  </section>;
}

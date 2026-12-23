// Construit toutes les pages du site.  Commande : node source/construire.mjs
// Pour ajouter un logiciel : une entrée dans logiciels.json, puis une page dans pages.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { pages, parDomaine, redirections } from './pages.mjs';

const ici = dirname(fileURLToPath(import.meta.url));
const racine = join(ici, '..');
const logiciels = JSON.parse(readFileSync(join(ici, 'logiciels.json'), 'utf8'));
const SITE = 'https://volcanotech.app';
const WHATSAPP = 'https://wa.me/243977712959';
const AVIS = '<!-- Page construite par source/construire.mjs : modifiez source/, pas ce fichier. -->';

const courant = (page, cible) => (page === cible ? ' aria-current="page"' : '');

const entete = (page) => {
  const dansLogiciels = page === 'logiciels.html' || logiciels.some((l) => `${l.id}.html` === page);
  return `<a class="saut" href="#contenu">Aller au contenu</a>
<header class="entete">
  <div class="cadre entete-ligne">
    <a class="marque" href="index.html" aria-label="VolcanoTech, accueil"><img src="assets/images/logo-volcanotech.webp" width="420" height="287" alt="VolcanoTech"></a>
    <button class="menu-bouton" type="button" aria-expanded="false" aria-controls="menu">Menu</button>
    <nav class="menu" id="menu" aria-label="Menu principal">
      <a href="index.html"${courant(page, 'index.html')}>Accueil</a>
      <div class="menu-groupe">
        <button type="button" class="menu-ouvrir${dansLogiciels ? ' est-ici' : ''}" aria-expanded="false" aria-controls="menu-logiciels">Logiciels</button>
        <div class="menu-liste" id="menu-logiciels">
${parDomaine(logiciels).map(([d, liste]) => `          <div><p>${d}</p>${liste.map((l) => `<a href="${l.id}.html"${courant(page, `${l.id}.html`)}><strong>${l.nom}</strong><span>${l.public}</span></a>`).join('')}</div>`).join('\n')}
          <a class="menu-tous" href="logiciels.html"${courant(page, 'logiciels.html')}><strong>Tous nos logiciels</strong></a>
        </div>
      </div>
      <a href="ressources.html"${courant(page, 'ressources.html')}>Ressources</a>
      <a href="a_propos.html"${courant(page, 'a_propos.html')}>À propos</a>
      <a href="contact.html"${courant(page, 'contact.html')}>Contact</a>
      <a class="bouton bouton-petit" href="contact.html?sujet=demo">Demander une démo</a>
    </nav>
  </div>
</header>`;
};

const pied = () => `<footer class="pied">
  <div class="cadre pied-grille">
    <div>
      <img src="assets/images/logo-volcanotech.webp" width="420" height="287" alt="VolcanoTech" loading="lazy">
      <p>Logiciels conçus à Lubumbashi, en République démocratique du Congo.</p>
    </div>
    <div>
      <h2>Logiciels</h2>
      <ul>${logiciels.map((l) => `<li><a href="${l.id}.html">${l.nom}</a></li>`).join('')}<li><a href="logiciels.html">Tous nos logiciels</a></li></ul>
    </div>
    <div>
      <h2>VolcanoTech</h2>
      <ul><li><a href="a_propos.html">À propos</a></li><li><a href="ressources.html">Ressources</a></li><li><a href="contact.html">Contact</a></li><li><a href="confidentialite.html">Confidentialité</a></li></ul>
    </div>
    <div>
      <h2>Nous joindre</h2>
      <ul><li><a href="${WHATSAPP}" target="_blank" rel="noopener">WhatsApp</a></li><li><a href="tel:+243977712959">+243 977 712 959</a></li><li><a href="mailto:contact@volcanotech.app">contact@volcanotech.app</a></li><li><a href="https://www.facebook.com/1140079832521152/" target="_blank" rel="noopener">Facebook</a></li><li><a href="https://www.linkedin.com/in/daniel-ngwej-78195b3a9" target="_blank" rel="noopener">LinkedIn</a></li></ul>
    </div>
  </div>
  <p class="cadre pied-fin">© 2026 VolcanoTech</p>
</footer>`;

// Espace insécable devant ? ! : ; dans le texte, jamais dans les balises.
const typographie = (html) => html.split(/(<[^>]+>)/).map((t) => (t.startsWith('<') ? t : t.replace(/ ([?!:;])/g, '\u00a0$1'))).join('');

// Fiche de l'entreprise lue par les moteurs de recherche.
const societe = {
  '@context': 'https://schema.org', '@type': 'Organization', name: 'VolcanoTech', url: `${SITE}/`,
  logo: `${SITE}/assets/images/volcanotech-logo-optimized.png`, telephone: '+243977712959', email: 'contact@volcanotech.app',
  address: { '@type': 'PostalAddress', addressLocality: 'Lubumbashi', addressCountry: 'CD' },
  sameAs: ['https://www.facebook.com/1140079832521152/', 'https://www.linkedin.com/in/daniel-ngwej-78195b3a9'],
};

const outils = { logiciels, WHATSAPP };

for (const p of pages(outils)) {
  const adresse = p.fichier === 'index.html' ? `${SITE}/` : `${SITE}/${p.fichier}`;
  const html = `<!DOCTYPE html>
${AVIS}
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${p.titre}</title>
  <meta name="description" content="${p.description}">
  ${p.cachee ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${adresse}">`}
  <meta name="theme-color" content="#ffffff">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="fr_CD">
  <meta property="og:title" content="${p.titre}">
  <meta property="og:description" content="${p.description}">
  <meta property="og:url" content="${adresse}">
  <meta property="og:image" content="${SITE}/assets/images/partage.jpg">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="assets/images/favicon.svg" type="image/svg+xml">
  <link rel="manifest" href="site.webmanifest">
  <link rel="preload" href="assets/fonts/archivo.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="css/site.css">
  ${p.fichier === 'index.html' ? `<script type="application/ld+json">${JSON.stringify(societe)}</script>` : ''}
</head>
<body>
${entete(p.fichier)}
<main id="contenu">
${typographie(p.contenu.trim())}
</main>
${pied()}
<script src="js/main.js" defer></script>
</body>
</html>
`;
  // La page d'erreur est servie à n'importe quelle adresse : ses liens partent de la racine.
  writeFileSync(join(racine, p.fichier), p.fichier === '404.html' ? html.replace(/(href|src)="(?!https?:|tel:|mailto:|#|\/)/g, '$1="/') : html);
}

for (const [ancienne, nouvelle] of Object.entries(redirections)) {
  writeFileSync(join(racine, ancienne), `<!DOCTYPE html>
${AVIS}
<html lang="fr"><head><meta charset="UTF-8"><title>Page déplacée | VolcanoTech</title><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=${nouvelle}"><link rel="canonical" href="${SITE}/${nouvelle}"></head><body><p>Cette page a changé d’adresse : <a href="${nouvelle}">continuer</a>.</p></body></html>
`);
}

const publiques = pages(outils).filter((p) => !p.cachee);
writeFileSync(join(racine, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${publiques.map((p) => `  <url><loc>${SITE}/${p.fichier === 'index.html' ? '' : p.fichier}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`${pages(outils).length} pages, ${Object.keys(redirections).length} redirections`);

const apercu = (l, premier) => l.marque
  ? `<div class="marque-produit"><img src="${l.marque}" width="760" height="760" alt="Logo ${l.nom}" loading="lazy"></div>`
  : l.video
  ? `<div class="ecrans"><video src="${l.video}" poster="${l.image}" width="1280" height="680" controls muted playsinline preload="none" data-lecture aria-label="${l.alt}"></video></div>`
  : `<div class="ecrans${l.telephone ? ' avec-telephone' : ''}"><img src="${l.image}" width="${l.taille[0]}" height="${l.taille[1]}" alt="${l.alt}"${premier ? ' fetchpriority="high"' : ' loading="lazy"'}>${l.telephone ? `<img class="telephone" src="${l.telephone}" width="${l.telephoneTaille?.[0] ?? 520}" height="${l.telephoneTaille?.[1] ?? 1125}" alt="Le même logiciel sur téléphone"${premier ? '' : ' loading="lazy"'}>` : ''}</div>`;

const etat = (l) => `<span class="etat etat-${l.ton}">${l.etat}</span>`;

// Les logiciels rangés par domaine, dans l'ordre du fichier logiciels.json.
export const parDomaine = (logiciels) => [...new Set(logiciels.map((l) => l.domaine))].map((d) => [d, logiciels.filter((l) => l.domaine === d)]);

const registre = (logiciels) => parDomaine(logiciels).map(([domaine, liste]) => `<div class="registre-groupe"><h3>${domaine}</h3><ul class="registre">
${liste.map((l) => `<li><a href="${l.id}.html"><strong>${l.nom}</strong><p>${l.phrase}</p><span class="registre-public">${l.support}</span>${etat(l)}</a></li>`).join('\n')}
</ul></div>`).join('\n');

const galerie = (nom, liste, [w, h], classe = '') => `<div class="galerie ${classe}">
${liste.map(([f, t, x]) => `<figure><a href="assets/captures/${f}.webp" data-agrandir><img src="assets/captures/${f}.webp" width="${w}" height="${h}" alt="${nom}, ${t}" loading="lazy"></a><figcaption><strong>${t}</strong> ${x}</figcaption></figure>`).join('\n')}
</div>`;

const appel = (titre, texte, sujet, WHATSAPP) => `
<section class="appel"><div class="cadre appel-grille">
  <div><h2>${titre}</h2><p>${texte}</p></div>
  <div class="actions"><a class="bouton bouton-clair" href="contact.html?sujet=${sujet}">Demander une démo</a><a class="bouton bouton-ligne-claire" href="${WHATSAPP}" target="_blank" rel="noopener">Écrire sur WhatsApp</a></div>
</div></section>`;

const etapes = (liste) => `<ol class="etapes">${liste.map(([t, x]) => `<li><h3>${t}</h3><p>${x}</p></li>`).join('')}</ol>`;

const telechargement = ({ nom, version, taille, systeme, lien, notes, empreinte, texte, liste, note, reprise }) => `
<section class="bande" id="telecharger"><div class="cadre deux">
  <div><h2>Installer ${nom}</h2><p>${texte}</p>${etapes(liste)}</div>
  <div class="fiche">
    <h3>${nom} pour Windows</h3>
    <dl><div><dt>Version</dt><dd>${version}</dd></div><div><dt>Taille</dt><dd>${taille}</dd></div><div><dt>Système</dt><dd>${systeme}</dd></div></dl>
    ${reprise ? `<a class="bouton" href="${reprise}" download>Installer ${nom}</a>
    <p class="note">Ce petit programme télécharge le logiciel et reprend tout seul si la connexion coupe. Gardez sa fenêtre ouverte.</p>
    <a class="lien" href="${lien}">Télécharger directement (connexion rapide)</a>` : `<a class="bouton" href="${lien}">Télécharger l’installateur</a>`}
    <a class="lien" href="${notes}" target="_blank" rel="noopener">Notes de version</a>
    <p class="note">${note}</p>
    <details><summary>Vérifier le fichier</summary><p>Empreinte SHA-256 :</p><code>${empreinte}</code><p><a class="lien" href="ressources.html#verifier">Comment vérifier un fichier</a></p></details>
  </div>
</div></section>`;

export const redirections = {
  'solutions.html': 'logiciels.html',
  'projets.html': 'logiciels.html',
  'livres.html': 'ressources.html',
  'tutoriels.html': 'ressources.html',
};

export const pages = ({ logiciels, WHATSAPP }) => {
  const trouve = (id) => logiciels.find((l) => l.id === id);
  return [
  {
    fichier: 'index.html',
    titre: 'VolcanoTech | Logiciels pour écoles, universités et ateliers',
    description: 'VolcanoTech conçoit à Lubumbashi des logiciels pour les écoles, les universités et les ateliers : EduSync, Horaire Pro, SCPT, EduNova et AtelierPro.',
    contenu: `
<section class="ouverture">
  <div class="cadre ouverture-tete">
    <h1>Des logiciels qui connaissent votre métier.</h1>
    <div><p>VolcanoTech conçoit à Lubumbashi des outils pour les écoles, les universités et les ateliers. Choisissez votre situation pour voir le vôtre.</p></div>
  </div>
  <div class="cadre choix" data-choix>
    <div class="choix-liste">
${logiciels.map((l, i) => `      <button type="button" id="choix-${l.id}" aria-controls="vue-${l.id}" aria-pressed="${i === 0}">${l.choix}</button>`).join('\n')}
    </div>
    <div class="choix-scene">
${logiciels.map((l, i) => `      <article class="choix-vue" id="vue-${l.id}"${i ? ' hidden' : ''}>
        ${apercu(l, i === 0)}
        <div class="choix-texte"><h2>${l.nom}</h2><p>${l.phrase}</p><a class="bouton bouton-encre" href="${l.id}.html">Découvrir ${l.nom}</a></div>
      </article>`).join('\n')}
    </div>
  </div>
</section>

<section class="partie-encre preuve"><div class="cadre">
  <h2>Déjà en service</h2>
  <div class="preuve-grille">
    <a href="atelier-pro.html"><strong>AtelierPro</strong><p>Notre premier logiciel. En production depuis 2026, il suit les commandes, la caisse et les couturiers d’un atelier.</p></a>
    <a href="edusync.html"><strong>EduSync</strong><p>En production dans une école, où il tient les inscriptions, les frais et la caisse.</p></a>
  </div>
</div></section>

<section class="partie"><div class="cadre">
  <div class="tete-partie"><h2>Nos logiciels</h2><a class="lien" href="logiciels.html">Tout voir en détail</a></div>
  ${registre(logiciels)}
</div></section>

<section class="partie partie-claire"><div class="cadre deux">
  <div><h2>Pensés pour les conditions d’ici</h2><p>Un outil n’est utile que s’il fonctionne le jour où la connexion tombe et quand l’équipe n’a qu’un téléphone.</p></div>
  <dl class="raisons">
    <div><dt>Connexion faible</dt><dd>La caisse d’EduSync encaisse sans réseau et se synchronise au retour. Horaire Pro Studio et SCPT travaillent sur l’ordinateur.</dd></div>
    <div><dt>Chacun son téléphone</dt><dd>L’enseignant, le caissier, le couturier ou l’étudiant travaillent depuis l’appareil qu’ils ont déjà.</dd></div>
    <div><dt>Francs congolais, français, école congolaise</dt><dd>Les montants, les mots et les exemples sont ceux que vos équipes emploient déjà.</dd></div>
  </dl>
</div></section>

<section class="partie"><div class="cadre">
  <div class="tete-partie"><h2>Une journée d’école, du bureau à la classe</h2></div>
  <div class="journee">
    <a href="edusync.html"><img src="assets/captures/edusync-effectifs.webp" width="1440" height="900" alt="EduSync, effectifs de l’école" loading="lazy"><h3>Le caissier inscrit et encaisse</h3><p>EduSync tient les élèves, les frais et la caisse.</p></a>
    <a href="horaire-pro.html"><img src="assets/captures/horaire-teachers.webp" width="1440" height="960" alt="Horaire Pro, semaine d’un enseignant" loading="lazy"><h3>Le préfet organise la semaine</h3><p>Horaire Pro donne à chacun ses cours, sans conflit caché.</p></a>
    <a href="scpt.html"><img src="assets/captures/scpt-cellule.webp" width="1080" height="574" alt="SCPT, leçon de biologie" loading="lazy"><h3>L’enseignant prépare sa leçon</h3><p>SCPT en fait une vidéo que l’élève peut revoir.</p></a>
  </div>
</div></section>

<section class="partie partie-claire"><div class="cadre deux">
  <div><h2>Il vous faut un autre outil ?</h2><p>Nous construisons aussi des applications de gestion, des applications mobiles et des sites web sur mesure. Voici comment un projet se passe.</p><a class="bouton" href="contact.html?sujet=projet">Parler de mon projet</a></div>
  ${etapes([
    ['Comprendre', 'Nous regardons comment vous travaillez aujourd’hui et ce qui vous fait perdre du temps.'],
    ['Dessiner', 'Vous voyez les écrans avant que le logiciel soit construit.'],
    ['Construire', 'Une première partie utilisable, puis les suivantes.'],
    ['Accompagner', 'Nous formons l’équipe et corrigeons avec elle.'],
  ])}
</div></section>
${appel('Voyez-le fonctionner avec vos propres exemples.', 'Dites-nous ce que vous faites. Nous préparons la démonstration sur votre cas.', 'demo', WHATSAPP)}`,
  },
  {
    fichier: 'logiciels.html',
    titre: 'Nos logiciels | VolcanoTech',
    description: 'EduSync, Horaire Pro et SCPT pour les écoles, EduNova pour l’université, AtelierPro pour les ateliers de couture : tous les logiciels de VolcanoTech.',
    contenu: `
<section class="page-tete"><div class="cadre"><h1>Nos logiciels</h1><p>Un outil par métier, avec son état réel : ce qui est en service, ce qui s’essaie et ce qui arrive.</p></div></section>
<div class="cadre vitrine">
${logiciels.map((l) => `<article class="vitrine-ligne" id="${l.id}">
  <div class="vitrine-image">${apercu(l)}</div>
  <div><h2>${l.nom}</h2>${etat(l)}<p>${l.phrase}</p>
  <dl class="details"><div><dt>Pour</dt><dd>${l.public}</dd></div><div><dt>Sur</dt><dd>${l.support}</dd></div></dl>
  <a class="bouton" href="${l.id}.html">Découvrir ${l.nom}</a></div>
</article>`).join('\n')}
</div>
<section class="partie partie-claire" id="sur-mesure"><div class="cadre deux">
  <div><h2>Sur mesure</h2><p>Votre besoin n’est pas dans la liste ? Nous étudions aussi les projets particuliers.</p><a class="bouton" href="contact.html?sujet=projet">Parler de mon projet</a></div>
  <dl class="raisons">
    <div><dt>Applications de gestion</dt><dd>Clients, ventes, stocks, équipes et opérations de chaque jour.</dd></div>
    <div><dt>Applications mobiles</dt><dd>Pour les équipes qui travaillent surtout sur téléphone.</dd></div>
    <div><dt>Sites web</dt><dd>Pour présenter clairement une entreprise, une école ou un service.</dd></div>
  </dl>
</div></section>`,
  },
  {
    fichier: 'edusync.html',
    titre: 'EduSync, gestion d’école hors ligne | VolcanoTech',
    description: 'EduSync gère les inscriptions, les frais, la caisse, le personnel, les cotes et les bulletins des écoles de la RDC, même sans connexion.',
    contenu: `
<section class="produit-tete"><div class="cadre">
  <div class="produit-texte"><h1>EduSync</h1><p class="chapeau">Toute l’école dans un seul logiciel : les élèves, les familles, l’argent, le personnel et les bulletins. Il continue quand le réseau s’arrête.</p>
  <div class="actions"><a class="bouton bouton-encre" href="contact.html?sujet=edusync">Demander une démo</a><a class="bouton bouton-ligne" href="#ecrans">Voir les écrans</a></div></div>
  ${apercu(trouve('edusync'), true)}
</div></section>

<section class="partie"><div class="cadre deux">
  <div><h2>Ce que l’école y fait</h2><p>De la maternelle aux humanités, avec les sections, les options et les classes telles qu’elles existent en RDC.</p></div>
  <dl class="raisons">
    <div><dt>Élèves et familles</dt><dd>Inscriptions, réinscriptions, fiches des familles, effectifs par classe, abandons et transferts.</dd></div>
    <div><dt>Frais et caisse</dt><dd>Encaissement par élève ou par famille, en francs ou en dollars, reçus, recouvrement et clôture de caisse.</dd></div>
    <div><dt>Cotes et bulletins</dt><dd>L’enseignant donne ses cotes sur son téléphone. L’école délibère, proclame et imprime les bulletins de l’État.</dd></div>
    <div><dt>Personnel et intendance</dt><dd>Agents, fonctions, stocks, matériel et inventaires.</dd></div>
    <div><dt>Politique de l’école</dt><dd>Tarifs, exonérations, avantages des familles : chaque école règle ses propres règles.</dd></div>
  </dl>
</div></section>

<section class="partie partie-encre"><div class="cadre deux">
  <div><h2>Le réseau tombe, la caisse continue</h2></div>
  ${etapes([
    ['Encaisser', 'Le caissier reçoit l’argent et donne un reçu numéroté, sans connexion.'],
    ['Garder', 'Chaque opération reste enregistrée sur l’appareil autorisé.'],
    ['Synchroniser', 'Au retour du réseau, tout part vers l’école, une seule fois et sans doublon.'],
  ])}
</div></section>

<section class="partie"><div class="cadre deux">
  <div><h2>À chacun ses droits</h2><p>Une personne ne voit que ce que l’école lui confie. Les droits se donnent onglet par onglet.</p></div>
  <dl class="raisons raisons-duo">
    <div><dt>Promoteur</dt><dd>Suit l’école et ses chiffres.</dd></div>
    <div><dt>Gestionnaire</dt><dd>Contrôle les caisses et les décisions.</dd></div>
    <div><dt>Préfet et directions</dt><dd>Gèrent leur section et ses résultats.</dd></div>
    <div><dt>Caissier</dt><dd>Inscrit, encaisse et clôture sa caisse.</dd></div>
    <div><dt>Enseignant</dt><dd>Donne ses cotes et suit ses classes.</dd></div>
    <div><dt>Intendant</dt><dd>Tient les stocks et le matériel.</dd></div>
  </dl>
</div></section>

<section class="partie partie-claire" id="ecrans"><div class="cadre">
  <h2>Les écrans</h2><p class="intro">Captures d’une école de démonstration, avec des données d’essai.</p>
  ${galerie('EduSync', [
    ['edusync-accueil', 'Tableau de bord', 'Caisses, effectifs, personnel et recouvrement'],
    ['edusync-effectifs', 'Effectifs', 'Filles, garçons et total de chaque classe'],
    ['edusync-caisses', 'Historique des caisses', 'Entrées, sorties, soldes et écarts'],
    ['edusync-finance', 'Centre financier', 'La situation de la journée, en francs et en dollars'],
  ], [1440, 900])}
</div></section>
${appel('Voyez EduSync avec la structure de votre école.', 'Dites-nous vos sections et votre nombre d’élèves. Nous préparons la démonstration.', 'edusync', WHATSAPP)}`,
  },
  {
    fichier: 'edunova.html',
    titre: 'EduNova, compagnon de l’étudiant | VolcanoTech',
    description: 'EduNova réunit les cours, les révisions, le planning et les travaux pratiques de l’étudiant universitaire. Bientôt disponible.',
    contenu: `
<section class="produit-tete produit-simple"><div class="cadre produit-duo">
  <div class="produit-colonne"><h1>EduNova</h1><p class="chapeau">Le compagnon de l’étudiant à l’université : ses cours, ses révisions, son planning et ses travaux pratiques, au même endroit.</p>
  <div class="actions"><a class="bouton bouton-encre" href="contact.html?sujet=edunova">Être prévenu de l’ouverture</a></div>${etat(trouve('edunova'))}</div>
  ${apercu(trouve('edunova'), true)}
</div></section>

<section class="partie"><div class="cadre deux">
  <div><h2>Pour l’étudiant</h2><p>L’application s’organise autour de sa faculté, de sa filière et de son semestre.</p></div>
  <dl class="raisons">
    <div><dt>Mes cours</dt><dd>Une bibliothèque de documents, consultable aussi hors connexion.</dd></div>
    <div><dt>Réviser</dt><dd>Fiches, quiz et examens blancs, puis un travail ciblé sur les points faibles.</dd></div>
    <div><dt>Mon rythme</dt><dd>Un planning qui tient compte des interrogations, des examens et des heures disponibles.</dd></div>
    <div><dt>Un assistant</dt><dd>Il explique, compare ou questionne à partir du cours choisi.</dd></div>
  </dl>
</div></section>

<section class="partie partie-claire"><div class="cadre deux">
  <div><h2>Pour l’université</h2><p>L’espace Campus relie l’établissement à ses étudiants.</p></div>
  <dl class="raisons">
    <div><dt>Cours et travaux pratiques</dt><dd>Publier un travail, recevoir les dépôts et suivre la liste des étudiants.</dd></div>
    <div><dt>Vie académique</dt><dd>Salles, calendrier, événements et bibliothèque physique.</dd></div>
  </dl>
</div></section>

<section class="partie"><div class="cadre deux">
  <div><h2>Où en est EduNova</h2></div>
  <div class="texte"><p>L’application est construite et entre dans ses essais avant l’ouverture. Vous étudiez ou travaillez dans une université et vous voulez l’essayer ? Écrivez-nous.</p><p><a class="bouton" href="contact.html?sujet=edunova">Participer aux essais</a></p></div>
</div></section>`,
  },
  {
    fichier: 'atelier-pro.html',
    titre: 'AtelierPro, gestion d’atelier de couture | VolcanoTech',
    description: 'AtelierPro réunit commandes, retouches, mesures, caisse, stock et rôles de l’équipe d’un atelier de couture, sur téléphone et ordinateur.',
    contenu: `
<section class="produit-tete"><div class="cadre">
  <div class="produit-texte"><h1>AtelierPro</h1><p class="chapeau">Tout l’atelier de couture dans une application : qui a commandé quoi, pour quand, et combien reste à payer.</p>
  <div class="actions"><a class="bouton bouton-encre" href="contact.html?sujet=atelier-pro">Demander une démo</a><a class="bouton bouton-ligne" href="#ecrans">Voir les écrans</a></div></div>
  ${apercu(trouve('atelier-pro'), true)}
</div></section>

<section class="partie-encre preuve"><div class="cadre deux">
  <h2>En production depuis 2026</h2>
  <p class="preuve-texte">AtelierPro n’est pas un prototype. C’est le premier logiciel de VolcanoTech, utilisé en conditions réelles et amélioré au fil de cet usage.</p>
</div></section>

<section class="partie"><div class="cadre">
  <h2>Chacun voit ce qui le concerne</h2>
  <div class="roles">
    <article><img src="assets/captures/mobile-01-dashboard-proprietaire.webp" width="520" height="1125" alt="Tableau de bord du propriétaire sur téléphone" loading="lazy"><h3>Le propriétaire</h3><p>L’état de l’atelier aujourd’hui : travaux en cours, argent en caisse, argent encore attendu.</p></article>
    <article><img src="assets/captures/mobile-04-caisse-intelligente.webp" width="520" height="1125" alt="Caisse du jour sur téléphone" loading="lazy"><h3>Le caissier</h3><p>Les avances, les paiements, les dépenses et la clôture de la caisse.</p></article>
    <article><img src="assets/captures/mobile-03-dashboard-couturier.webp" width="520" height="1125" alt="Travaux du couturier sur téléphone" loading="lazy"><h3>Le couturier</h3><p>Les pièces à faire aujourd’hui, celles en retard et celles déjà terminées.</p></article>
  </div>
</div></section>

<section class="partie partie-claire"><div class="cadre deux">
  <div><h2>De la commande à la livraison</h2><p>Rien ne se perd entre le carnet, la caisse et la machine à coudre.</p></div>
  ${etapes([
    ['Enregistrer', 'Le client, ses mesures, l’article, l’avance et la date promise.'],
    ['Produire', 'Le couturier suit ses travaux dans l’ordre des priorités.'],
    ['Encaisser', 'Chaque paiement met à jour le solde de la commande.'],
    ['Livrer', 'La commande reste visible jusqu’à sa remise au client.'],
  ])}
</div></section>

<section class="partie" id="ecrans"><div class="cadre">
  <h2>Les écrans</h2><p class="intro">Captures d’un atelier de démonstration, avec des données d’essai.</p>
  <div class="galerie">
${[
  ['01-dashboard-proprietaire', 'Tableau de bord', 'L’état de l’atelier pour le propriétaire'],
  ['05-commandes', 'Commandes', 'Délais et soldes en attente'],
  ['06-detail-commande', 'Détail d’une commande', 'Habits, mesures et paiements'],
  ['07-retouches', 'Retouches', 'Dépôts, dates et soldes'],
  ['08-dossiers-clients', 'Dossiers', 'Familles, groupes et clients'],
  ['04-caisse-intelligente', 'Caisse', 'Entrées, dépenses et résultat du jour'],
].map(([f, t, x]) => `    <figure><a href="assets/captures/desktop-${f}.webp" data-agrandir><img src="assets/captures/desktop-${f}.webp" width="1440" height="960" alt="AtelierPro, écran ${t}" loading="lazy"></a><figcaption><strong>${t}</strong> ${x}</figcaption></figure>`).join('\n')}
  </div>
</div></section>

<section class="partie partie-claire"><div class="cadre deux">
  <h2>Questions fréquentes</h2>
  <div class="questions">
    <details open><summary>Fonctionne-t-il avec une connexion instable ?</summary><p>Oui. AtelierPro est pensé pour les connexions faibles. Le fonctionnement exact hors ligne dépend de l’installation choisie pour votre atelier.</p></details>
    <details><summary>Peut-on l’utiliser sur téléphone ?</summary><p>Oui. Le responsable, le caissier et le couturier peuvent travailler depuis leur téléphone.</p></details>
    <details><summary>Convient-il à un petit atelier qui commence ?</summary><p>Oui. Vous pouvez commencer par les commandes et la caisse, puis utiliser le reste quand l’activité grandit.</p></details>
    <details><summary>Formez-vous l’équipe ?</summary><p>Oui. Nous montrons à chacun les écrans dont il a besoin.</p></details>
  </div>
</div></section>
${appel('Voyez AtelierPro avec les commandes de votre atelier.', 'Une démonstration suffit pour savoir s’il vous convient.', 'atelier-pro', WHATSAPP)}`,
  },
  {
    fichier: 'horaire-pro.html',
    titre: 'Horaire Pro, horaires scolaires | VolcanoTech',
    description: 'Horaire Pro construit et contrôle l’horaire de l’école sous Windows, puis le montre aux enseignants sur un portail en ligne.',
    contenu: `
<section class="produit-tete"><div class="cadre">
  <div class="produit-texte"><h1>Horaire Pro</h1><p class="chapeau">Construisez l’horaire de l’école et trouvez les conflits avant que les enseignants ne les trouvent.</p>
  <div class="actions"><a class="bouton bouton-encre" href="#telecharger">Télécharger pour Windows</a><a class="bouton bouton-ligne" href="https://horairepro.de/" target="_blank" rel="noopener">Ouvrir le portail en ligne</a></div></div>
  ${apercu(trouve('horaire-pro'), true)}
</div></section>

<section class="partie"><div class="cadre deux">
  <div><h2>Des données à l’horaire contrôlé</h2><p>Horaire Pro Studio est le moteur : il travaille sur l’ordinateur de l’école, même sans Internet. Le portail en ligne montre ensuite l’horaire publié à ceux qui ont un compte.</p></div>
  ${etapes([
    ['Préparer les données', 'Classes, enseignants, cours, volumes horaires et disponibilités.'],
    ['Respecter les contraintes', 'Cours en bloc, regroupements et limites de placement.'],
    ['Contrôler le résultat', 'Les conflits détectés s’examinent avant la diffusion.'],
  ])}
</div></section>
<section class="partie partie-claire" id="portail"><div class="cadre">
  <div class="tete-partie"><h2>Le portail en ligne</h2><a class="lien" href="https://horairepro.de/" target="_blank" rel="noopener">Ouvrir horairepro.de</a></div>
  <p class="intro">Une fois l’horaire publié, la direction et les enseignants le consultent depuis leur téléphone ou leur ordinateur. Écrans d’une école de démonstration.</p>
  ${galerie('Horaire Pro', [
    ['horaire-dashboard', 'Tableau de bord', 'Le cours en ce moment, les classes et les locaux'],
    ['horaire-classes', 'Horaire d’une classe', 'La semaine complète, récréations comprises'],
    ['horaire-teachers', 'Horaire d’un enseignant', 'Sa charge et ses heures libres'],
    ['horaire-changes', 'Changements', 'Déplacer une séance après vérification des collisions'],
  ], [1440, 960])}
</div></section>
${telechargement({
    nom: 'Horaire Pro Studio', version: 'Préversion 4.0.0-dev.5', taille: '59,7 Mo', systeme: 'Windows',
    lien: 'https://github.com/DANIELKIKUNDA/cat-horaire-2026-2027/releases/download/v4.0.0-dev.5/HoraireProStudio-Setup-4.0.0-dev.5.exe',
    notes: 'https://github.com/DANIELKIKUNDA/cat-horaire-2026-2027/releases/tag/v4.0.0-dev.5',
    empreinte: '0067e15b5ded923c0a1a535b408392f09fb1efc214f9ccd3d5c7f79305a213ea',
    texte: 'Le logiciel s’installe comme un programme Windows ordinaire.',
    liste: [['Téléchargez l’installateur', 'Le fichier arrive dans le dossier Téléchargements.'], ['Ouvrez-le', 'Suivez l’assistant d’installation.'], ['Lancez Horaire Pro Studio', 'Il se trouve dans le menu Démarrer.']],
    note: 'Cette préversion n’est pas encore signée numériquement. Windows peut afficher un avertissement.',
  })}
${appel('Préparons l’horaire de votre école.', 'Nous pouvons vous aider à rassembler les données et à prendre l’outil en main.', 'horaire-pro', WHATSAPP)}`,
  },
  {
    fichier: 'scpt.html',
    cachee: true,
    titre: 'SCPT, vos cours en vidéo | VolcanoTech',
    description: 'SCPT transforme un cours écrit en vidéo expliquée, avec schémas, voix, sous-titres et exercices, sur votre ordinateur Windows.',
    contenu: `
<section class="produit-tete"><div class="cadre">
  <div class="produit-texte"><h1>SCPT</h1><p class="chapeau">Votre cours écrit devient une vidéo. SCPT lit le chapitre, dessine les schémas, prononce les explications et prépare le fichier pour YouTube ou TikTok.</p>
  <div class="actions"><a class="bouton bouton-encre" href="#telecharger">Télécharger pour Windows</a><a class="bouton bouton-ligne" href="#images">Voir des images</a></div></div>
  ${apercu(trouve('scpt'), true)}
</div></section>

<section class="partie" id="images"><div class="cadre">
  <h2>Le bon dessin pour chaque matière</h2>
  <p class="intro">Ces images sortent du logiciel. Le contenu vient de vos données.</p>
  <div class="galerie galerie-trois">
${[
  ['cellule', 'Biologie', 'Les étapes de la méiose'],
  ['labo', 'Chimie', 'Dosage d’un acide'],
  ['journal', 'Comptabilité', 'Journal et comptes en T'],
  ['sequence', 'Informatique', 'Diagramme de séquence UML'],
  ['qcm', 'Examen', 'Question à choix multiple corrigée'],
  ['quadratique', 'Mathématiques', 'Équation du second degré'],
].map(([f, t, x]) => `    <figure><a href="assets/captures/scpt-${f}.webp" data-agrandir><img src="assets/captures/scpt-${f}.webp" width="1080" height="574" alt="SCPT, ${t} : ${x}" loading="lazy"></a><figcaption><strong>${t}</strong> ${x}</figcaption></figure>`).join('\n')}
  </div>
</div></section>

<section class="partie partie-claire"><div class="cadre deux">
  <div><h2>Du chapitre au fichier MP4</h2><p>Le montage se calcule sur votre ordinateur. 8 Go de mémoire sont conseillés.</p></div>
  ${etapes([
    ['Importez le chapitre', 'Collez le texte ou ouvrez un fichier Word, PowerPoint ou PDF.'],
    ['Relisez les scènes', 'Corrigez un mot, un nombre ou un schéma avant de continuer.'],
    ['Créez la vidéo', 'Voix, minutage, sous-titres et montage se préparent en une étape. Relisez toujours la vidéo avant de la publier.'],
  ])}
</div></section>
${telechargement({
    nom: 'SCPT Studio', version: 'Essai 2.0.0-alpha.24', taille: '591 Mo', systeme: 'Windows 10 ou 11, 64 bits', reprise: 'telechargements/Installer-SCPT.cmd',
    lien: 'https://github.com/DANIELKIKUNDA/SCPT/releases/download/v2.0.0-alpha.24/SCPT-V2-Preview-Setup-2.0.0-alpha.24.exe',
    notes: 'https://github.com/DANIELKIKUNDA/SCPT/releases/tag/v2.0.0-alpha.24',
    empreinte: '976d1f1cd0a28171d5b2d44c473dcd125f163c826c713132c67cb6635b571475',
    texte: 'Un seul gros téléchargement. Ensuite, SCPT récupère seulement ce qui change et propose « Mettre à jour ».',
    liste: [['Cliquez sur « Installer SCPT Studio »', 'Un très petit fichier arrive. Si Chrome demande une confirmation, choisissez « Conserver ».'], ['Ouvrez ce fichier', 'Si Windows affiche un avertissement, vérifiez que le fichier vient bien de cette page, puis choisissez « Informations complémentaires » et « Exécuter quand même ».'], ['Laissez la fenêtre ouverte', 'Le téléchargement avance, même après une coupure. L’installation s’ouvre à la fin.']],
    note: 'Version d’essai, en cours de mise au point. L’installateur n’est pas encore signé.',
  })}`,
  },
  {
    fichier: 'ressources.html',
    titre: 'Ressources et guides | VolcanoTech',
    description: 'Guides courts : installer un logiciel sous Windows, vérifier un fichier téléchargé, passer du cahier au logiciel, travailler avec une connexion faible.',
    contenu: `
<section class="page-tete"><div class="cadre"><h1>Ressources</h1><p>Des guides courts pour installer nos logiciels et bien démarrer.</p></div></section>
<div class="cadre guides">
  <nav aria-label="Guides"><a href="#installer">Installer sous Windows</a><a href="#verifier">Vérifier un fichier</a><a href="#cahier">Passer du cahier au logiciel</a><a href="#connexion">Travailler avec peu de connexion</a></nav>
  <div>
    <article id="installer"><h2>Installer un logiciel VolcanoTech sous Windows</h2>
      <ol><li>Téléchargez l’installateur depuis la page du logiciel, sur ce site.</li><li>Ouvrez le dossier Téléchargements et double-cliquez sur le fichier.</li><li>Si Windows affiche « Windows a protégé votre ordinateur », choisissez « Informations complémentaires », puis « Exécuter quand même ».</li><li>Suivez l’assistant jusqu’à la fin.</li></ol>
      <p>Cet avertissement apparaît parce que nos préversions ne sont pas encore signées numériquement. Ne passez outre que si le fichier vient bien de ce site.</p></article>
    <article id="verifier"><h2>Vérifier un fichier téléchargé</h2>
      <p>Chaque page de téléchargement donne une empreinte SHA-256. Si celle de votre fichier est identique, il est arrivé complet et sans modification.</p>
      <ol><li>Ouvrez PowerShell depuis le menu Démarrer.</li><li>Écrivez la commande suivante, avec le nom de votre fichier :<code>Get-FileHash "$HOME\\Downloads\\nom-du-fichier.exe"</code></li><li>Comparez le résultat avec l’empreinte de la page. Majuscules et minuscules ne comptent pas.</li></ol>
      <p>Si l’empreinte est différente, supprimez le fichier et téléchargez-le de nouveau.</p></article>
    <article id="cahier"><h2>Passer du cahier au logiciel</h2>
      <p>Ne recopiez pas toutes vos archives. Commencez petit, et gardez le cahier quelques semaines en parallèle.</p>
      <ol><li>Choisissez une seule activité, par exemple les commandes.</li><li>Entrez les nouveaux dossiers et ceux qui ne sont pas encore terminés.</li><li>Désignez une personne qui vérifie chaque soir que le cahier et le logiciel disent la même chose.</li><li>Quand les deux concordent depuis deux semaines, laissez le cahier et passez à l’activité suivante.</li></ol></article>
    <article id="connexion"><h2>Travailler avec peu de connexion</h2>
      <ul><li>Lancez les gros téléchargements quand le réseau est calme, tôt le matin ou la nuit.</li><li>Téléchargez une fois, puis copiez l’installateur sur une clé USB pour les autres ordinateurs.</li><li>Après la copie, vérifiez l’empreinte du fichier : une copie interrompue ne s’installe pas correctement.</li><li>Gardez toujours une seconde copie de vos données sur un autre support.</li></ul></article>
  </div>
</div>`,
  },
  {
    fichier: 'a_propos.html',
    titre: 'À propos | VolcanoTech',
    description: 'VolcanoTech est une entreprise de Lubumbashi qui conçoit des logiciels utiles aux écoles, aux universités et aux entreprises locales.',
    contenu: `
<section class="page-tete"><div class="cadre"><h1>Une entreprise de logiciels, à Lubumbashi</h1><p>VolcanoTech crée des outils pour les écoles, les universités et les entreprises de la région, à partir de leur façon réelle de travailler.</p></div></section>
<section class="partie"><div class="cadre deux">
  <div><h2>Ce qui nous guide</h2></div>
  <dl class="raisons">
    <div><dt>Partir du métier</dt><dd>Un logiciel commence chez l’utilisateur : son cahier, sa caisse, son emploi du temps.</dd></div>
    <div><dt>Rester simple</dt><dd>Un écran doit se comprendre sans formation longue, sur un téléphone ordinaire.</dd></div>
    <div><dt>Dire l’état réel</dt><dd>Un logiciel en service, une préversion, un essai : chacun est annoncé comme tel. Vous savez toujours ce que vous installez.</dd></div>
    <div><dt>Avancer par étapes</dt><dd>Nous livrons une partie utile, puis nous l’améliorons avec ceux qui l’emploient.</dd></div>
  </dl>
</div></section>
<section class="partie partie-claire"><div class="cadre deux">
  <div><h2>Notre parcours</h2><p>Un premier logiciel, puis cinq, en moins d’un an.</p></div>
  <dl class="raisons parcours">
    <div><dt>Début 2026</dt><dd><strong>AtelierPro</strong> est le premier logiciel de VolcanoTech, et le premier mis en production.</dd></div>
    <div><dt>Automne 2026</dt><dd><strong>Horaire Pro</strong> ouvre son portail en ligne et sa préversion Windows.</dd></div>
    <div><dt>Novembre 2026</dt><dd><strong>EduSync</strong> entre en production dans une première école.</dd></div>
    <div><dt>Décembre 2026</dt><dd><strong>SCPT</strong> sort en version d’essai pour Windows.</dd></div>
    <div><dt>Ensuite</dt><dd><strong>EduNova</strong> s’ouvrira aux étudiants des universités.</dd></div>
  </dl>
</div></section>
<section class="partie"><div class="cadre">
  <div class="tete-partie"><h2>Ce que nous avons construit</h2><a class="lien" href="logiciels.html">Tous nos logiciels</a></div>
  ${registre(logiciels)}
</div></section>
${appel('Parlons de votre activité.', 'Expliquez-nous ce qui vous prend trop de temps.', 'projet', WHATSAPP)}`,
  },
  {
    fichier: 'contact.html',
    titre: 'Contact | VolcanoTech',
    description: 'Contactez VolcanoTech à Lubumbashi par WhatsApp, par téléphone ou par e-mail pour une démonstration, une question ou un projet.',
    contenu: `
<section class="page-tete"><div class="cadre"><h1>Contact</h1><p>Le plus simple est WhatsApp. Préparez votre message ici, il s’ouvrira prêt à envoyer.</p></div></section>
<section class="partie partie-serree"><div class="cadre deux">
  <form class="fiche" data-message="${WHATSAPP}">
    <label for="sujet">Sujet</label>
    <select id="sujet" name="sujet">
      <option value="demo">Demander une démonstration</option>
${logiciels.map((l) => `      <option value="${l.id}">${l.nom}</option>`).join('\n')}
      <option value="projet">Un projet sur mesure</option>
      <option value="autre">Autre question</option>
    </select>
    <label for="nom">Votre nom</label>
    <input id="nom" name="nom" autocomplete="name" required>
    <label for="message">Votre message</label>
    <textarea id="message" name="message" rows="5" required></textarea>
    <button class="bouton" type="submit">Ouvrir dans WhatsApp</button>
    <p class="note">Rien n’est envoyé avant que vous appuyiez sur Envoyer dans WhatsApp.</p>
    <noscript><p><a class="lien" href="${WHATSAPP}">Écrire directement sur WhatsApp</a></p></noscript>
  </form>
  <dl class="details details-grands">
    <div><dt>WhatsApp</dt><dd><a class="lien" href="${WHATSAPP}" target="_blank" rel="noopener">+243 977 712 959</a></dd></div>
    <div><dt>Téléphone</dt><dd><a class="lien" href="tel:+243977712959">+243 977 712 959</a></dd></div>
    <div><dt>E-mail</dt><dd><a class="lien" href="mailto:contact@volcanotech.app">contact@volcanotech.app</a></dd></div>
    <div><dt>Ville</dt><dd>Lubumbashi, République démocratique du Congo</dd></div>
    <div><dt>Réseaux</dt><dd><a class="lien" href="https://www.facebook.com/1140079832521152/" target="_blank" rel="noopener">Facebook</a><br><a class="lien" href="https://www.linkedin.com/in/daniel-ngwej-78195b3a9" target="_blank" rel="noopener">LinkedIn</a></dd></div>
  </dl>
</div></section>`,
  },
  {
    fichier: 'confidentialite.html',
    titre: 'Confidentialité | VolcanoTech',
    description: 'Ce que le site volcanotech.app fait, et ne fait pas, de vos données.',
    contenu: `
<section class="page-tete"><div class="cadre"><h1>Confidentialité</h1><p>Cette page concerne le site volcanotech.app. Chaque logiciel a ses propres règles.</p></div></section>
<section class="partie partie-serree"><div class="cadre deux">
  <h2>Ce site</h2>
  <dl class="raisons">
    <div><dt>Aucun suivi</dt><dd>Le site n’utilise ni cookie, ni publicité, ni mesure d’audience.</dd></div>
    <div><dt>Le formulaire de contact</dt><dd>Votre message n’est pas enregistré par le site. Il s’ouvre dans WhatsApp, et c’est vous qui l’envoyez. Les règles de WhatsApp s’appliquent alors.</dd></div>
    <div><dt>Hébergement et téléchargements</dt><dd>Le site et les installateurs sont hébergés par GitHub, qui peut enregistrer des données techniques comme l’adresse IP pour la sécurité de son service.</dd></div>
    <div><dt>Une question</dt><dd><a class="lien" href="contact.html?sujet=autre">Écrivez-nous</a>.</dd></div>
  </dl>
</div></section>`,
  },
  {
    fichier: '404.html',
    cachee: true,
    titre: 'Page introuvable | VolcanoTech',
    description: 'Cette adresse ne correspond à aucune page du site.',
    contenu: `
<section class="page-tete"><div class="cadre"><h1>Cette page n’existe pas</h1><p>L’adresse est peut-être incomplète, ou la page a été déplacée.</p><div class="actions"><a class="bouton" href="index.html">Revenir à l’accueil</a><a class="bouton bouton-ligne" href="logiciels.html">Voir nos logiciels</a></div></div></section>`,
  },
];
};

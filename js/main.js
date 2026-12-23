// Interactions du site VolcanoTech. Sans JavaScript, tous les liens restent utilisables.
const menu = document.querySelector('.menu');
const boutonMenu = document.querySelector('.menu-bouton');
const ouvrirLogiciels = document.querySelector('.menu-ouvrir');
const groupe = document.querySelector('.menu-groupe');

document.documentElement.classList.add('js');

const basculer = (bouton, cible, ouvert) => {
  cible.classList.toggle('ouvert', ouvert);
  bouton.setAttribute('aria-expanded', String(ouvert));
};
boutonMenu.addEventListener('click', () => {
  const ouvert = !menu.classList.contains('ouvert');
  basculer(boutonMenu, menu, ouvert);
  boutonMenu.textContent = ouvert ? 'Fermer' : 'Menu';
});
ouvrirLogiciels.addEventListener('click', () => basculer(ouvrirLogiciels, groupe, !groupe.classList.contains('ouvert')));
document.addEventListener('click', (e) => {
  if (!groupe.contains(e.target)) basculer(ouvrirLogiciels, groupe, false);
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  if (groupe.classList.contains('ouvert')) {
    basculer(ouvrirLogiciels, groupe, false);
    ouvrirLogiciels.focus();
  } else if (menu.classList.contains('ouvert')) {
    boutonMenu.click();
    boutonMenu.focus();
  }
});

// Accueil : choisir sa situation montre le logiciel correspondant.
document.querySelectorAll('[data-choix]').forEach((bloc) => {
  const boutons = [...bloc.querySelectorAll('.choix-liste button')];
  boutons.forEach((bouton) => bouton.addEventListener('click', () => {
    boutons.forEach((b) => {
      const actif = b === bouton;
      b.setAttribute('aria-pressed', String(actif));
      document.getElementById(b.getAttribute('aria-controls')).hidden = !actif;
    });
  }));
});

// Vidéos : elles se lancent à l'écran, sauf si la personne limite les animations ou les données.
const videos = document.querySelectorAll('[data-lecture]');
if (videos.length && !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData) {
  const oeil = new IntersectionObserver((vues) => vues.forEach(({ isIntersecting, target }) => {
    if (isIntersecting && !target.dataset.vue) {
      target.dataset.vue = '1';
      target.play().catch(() => {});
    } else if (!isIntersecting) target.pause();
  }), { threshold: 0.5 });
  videos.forEach((v) => oeil.observe(v));
}

// Captures : agrandir sans quitter la page.
const liens = document.querySelectorAll('[data-agrandir]');
if (liens.length && 'showModal' in HTMLDialogElement.prototype) {
  const vue = document.createElement('dialog');
  vue.className = 'loupe';
  vue.innerHTML = '<button type="button" class="bouton bouton-petit">Fermer</button><img alt="">';
  document.body.append(vue);
  vue.addEventListener('click', (e) => { if (e.target.tagName !== 'IMG') vue.close(); });
  liens.forEach((lien) => lien.addEventListener('click', (e) => {
    e.preventDefault();
    const image = vue.querySelector('img');
    image.src = lien.href;
    image.alt = lien.querySelector('img').alt;
    vue.showModal();
  }));
}

// Contact : le message s'ouvre dans WhatsApp, prêt à envoyer.
const formulaire = document.querySelector('[data-message]');
if (formulaire) {
  const sujet = new URLSearchParams(location.search).get('sujet');
  if ([...formulaire.sujet.options].some((o) => o.value === sujet)) formulaire.sujet.value = sujet;
  formulaire.addEventListener('submit', (e) => {
    e.preventDefault();
    const objet = formulaire.sujet.selectedOptions[0].text;
    const texte = `Bonjour VolcanoTech,\n\nSujet : ${objet}\n${formulaire.message.value.trim()}\n\n${formulaire.nom.value.trim()}`;
    window.open(`${formulaire.dataset.message}?text=${encodeURIComponent(texte)}`, '_blank', 'noopener');
  });
}

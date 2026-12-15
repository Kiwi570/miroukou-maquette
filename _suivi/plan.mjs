// Écrit plan-images.json (racine du projet) et donnees/produits.json à partir d'une liste lisible.
// node _suivi/plan.mjs
import fs from 'node:fs';
const a = JSON.parse(fs.readFileSync('recu/analyse.json', 'utf8'));
const f = (n) => 'recu/' + a.images[n - 1].fichier;
const plan = [];
const img = (o) => plan.push(o);

// Marque et labels
img({ source: f(1), nom: 'logo', role: 'logo', alt: 'Miroukou, papeterie design et illustrations' });
img({ source: f(7), nom: 'label-imprimvert', role: 'logo-client', alt: "Label Imprim'vert" });
img({ source: f(6), nom: 'label-marque-alsace', role: 'logo-client', alt: 'Marque Alsace' });
img({ source: f(10), nom: 'label-artisan', role: 'logo-client', alt: 'Label Artisan' });

// Accueil : le moment (couvertures des grands carnets)
const couv = [
  [145, 'couverture-renard', 'Couverture du grand carnet Renard : un renard roux assis, collection Esprit Art Nouveau'],
  [143, 'couverture-chouette', 'Couverture du grand carnet Chouette : une chouette aux ailes rouges et vertes sur fond vert d\'eau'],
  [146, 'couverture-seiches', 'Couverture du grand carnet Seiches : trois seiches dorées sur fond bleu nuit, « Être libre »'],
  [148, 'couverture-poissons', 'Couverture du grand carnet Poissons : des rangées de poissons bleus, « Nager en plein bonheur »'],
];
for (const [n, nom, alt] of couv) img({ source: f(n), nom, role: 'produit', ratio: '1:1', largeurs: [640, 1080], cadrage: [50, 50], alt, beaute: 4 });

// Accueil : collections (dessins)
img({ source: f(170), nom: 'dessin-lion', role: 'galerie', ratio: '1:1', cadrage: [50, 50], alt: 'Dessin du lion de feu, collection Esprit Art Nouveau', beaute: 4 });
img({ source: f(155), nom: 'dessin-tortue', role: 'galerie', ratio: '1:1', cadrage: [50, 50], alt: 'Dessin de la tortue de mer, « Partir à l\'aventure »', beaute: 4 });
img({ source: f(162), nom: 'dessin-mesange', role: 'galerie', ratio: '1:1', cadrage: [50, 50], alt: 'Dessin de la mésange bleue sur fond rouge corail', beaute: 5 });
img({ source: f(59), nom: 'badge-persan', role: 'galerie', ratio: '1:1', cadrage: [50, 50], alt: 'Badge du Trombinoscope : un chat persan noir et blanc sur fond vert', beaute: 4 });
img({ source: f(53), nom: 'dessin-miroukou-fleurs', role: 'galerie', ratio: '1:1', cadrage: [50, 45], alt: 'Miroukou, le chat blanc, assis sur une palissade parmi des fleurs roses', beaute: 4 });
img({ source: f(166), nom: 'dessin-maison-cigognes', role: 'galerie', ratio: '1:1', cadrage: [50, 50], alt: 'Dessin d\'une maison alsacienne bleue à colombages avec un nid de cigognes', beaute: 4 });

// Fabrication
img({ source: f(239), nom: 'vernis-gros-plan', role: 'galerie', ratio: '4:3', cadrage: [45, 55], alt: 'Gros plan du vernis en relief : les cœurs et le nom Miroukou brillent sur la couverture mate du cahier', beaute: 4 });
img({ source: f(133), nom: 'carnet-ouvert-chouette', role: 'galerie', ratio: '3:2', alt: 'Grand carnet Chouette ouvert à plat, la reliure et le dos imprimé', beaute: 3 });

// Séverine et Miroukou
img({ source: f(50), nom: 'miroukou-photo', role: 'ouverture', mobile: '4:5', cadrage: [50, 45], alt: 'Miroukou, la chatte blanche de Séverine, blottie dans une couverture bleu nuit', beaute: 5 });
img({ source: f(50), nom: 'miroukou-carre', role: 'galerie', ratio: '1:1', largeurs: [640, 1080, 1500], cadrage: [50, 50], alt: 'Miroukou, la chatte blanche de Séverine, les yeux mi-clos dans une couverture bleu nuit', beaute: 5 });
img({ source: f(52), nom: 'severine-portrait', role: 'portrait', ratio: '1:1', cadrage: [50, 45], alt: 'Séverine Vos, l\'illustratrice, avec des moustaches de chat dessinées', beaute: 4 });


// Sur mesure et pros
img({ source: f(193), nom: 'badge-dos', role: 'produit', ratio: '1:1', largeurs: [320, 640], cadrage: [50, 50], alt: 'Dos d\'un badge en métal avec son épingle', beaute: 4 });
img({ source: f(161), nom: 'dessin-cerf-volant', role: 'galerie', ratio: '1:1', cadrage: [40, 50], alt: 'Dessin d\'un garçon qui court avec un cerf-volant turquoise et une traîne de cœurs', beaute: 4 });
img({ source: f(168), nom: 'dessin-coeurs', role: 'galerie', ratio: '1:1', cadrage: [50, 50], alt: 'Dessin d\'une fille en pull rouge qui danse au milieu de petits cœurs', beaute: 4 });
img({ source: f(180), nom: 'fable-chat', role: 'galerie', ratio: '2:3', largeurs: [480, 700], cadrage: [50, 50], alt: 'Illustration en noir et blanc d\'un chat noir sous une fenêtre où regarde un chat tigré', beaute: 4 });
img({ source: f(181), nom: 'fable-chiens', role: 'galerie', ratio: '2:3', largeurs: [480, 700], cadrage: [50, 50], alt: 'Illustration en noir et blanc de chiens et d\'os : bouledogue, bull terrier, chihuahua et basset', beaute: 4 });
img({ source: 'recu/derive/nina-velours.jpg', nom: 'nina-velours', role: 'galerie', ratio: '2:1', largeurs: [640, 1280, 1700], cadrage: [50, 50], alt: 'Nina et Velours : deux chiens dessinés pour deux associations, sur fonds bleu et rose', beaute: 4 });
img({ source: f(175), nom: 'proman-dessin', role: 'galerie', ratio: '3:4', cadrage: [50, 50], alt: 'Illustration épurée de l\'homme au travail pour l\'agence PROMAN Strasbourg', beaute: 4 });
img({ source: f(178), nom: 'proman-carnet', role: 'galerie', ratio: '3:4', cadrage: [50, 45], alt: 'Les carnets A6 PROMAN offerts en cadeaux d\'entreprise', beaute: 3 });
img({ source: f(177), nom: 'piton-logo', role: 'logo-client', alt: 'Logotype créé pour Christophe Piton Coaching' });
img({ source: f(232), nom: 'humains-nous-pages', role: 'galerie', ratio: '1:1', cadrage: [50, 50], alt: 'Pages du livre « Les humains et nous » avec une illustration en noir et blanc', beaute: 4 });
img({ source: f(24), nom: 'humains-nous-couverture', role: 'produit', ratio: '4:3', alt: 'Couverture du livre de fables « Les humains et nous »', beaute: 3 });
img({ source: f(184), nom: 'offre-10', role: 'carte-service', ratio: '4:3', cadrage: [50, 68], alt: 'Sélection de l\'offre à 10 € : carte postale, cahier et enveloppe', beaute: 3 });
img({ source: f(185), nom: 'offre-17', role: 'carte-service', ratio: '4:3', cadrage: [50, 68], alt: 'Sélection de l\'offre à 17 € : cartes renard et tortue, carnet et notes', beaute: 3 });
img({ source: f(186), nom: 'offre-30', role: 'carte-service', ratio: '4:3', cadrage: [50, 68], alt: 'Sélection de l\'offre à 30 € : carnets, cartes et notes adhésives', beaute: 3 });
img({ source: f(238), nom: 'stand-expo', role: 'galerie', ratio: '16:9', alt: 'Le stand Miroukou en exposition-vente : cartes, carnets et badges sur une table', beaute: 3 });

// Boutique : produits (prix réels du site)
const P = [];
const p = (n, id, nom, prix, collection, type, extra = {}) => { P.push({ id, nom, prix, collection, type, image: 'p-' + id, ...extra }); img({ source: f(n), nom: 'p-' + id, role: 'produit', ratio: '1:1', largeurs: [320, 640], alt: extra.alt || nom, beaute: extra.beaute || 4 }); };
// Nouveautés et coffrets
p(21, 'coffret-noel-inedits', 'Coffret de Noël (avec des inédits)', 28.5, 'noel', 'coffrets', { avant: 31.5, alt: 'Coffret de Noël avec des inédits' });
p(20, 'coffret-noel-3', 'Coffret de Noël (3 articles)', 17, 'noel', 'coffrets', { alt: 'Coffret de Noël 3 articles' });
p(22, 'coffret-carre-notes', 'Coffret carré « Les notes adhésives »', 10, 'noel', 'coffrets', { alt: 'Coffret carré de notes adhésives' });
// Esprit Art Nouveau
p(128, 'grand-carnet-renard', 'Grand carnet Renard', 14, 'art-nouveau', 'carnets', { alt: 'Grand carnet Renard' });
p(127, 'grand-carnet-chouette', 'Grand carnet Chouette', 14, 'art-nouveau', 'carnets', { alt: 'Grand carnet Chouette' });
p(121, 'grand-carnet-chat', 'Grand carnet Chat', 14, 'art-nouveau', 'carnets', { alt: 'Grand carnet Chat, rose sur fond bleu nuit' });
p(129, 'petit-carnet-renard', 'Petit carnet Renard (100 pages)', 9.5, 'art-nouveau', 'carnets', { alt: 'Petit carnet Renard' });
p(130, 'petit-carnet-chouette', 'Petit carnet Chouette', 9.5, 'art-nouveau', 'carnets', { alt: 'Petit carnet Chouette' });
p(51, 'boite-5-renard', 'Boîte 5 articles Renard', 30, 'art-nouveau', 'coffrets', { alt: 'Boîte 5 articles Renard : carnets, notes, carte et autocollant' });
p(132, 'boite-5-chouette', 'Boîte 5 articles Chouette', 30, 'art-nouveau', 'coffrets', { alt: 'Boîte 5 articles Chouette' });
p(122, 'boite-4-chat', 'Boîte 4 articles Chat', 26.5, 'art-nouveau', 'coffrets', { alt: 'Boîte 4 articles Chat' });
p(124, 'notes-fleur-sauvage', 'Notes adhésives Fleur sauvage (100 feuilles)', 4, 'art-nouveau', 'notes', { alt: 'Bloc de notes adhésives Fleur sauvage', beaute: 3 });
p(123, 'cartes-art-nouveau', 'Lot de 3 cartes postales (chat, renard, chouette)', 3, 'art-nouveau', 'cartes', { avant: 4, alt: 'Lot de trois cartes postales Esprit Art Nouveau' });
p(29, 'bo-renard', 'Boucles d\'oreilles Renard', 12, 'art-nouveau', 'bijoux', { alt: 'Boucles d\'oreilles Renard' });
p(27, 'bo-chouette', 'Boucles d\'oreilles Chouette', 12, 'art-nouveau', 'bijoux', { alt: 'Boucles d\'oreilles Chouette' });
p(34, 'bo-lion', 'Boucles d\'oreilles Tête de lion', 12, 'art-nouveau', 'bijoux', { alt: 'Boucles d\'oreilles Tête de lion' });
p(209, 'autocollant-renard', 'Autocollant rond Renard', 2.5, 'art-nouveau', 'papeterie', { alt: 'Autocollant rond Renard' });
// Mer
p(101, 'grand-carnet-seiches', 'Grand carnet Seiches', 14, 'mer', 'carnets', { alt: 'Grand carnet Seiches, bleu nuit, « Être libre »' });
p(104, 'grand-carnet-poissons', 'Grand carnet Poissons', 14, 'mer', 'carnets', { alt: 'Grand carnet Poissons, « Nager en plein bonheur »' });
p(105, 'petit-carnet-poissons', 'Petit carnet Poissons', 9.5, 'mer', 'carnets', { alt: 'Petit carnet Poissons' });
p(107, 'cahier-raie-manta', 'Cahier Raie Manta', 8.5, 'mer', 'cahiers', { alt: 'Cahier Raie Manta, « Ouvrir la voie »' });
p(102, 'boite-4-seiches', 'Boîte 4 articles Seiches', 26.5, 'mer', 'coffrets', { alt: 'Boîte 4 articles Seiches' });
p(106, 'boite-4-poissons', 'Boîte 4 articles Poissons', 26.5, 'mer', 'coffrets', { alt: 'Boîte 4 articles Poissons' });
p(204, 'pochette-mouette', 'Pochette 3 articles Mouette', 15, 'mer', 'coffrets', { alt: 'Pochette Mouette, « Réaliser ses rêves », éléments vernis en relief' });
p(103, 'notes-pieuvre', 'Notes adhésives Pieuvre', 4, 'mer', 'notes', { alt: 'Bloc de notes adhésives Pieuvre, « Carpe Diem »' });
p(108, 'carte-tortue', 'Carte postale vernie Tortue de mer', 3, 'mer', 'cartes', { alt: 'Carte postale vernie Tortue de mer, « Partir à l\'aventure »' });
p(111, 'carte-mouettes', 'Carte postale vernie Mouettes', 3, 'mer', 'cartes', { alt: 'Carte postale vernie Mouettes' });
p(116, 'bo-seiches', 'Boucles d\'oreilles Seiches', 12, 'mer', 'bijoux', { alt: 'Boucles d\'oreilles Seiches' });
p(113, 'bo-tortue', 'Boucles d\'oreilles Tortue de mer', 12, 'mer', 'bijoux', { alt: 'Boucles d\'oreilles Tortue de mer' });
// Oiseaux
p(79, 'petit-carnet-grive', 'Petit carnet Grive musicienne', 9.5, 'oiseaux', 'carnets', { alt: 'Petit carnet Grive musicienne, rose' });
p(83, 'cahier-mesange', 'Cahier Mésange bleue', 8.5, 'oiseaux', 'cahiers', { alt: 'Cahier Mésange bleue, rouge corail' });
p(95, 'cahier-rouge-gorge', 'Cahier Rouge-gorge', 8.5, 'oiseaux', 'cahiers', { alt: 'Cahier Rouge-gorge, turquoise' });
p(84, 'cahier-cigogne', 'Cahier Cigogne (fin de série)', 8.5, 'oiseaux', 'cahiers', { alt: 'Cahier Cigogne, bleu' });
p(12, 'notes-cigogne', 'Notes adhésives Cigogne Alsace', 4, 'oiseaux', 'notes', { alt: 'Notes adhésives Cigogne Alsace', beaute: 3 });
p(82, 'cartes-oiseaux', 'Lot de 3 cartes postales Oiseaux', 7.5, 'oiseaux', 'cartes', { alt: 'Lot de trois cartes Oiseaux : cigogne, troglodyte, grimpereau' });
p(89, 'carte-grimpereau', 'Carte postale vernie Grimpereau', 3, 'oiseaux', 'cartes', { alt: 'Carte postale vernie Grimpereau' });
p(90, 'carte-troglodyte', 'Carte postale vernie Troglodyte', 3, 'oiseaux', 'cartes', { alt: 'Carte postale vernie Troglodyte mignon' });
p(96, 'planche-hibou', 'Planche à colorier Hibou Grand Duc (édition limitée)', 9, 'oiseaux', 'papeterie', { alt: 'Planche à colorier Hibou Grand Duc', beaute: 3 });
p(30, 'bo-mesange', 'Boucles d\'oreilles Mésange', 12, 'oiseaux', 'bijoux', { alt: 'Boucles d\'oreilles Mésange' });
p(80, 'bo-rouge-gorge', 'Boucles d\'oreilles Rouge-gorge', 12, 'oiseaux', 'bijoux', { alt: 'Boucles d\'oreilles Rouge-gorge' });
p(81, 'bo-troglodyte', 'Boucles d\'oreilles Troglodyte mignon', 15, 'oiseaux', 'bijoux', { rupture: true, alt: 'Boucles d\'oreilles Troglodyte mignon' });
// Trombinoscope
p(65, 'badge-siamois', 'Badge Siamois', 3, 'trombinoscope', 'badges', { alt: 'Badge Siamois' });
p(67, 'badge-shiba', 'Badge Shiba', 3, 'trombinoscope', 'badges', { alt: 'Badge Shiba' });
p(68, 'badge-teckel', 'Badge Teckel', 3, 'trombinoscope', 'badges', { alt: 'Badge Teckel' });
p(61, 'badge-labrador', 'Badge Labrador', 3, 'trombinoscope', 'badges', { alt: 'Badge Labrador' });
p(62, 'badge-chat-noir', 'Badge Chat noir', 3, 'trombinoscope', 'badges', { alt: 'Badge Chat noir' });
p(63, 'badge-chartreux', 'Badge Chartreux', 3, 'trombinoscope', 'badges', { alt: 'Badge Chartreux' });
p(60, 'badge-ecaille', 'Badge Écaille de tortue', 3, 'trombinoscope', 'badges', { alt: 'Badge Écaille de tortue' });
p(69, 'broches-minous', 'Série de 4 broches « Les Minous »', 10, 'trombinoscope', 'badges', { alt: 'Série de quatre broches Les Minous' });
p(70, 'broches-toutous', 'Série de 4 broches « Les toutous »', 10, 'trombinoscope', 'badges', { alt: 'Série de quatre broches Les toutous' });
p(73, 'duo-basset', 'Duo boucles d\'oreilles et badge Basset', 15, 'trombinoscope', 'bijoux', { alt: 'Duo boucles d\'oreilles et badge Basset' });
p(75, 'duo-bouledogue', 'Duo boucles d\'oreilles et badge Bouledogue', 15, 'trombinoscope', 'bijoux', { alt: 'Duo boucles d\'oreilles et badge Bouledogue' });
p(207, 'petit-carnet-minous', 'Petit carnet « Les minous »', 9.5, 'trombinoscope', 'carnets', { alt: 'Petit carnet Les minous' });
p(28, 'bo-teckel', 'Boucles d\'oreilles Chien teckel', 12, 'trombinoscope', 'bijoux', { rupture: true, alt: 'Boucles d\'oreilles Chien teckel' });
// Miroukou
p(54, 'cahier-miroukou', 'Cahier chat Miroukou', 8.5, 'miroukou', 'cahiers', { alt: 'Cahier chat Miroukou' });
p(56, 'marque-page-miroukou', 'Marque-page chat Miroukou', 2.5, 'miroukou', 'papeterie', { alt: 'Marque-page recto verso chat Miroukou' });
p(55, 'bo-miroukou', 'Boucles d\'oreilles chat Miroukou', 12, 'miroukou', 'bijoux', { alt: 'Boucles d\'oreilles chat Miroukou' });
// Hors collection
p(19, 'stylo', 'Stylo Miroukou', 2, 'hors', 'papeterie', { alt: 'Stylos Miroukou de plusieurs couleurs' });
p(24, 'livre-humains', 'Livre « Les humains et nous »', 12, 'hors', 'livre', { alt: 'Livre de fables Les humains et nous', beaute: 3 });

// v3 : l'atelier en images (étapes, points de vente) et Séverine dessinée
img({ source: 'recu/derive/trait-oiseau.jpg', nom: 'trait-oiseau', role: 'galerie', ratio: '4:3', largeurs: [480, 800], cadrage: [50, 50], alt: 'Le trait d\'un oiseau sur une branche fleurie, avant la couleur', beaute: 3 });
img({ source: 'recu/bons-tirer-miroukou.jpg', nom: 'bons-a-tirer', role: 'galerie', ratio: '4:3', largeurs: [480, 700], cadrage: [50, 38], alt: 'Bons à tirer des cartes Oiseaux : cigognes et rouge-gorge sur des feuilles imprimées', beaute: 3 });
img({ source: 'recu/dessins-miroukou-severine.jpg', nom: 'severine-miroukou-dessin', role: 'galerie', ratio: '2:1', largeurs: [480, 880], cadrage: [50, 50], alt: 'Miroukou et Séverine, dessinées par Séverine', beaute: 4 });
img({ source: 'recu/severine-miroukou.jpg', nom: 'severine-avatar', role: 'portrait', ratio: '1:1', largeurs: [160, 320], cadrage: [50, 50], alt: 'Séverine, dessinée par elle-même', beaute: 4 });
const boutiques = [
  ['midori', 'La boutique Midori, Art Japonais, à Strasbourg : étagères de céramiques et de papeterie'],
  ['office-strasbourg', 'La façade de l\'Office de Tourisme de Strasbourg, place de la Cathédrale'],
  ['totem', 'La vitrine de la Librairie Totem, rue Principale à Schiltigheim'],
  ['thomas', 'L\'atelier de Thomas à Schiltigheim : un mur d\'objets, de cadres et de coussins'],
  ['sundgau', 'L\'intérieur de l\'Office du tourisme du Sundgau à Altkirch'],
  ['creastore', 'Créastore à Colombey-les-Belles : une grande halle aux poutres apparentes'],
  ['regards-nature', 'La boutique Regards Nature du Jardin Botanique de Liège : livres et papeterie'],
  ['soleil', 'La vitrine de 1 2 3 Soleil à Antibes, décorée de cœurs'],
];
for (const [n, alt] of boutiques) img({ source: `recu/boutiques/${n}.jpg`, nom: `boutique-${n}`, role: 'galerie', ratio: '4:3', largeurs: [360, 520], cadrage: [50, 50], alt, beaute: 3 });

// Images générées (ambiances sans dessin ni produit)
img({ source: 'recu/grok/bureau-nuit.jpg', source_mobile: 'recu/grok/bureau-nuit-mobile.jpg', nom: 'grok/bureau-nuit', role: 'ouverture', mobile: true, page: 'index', emplacement: 'Accueil · fond du moment (le carnet sous la lampe)', priorite: 'Conseillée', zone_texte: 'gauche', beaute: 4,
  alt: 'Bureau d\'illustratrice la nuit : tapis de feutre bleu, crayons et papier vierge sous une lampe',
  consigne_scene: 'Top-down view of an illustrator\'s desk at night: a deep blue-grey wool felt desk mat covering the whole frame, a few sharpened coloured pencils lying along the bottom edge, a soft white eraser and a folded sheet of blank recycled paper in the top right corner, the rest of the frame completely empty felt, a warm pool of light from a desk lamp outside the frame at the top left, the rest falling into soft darkness' });
img({ source: 'recu/grok/table-atelier.jpg', nom: 'grok/table-atelier', role: 'section-fond', page: 'atelier', emplacement: 'L\'atelier · fond de « De la feuille au carnet »', priorite: 'Conseillée', zone_texte: 'droite', beaute: 4,
  alt: 'Table d\'atelier en bois clair : feuilles de papier recyclé vierges, crayons et chutes de papier',
  scene: 'stacks of blank recycled paper sheets with visible fibres, two sharpened graphite pencils, a steel ruler, a few paper offcuts and a small pot of pencils on pale oak, the right half of the frame left empty' });
img({ source: 'recu/grok/carnet-croquis.jpg', nom: 'grok/carnet-croquis', role: 'carte-service', page: 'sur-mesure', emplacement: 'Sur mesure · « Comment ça se passe »', priorite: 'Conseillée', beaute: 4,
  alt: 'Carnet de croquis ouvert sur une page vierge, un crayon posé dans la reliure',
  consigne_scene: 'An open sketchbook with thick blank cream pages lying on a pale oak table, a graphite pencil resting in the gutter, a few eraser crumbs, soft window light from the left, gentle shadows, nothing drawn or written on the pages' });
img({ source: 'recu/grok/enveloppes.jpg', source_mobile: 'recu/grok/enveloppes-mobile.jpg', nom: 'grok/enveloppes', role: 'ouverture', mobile: true, page: 'contact', emplacement: 'Contact · ouverture', priorite: 'Conseillée', zone_texte: 'gauche', beaute: 4,
  alt: 'Enveloppes kraft et cartes de correspondance vierges éventaillées sur du lin',
  consigne_scene: 'Blank kraft envelopes and blank off-white correspondence cards fanned out on natural linen, a small spool of red cotton thread, soft morning light from the right, the left half of the frame kept as calm empty linen, nothing written or printed anywhere' });
img({ source: 'recu/grok/papier-froisse.jpg', nom: 'grok/papier-froisse', role: '404', page: '404', emplacement: '404 · en tête de page', priorite: 'Conseillée', zone_texte: 'gauche', beaute: 4,
  alt: 'Une boule de papier vierge froissée sur un bureau clair',
  consigne_scene: 'A single crumpled ball of blank white recycled paper resting on a pale oak desk, soft side light from the right, long gentle shadow, a gentle touch of humour, the left half of the frame empty, nothing else' });

fs.writeFileSync('plan-images.json', JSON.stringify(plan, null, 1));
fs.mkdirSync('donnees', { recursive: true });
fs.writeFileSync('donnees/produits.json', JSON.stringify(P, null, 1));
console.log(plan.length, 'images,', P.length, 'produits');

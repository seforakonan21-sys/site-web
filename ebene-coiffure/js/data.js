const IMG = {
  boxParting: 'images/box-braids-parting.jpg',
  boxMainParting: 'images/box-braids-main-parting.jpg',
  boxCurlyEnds: 'images/box-braids-curly-ends.jpg',
  boxCloseup: 'images/box-braids-closeup.jpg',
  bohoCopper: 'images/boho-braids-copper.jpg',
  bohoBlonde: 'images/boho-braids-blonde.webp',
  twistsBuns: 'images/twists-buns.png',
  cornrowsSpiral: 'images/cornrows-spiral.jpg',
  cornrowsStraight: 'images/cornrows-straight.jpg',
  cornrowsSleek: 'images/cornrows-sleek.webp',
  cornrowsFeedin: 'images/cornrows-feedin.jpg',
  tissageClosure: 'images/tissage-boucle-closure.jpg',
  tissageFrontal: 'images/tissage-boucle-frontal.jpg',
  afroFleur: 'images/afro-fleur.webp',
};

const SERVICE_CATEGORIES = [
  { id: 'box', label: 'Box braids' },
  { id: 'knotless', label: 'Knotless' },
  { id: 'twists', label: 'Vanilles & twists' },
  { id: 'cornrows', label: 'Tresse sans rajouts' },
  { id: 'tissage', label: 'Tissage & perruques' },
  { id: 'boho', label: 'Boho braids' },
  { id: 'nattes', label: 'Nattes avec rajouts' },
];

const SERVICES = [
  { id: 's1', cat: 'box', name: 'Box braids medium mi-dos', desc: 'Supplément pour cheveux volumineux. 2 à 3 paquets de mèches.', duration: '3h à 4h', price: 20000, img: IMG.boxMainParting },
  { id: 's2', cat: 'box', name: 'Box braids medium bas du dos', desc: 'Pour cheveux volumineux, longueur généreuse.', duration: '4h à 5h', price: 25000, img: IMG.boxCurlyEnds },
  { id: 's3', cat: 'knotless', name: 'Knotless smedium longueur mi-dos', desc: 'Supplément pour cheveux avec du volume. 3 paquets de mèches pré-tirés.', duration: '4h à 5h', price: 28000, img: IMG.boxParting },
  { id: 's4', cat: 'knotless', name: 'Knotless médium bas du dos', desc: 'Supplément pour cheveux volumineux.', duration: '5h à 6h', price: 30000, img: IMG.boxCloseup },
  { id: 's5', cat: 'knotless', name: 'Knotless extra large longueur bas du dos', desc: "Pour les cheveux avec beaucoup de volume, l'extra large je fais...", duration: '3h à 4h', price: 22000, img: IMG.boxCurlyEnds },
  { id: 's6', cat: 'twists', name: 'Micro-twists / départ locs', desc: 'Se font uniquement sur les cheveux naturels (afros).', duration: '5h à 6h', price: 32000, img: IMG.twistsBuns },
  { id: 's7', cat: 'twists', name: 'Micro-tresses / départ locs', desc: 'Se font sur les cheveux naturels ou défrisés.', duration: '5h à 6h', price: 32000, img: IMG.afroFleur },
  { id: 's8', cat: 'cornrows', name: 'Tresse sans rajouts (cornrows)', desc: "Tresses collées, sans rajout, pour un rendu naturel.", duration: '1h30', price: 8000, img: IMG.cornrowsFeedin },
  { id: 's9', cat: 'tissage', name: 'Pose de tissage', desc: 'Pour les tissages ouverts (raie de milieu ou de côté).', duration: '2h30', price: 18000, img: IMG.tissageClosure },
  { id: 's10', cat: 'tissage', name: 'Pose de perruque lace', desc: 'Pose lace naturelle, coloration assortie sur demande.', duration: '2h', price: 22000, img: IMG.tissageFrontal },
  { id: 's11', cat: 'boho', name: 'Boho braids longueur mi-dos', desc: 'Boucles bohèmes, effet volumineux et romantique.', duration: '4h30', price: 24000, img: IMG.bohoCopper },
  { id: 's12', cat: 'boho', name: 'Boho braids longueur bas du dos', desc: 'Beaucoup de volume, longueur généreuse.', duration: '5h30', price: 28000, img: IMG.bohoBlonde },
  { id: 's13', cat: 'nattes', name: 'Nattes collées / twists', desc: 'Pour porter les perruques ou tissages par-dessus.', duration: '1h', price: 6000, img: IMG.cornrowsSpiral },
  { id: 's14', cat: 'nattes', name: 'Soin hydratation profonde', desc: "Bain d'huile et masque protéiné, routine capillaire.", duration: '1h', price: 9000, img: IMG.cornrowsStraight },
];

const CATEGORIES = [
  { id: 'all', label: 'Tout' },
  { id: 'soins', label: 'Soins capillaires' },
  { id: 'huiles', label: 'Huiles & beurres' },
  { id: 'coiffants', label: 'Coiffants' },
  { id: 'accessoires', label: 'Accessoires' },
  { id: 'perruques', label: 'Perruques & tissages' },
];

const PRODUCT_IMG = {
  soins: 'images/i.jpg',
  soin: 'images/1 (7).jpg',
  huiles: 'images/1 (8).jpg',
  huile: 'images/1 (9).jpg',
  huil: 'images/1 (10).jpg',
  coiffants: 'images/1 (11).jpg',
  coiffant: 'images/1 (12).jpg',
  accessoires: 'images/1 (13).jpg',
  accessoire: 'images/1 (14).jpg',
  accessoir: 'images/1 (6).jpg',
  perruques: 'images/1 (15).jpg',
  perruque: 'images/1 (16).jpg',
  
  
};

const PRODUCTS = [
  { id: 'p1', cat: 'soins', name: 'Shampoing hydratant Coco', price: 5000, img: PRODUCT_IMG.soins },
  { id: 'p2', cat: 'soins', name: 'Masque réparateur profond', price: 8000, img: PRODUCT_IMG.soin },
  { id: 'p3', cat: 'huiles', name: 'Beurre de karité', price: 3500, img: PRODUCT_IMG.huiles },
  { id: 'p4', cat: 'huiles', name: 'Huile de ricin noir jamaïcain', price: 9000, img: PRODUCT_IMG.huile },
  { id: 'p5', cat: 'huiles', name: 'Sérum pousse & fortifiant', price: 10000, img: PRODUCT_IMG.huil },
  { id: 'p6', cat: 'coiffants', name: 'Crème définition boucles', price: 5000, img: PRODUCT_IMG.coiffants },
  { id: 'p7', cat: 'coiffants', name: 'Gel edge control fixation', price: 7000, img: PRODUCT_IMG.coiffant },
  { id: 'p8', cat: 'accessoires', name: 'Bonnet ', price: 1500, img: PRODUCT_IMG.accessoires },
  { id: 'p9', cat: 'accessoires', name: 'Peigne afro lissante chauffante', price: 18000, img: PRODUCT_IMG.accessoire },
  { id: 'p10', cat: 'accessoires', name: "Kit 2en 1 entretien et pose de perruque", price: 6000, img: PRODUCT_IMG.accessoir },
  { id: 'p11', cat: 'perruques', name: 'Perruque naturelle', price: 19000, img: PRODUCT_IMG.perruques },
  { id: 'p12', cat: 'perruques', name: 'Tissage brésilien', price: 45000, img: PRODUCT_IMG.perruque },
];

const STYLISTS = [
  { id: 'st1', name: 'Aïcha K.', role: 'Spécialiste tresses & nattes' },
  { id: 'st2', name: 'Fatou D.', role: 'Coloriste & lissage' },
  { id: 'st3', name: 'Marie-Rose T.', role: 'Perruques & tissages' },
  { id: 'st4', name: 'Sans préférence', role: "L'équipe choisit pour vous" },
];

const GALLERY_IMAGES = [
  IMG.boxMainParting, IMG.cornrowsFeedin, IMG.boxParting, IMG.twistsBuns, IMG.boxCloseup,
  IMG.bohoCopper, IMG.tissageClosure, IMG.cornrowsSpiral, IMG.bohoBlonde, IMG.afroFleur,
  IMG.cornrowsStraight, IMG.boxCurlyEnds,
];

function money(n){ return n.toLocaleString('fr-FR').replace(/,/g,' ') + ' FCFA'; }

/* Avis clients : le bloc « Ils en parlent » n'apparaît que lorsque la liste contient au moins un avis (accueil : tous les avis ;
   page d'un projet : les avis rattachés à ce projet par leur champ `project`).
   - Chaque avis : le texte exact tel que publié (rien de réécrit), le nom affiché par la plateforme, le mois, la source.
   - Un nouvel avis Google : le recopier ici depuis la fiche (Google Maps, onglet Avis, « Plus » pour le texte entier).
   Aucune note n'est balisée dans les données structurées : Google ne tient pas compte des avis qu'un site publie sur sa propre
   entreprise, et ce balisage peut être pénalisé. Les étoiles ne sont donc affichées qu'en texte, à partir de ces données réelles. */

/* GOOGLE_CID : l'identifiant de la fiche dans Google Maps (liens « ?cid= »). C'est la forme décimale de l'identifiant hexadécimal
   visible dans l'adresse de la fiche (…!1s0x47e6955172f1b003:0x2295995b631a6362…). À ne pas confondre avec l'identifiant interne
   du gestionnaire de fiches (3272981193740455660), qui ne mène à rien dans Maps. */
export const GOOGLE_CID = '2492066586603184994';
/* GOOGLE_WRITE_REVIEW_URL : le lien court « Demander des avis » de la fiche, qui ouvre directement la fenêtre de notation. */
export const GOOGLE_WRITE_REVIEW_URL = 'https://g.page/r/CWJjGmNbmZUiEBM/review';

export interface Review {
  author: string;
  /** Texte exact ; \n pour un retour à la ligne, \n\n entre deux paragraphes */
  text: string;
  /** Date de l'avis, en toutes lettres (ex. « mai 2026 ») */
  date: string;
  /** Note de 1 à 5 */
  rating: number;
  source: 'Google' | 'Malt' | 'Graphiste.com' | 'Fiverr' | 'Client';
  /** Projet concerné (slug de la page projet), pour l'afficher aussi sur l'étude de cas */
  project?: string;
}

export const reviews: Review[] = [
  {
    author: 'Pereira Vaz Bruno',
    text:
      "Un processus beaucoup plus enrichissant qu'avec une Intelligence Artificielle !!\n\n" +
      'Je suis un entrepreneur, cuisinier à domicile, en Service à la personne, et suis très satisfait du travail d’Antoine pour la création de mon site Le Cuistologue.\n\n' +
      "Je l'ai trouvé à l'écoute et patient face à mes demandes qui étaient parfois anarchiques, et il a su les traduire dans un site à l'esthétique moderne, chaleureux et professionnel.\n\n" +
      'Je retiens également la pertinence de ses divers conseils tout au long du projet, notamment en matière de stratégie de communication. Le résultat correspond vraiment à ce que j’avais en tête, et même mieux sur certains aspects.\n\n' +
      "J'ai choisi l'émotion et la créativité humaine contre l'artificiel, et j'en suis heureux. Je recommande donc son expertise !",
    date: 'novembre 2026',
    rating: 5,
    source: 'Google',
    project: 'le-cuistologue',
  },
];

export const googleReviewsUrl = GOOGLE_CID ? `https://www.google.com/maps?cid=${GOOGLE_CID}` : '';
export const googleWriteReviewUrl = GOOGLE_WRITE_REVIEW_URL;

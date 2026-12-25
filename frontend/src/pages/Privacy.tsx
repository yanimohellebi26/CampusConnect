import { usePageTitle } from '../ui/parts';
import { BarePage } from '../ui/Screens';

const ISSUES = 'https://github.com/yanimohellebi26/CampusConnect/issues';

export function Privacy() {
  usePageTitle('Données personnelles');
  return (
    <BarePage>
      <header className="pagetitle">
        <h1>Données personnelles</h1>
      </header>
      <div className="prose">
        <p>
          CampusConnect est un projet étudiant de Yani Mohellebi, qui est responsable de ces données. Il n’y a ni
          publicité, ni mesure d’audience, ni revente.
        </p>

        <h2>En visiteur</h2>
        <p>
          Aucun compte n’est créé. Vos essais restent dans le stockage de votre navigateur. «&nbsp;Quitter&nbsp;» les
          efface, sauf les offres gardées et le choix du thème. Le bouton «&nbsp;Rechercher&nbsp;» fait
          exception&nbsp;: votre demande est envoyée à Google Gemini, qui choisit les fiches à vous montrer. N’y écrivez
          rien de personnel.
        </p>

        <h2>Avec un compte</h2>
        <p>
          Le compte sert à publier, postuler, s’inscrire et écrire dans les salons. Le site enregistre pour cela&nbsp;:
        </p>
        <ul>
          <li>votre prénom, votre nom et votre adresse e‑mail&nbsp;;</li>
          <li>une empreinte de votre mot de passe, qui ne permet pas de le relire&nbsp;;</li>
          <li>ce que vous ajoutez au profil&nbsp;: formation, présentation, compétences&nbsp;;</li>
          <li>vos projets, événements, candidatures, inscriptions et messages&nbsp;;</li>
          <li>la date de création du compte et celle de la dernière connexion.</li>
        </ul>
        <p>
          Les autres membres voient votre nom, ce que vous publiez et vos messages. Une candidature n’est lue que par
          l’auteur du projet. Votre adresse e‑mail n’est montrée à personne.
        </p>
        <p>
          Quand un membre utilise «&nbsp;Rechercher&nbsp;», la recherche se fait par mots, dans son navigateur. Rien
          n’est envoyé à Gemini.
        </p>

        <h2>Connexion</h2>
        <p>
          Un cookie garde votre session ouverte sept jours. Il ne sert qu’à cela. Pour freiner les essais de mot de
          passe, le site garde une empreinte chiffrée de votre adresse IP. Elle est effacée à la première tentative de
          connexion, la vôtre ou celle d’un autre, qui a lieu plus d’une heure après.
        </p>

        <h2>Où elles sont</h2>
        <p>
          La base est hébergée par Neon à Francfort. Le site tourne chez Vercel, qui tient aussi ses propres journaux
          techniques.
        </p>

        <h2>Les corriger ou les effacer</h2>
        <p>
          Le nom et le profil se modifient dans «&nbsp;Profil&nbsp;». Au même endroit,
          «&nbsp;Supprimer mon compte&nbsp;» efface tout de suite le compte, vos projets, vos candidatures et vos
          messages. Sinon, ils sont gardés tant que le compte existe. L’adresse e‑mail ne peut pas encore être changée.
        </p>
        <p>
          Pour une question ou une autre demande, <a href={ISSUES}>écrivez sur GitHub</a>. Cette page est
          publique&nbsp;: n’y mettez pas votre adresse. Vous pouvez aussi saisir
          la <a href="https://www.cnil.fr/fr/plaintes">CNIL</a>.
        </p>
      </div>
    </BarePage>
  );
}

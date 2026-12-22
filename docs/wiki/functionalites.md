# Fonctionnalités détaillées

> Spécification du produit visé. Pour ce qui existe réellement, voir le tableau « Où en est le projet » du [README](../../readme.md).

Cette fiche synthétise les capacités principales de Campus Connect. Pour obtenir la spécification complète (flux, champs, règles métier), voir `docs/full-spec.md`.

## Module 1 — Profils & Identité numérique

### Objectifs principaux (M1)

- Centraliser l'identité académique et professionnelle de chaque étudiant.
- Offrir un contrôle fin de la visibilité de chaque information.
- Fournir des statistiques d'engagement (vues, téléchargements, réputation).

### Capacités clés (M1)

- Profil enrichi (données personnelles, parcours, expériences, compétences, documents).
- Visibilité granulaire par champ (public, campus, connexions, privé).
- Tableau de bord statistique (vues, téléchargements, contributions, réputation).

#### Exigences fonctionnelles (M1)

- Permettre l'import d'un CV PDF et la saisie manuelle des expériences avec catégorisation.
- Offrir un configurateur de visibilité par section (profil, expériences, compétences, documents).
- Calculer des statistiques agrégées par période (7 jours, 30 jours, cumul).
- Historiser les modifications de profil (audit minimal : date, champ, ancienne valeur, nouvelle valeur).

#### Règles métier (M1)

- Un compte étudiant ne peut être validé qu'après confirmation de l'adresse mail universitaire.
- Les documents marqués "privé" ne doivent jamais apparaître dans les exports portfolio/portfolio PDF.
- Les points de réputation se basent sur l'activité hebdomadaire (profil complet, ressources partagées, interactions salons).
- Le profil public nécessite un taux de complétion supérieur ou égal à 60 %.

#### Scénarios utilisateur (M1)

1. Étudiant complète son profil en suivant un checklist de complétion (progress bar, suggestions).
2. Étudiant ajuste la visibilité d'une expérience professionnelle pour la réserver à ses connexions.
3. Membre de l'administration consulte la statistique des profils complétés par promotion.

#### Backlog initial (M1)

1. Créer modèle de données `Profile`, `Experience`, `Education`, `Skill`, `Document` avec migrations Prisma.
2. Développer formulaire multi-étapes de création/édition de profil avec autosave.
3. Implémenter service de gestion de visibilité et middleware d'autorisation par champ.
4. Construire dashboard "Mes statistiques" avec graphiques (utiliser Chart.js côté front, endpoints `/profiles/{id}/stats`).
5. Écrire tests end-to-end (Cypress) couvrant création profil, modification visibilité, vérification accès restreint.

#### KPIs & monitoring (M1)

- Taux de complétion de profil (>70 % dans les 30 jours suivant inscription).
- Nombre de documents uploadés par semaine.
- Latence moyenne des mises à jour de profil (<500 ms côté API).
- Erreurs d'autorisation (doivent rester <1 % des requêtes profil).

## Module 2 — Portfolio auto-généré

### Objectifs principaux (M2)

- Générer automatiquement un portfolio professionnel à partir du profil.
- Offrir plusieurs thèmes personnalisables et un aperçu en direct.

### Capacités clés (M2)

- 5 thèmes professionnels (Modern, Creative, Minimal, Tech, Academic).
- Personnalisation (couleurs, sections, ordre, projets en vedette, mode sombre/clair).
- URL dédiée, export PDF, QR code, analytics (vues, temps moyen, provenance, clics).
- Portfolio interactif (formulaire de contact, lightbox, vidéos, smooth scrolling).

#### Exigences fonctionnelles (M2)

- Générer la page portfolio en statique (SSR/SSG) avec rafraîchissement automatique après mise à jour profil.
- Permettre la sélection d'un domaine personnalisé (ex : `prenom-nom.campus-connect.fr`).
- Proposer un éditeur de thème avec prévisualisation live (iframe ou composant preview).
- Exporter un PDF respectant les standards ATS (police, hiérarchie, métadonnées).

#### Règles métier (M2)

- Le portfolio ne doit afficher que les contenus marqués comme visibles pour "public" ou "portfolio".
- Les analytics ne comptabilisent qu'une visite unique par IP/24 heures.
- Les QR codes générés expirent après régénération du slug.

#### Scénarios utilisateur (M2)

1. Étudiant active son portfolio, choisit un thème et personnalise la palette.
2. Étudiant met en avant trois projets pour la section "Featured".
3. Recruteur externe consulte la page, télécharge le CV et envoie un message via formulaire de contact.

#### Backlog initial (M2)

1. Créer service de génération statique (Nuxt/Vite SSG) déclenché par webhook `profile.updated`.
2. Développer configurateur de thème (composants slider couleur, toggles sections, drag-and-drop ordre).
3. Intégrer un service d'export PDF (puppeteer) avec file d'attente pour éviter surcharge.
4. Mettre en place analytics portfolio (endpoint `/portfolio/{slug}/track`, dashboard côté étudiant).
5. Rédiger tests visuels (Percy/Chromatic) pour garantir cohérence des thèmes.

#### KPIs & monitoring (M2)

- Nombre de portfolios actifs.
- Temps moyen de génération (objectif < 10 s).
- Taux d'erreur export PDF.
- Taux de conversion formulaire de contact.

## Module 3 — Projets collaboratifs

### Objectifs principaux (M3)

- Publier, documenter et promouvoir les projets étudiants.
- Faciliter la recherche de collaborateurs et la synchronisation avec GitHub.

### Capacités clés (M3)

- Fiche projet complète (statut, catégorie, tags, médias, équipe, feuille de route).
- Intégration GitHub (OAuth, import repository, graphiques de contributions, langues).
- Snippets de code (éditeur syntaxique, tags, visibilité, upvotes, commentaires).
- Galerie multi-vues (grille, liste, timeline) avec filtres et tri avancés.

#### Exigences fonctionnelles (M3)

- Autoriser la création de projets par membres vérifiés, avec workflow brouillon → public.
- Synchroniser automatiquement README, stack technologique et contributeurs GitHub.
- Offrir un module "Recherche collaborateurs" avec champs compétences, engagement, nombre de places.
- Permettre dépôt de snippets multi-langages avec syntax highlighting et partage interne.

#### Règles métier (M3)

- Un projet public doit avoir au moins un collaborateur confirmé et un descriptif complet (>200 caractères).
- Les projets marqués "campus" ne sont visibles que par les comptes authentifiés du campus.
- Les snippets publics sont modérés automatiquement (détection contenu sensible, tokens API).

#### Scénarios utilisateur (M3)

1. Chef de projet crée une fiche, synchronise son repository GitHub et invite trois coéquipiers.
2. Étudiant consulte la galerie, filtre par "M2 IA" et postule à un projet recherchant "Machine Learning".
3. Professeur visualise le statut des projets tutorés et télécharge le rapport PDF associé.

#### Backlog initial (M3)

1. Implémenter modèles `Project`, `ProjectMember`, `ProjectTag`, `Snippet`.
2. Intégrer OAuth GitHub et tâches planifiées (cron) pour synchronisation des métadonnées.
3. Concevoir interface galerie avec modes grille/liste/timeline et filtres combinés.
4. Ajouter module de candidature avec workflow (postuler, accepter/refuser, messagerie interne).
5. Mettre en place modération automatique via service IA (ex : Perspective API ou règles custom).

#### KPIs & monitoring (M3)

- Nombre de projets actifs et taux de complétion des fiches.
- Nombre de collaborations concluantes (postulants acceptés vs refusés).
- Délai moyen de synchronisation GitHub (<15 min).
- Volume de snippets créés par semaine.

## Module 4 — Bibliothèque de ressources académiques

### Objectifs principaux (M4)

- Mutualiser examens, corrections, notes de cours et ressources externes.
- Offrir une expérience riche de consultation et d'annotation.

### Capacités clés (M4)

- Upload d'examens/corrections avec métadonnées complètes et modération.
- Visionneuse PDF intégrée (zoom, recherche, mode côte à côte, annotations).
- Notes collaboratives (formats multiples, Markdown, LaTeX, versioning, médias).
- Agrégation de ressources externes (MOOCs, articles, vidéos) avec système d'avis.

#### Exigences fonctionnelles (M4)

- Supporter l'upload multi-fichiers (examen + correction + annexes) avec prévisualisation.
- Offrir recherche plein texte (OCR quand nécessaire) et filtres combinables (matière, année, professeur, difficulté).
- Permettre annotations collaboratives sur PDF (highlight, commentaires threadés).
- Proposer recommandations "Les étudiants ont aussi consulté" basées sur comportement agrégé.

#### Règles métier (M4)

- Les examens récents (<6 mois) nécessitent validation manuel d'un professeur ou administrateur.
- Les documents protégés par droits d'auteur doivent être taggés et accessibles uniquement sur campus.
- Les contributions notées "officielles" ne peuvent être modifiées que par des profils autorisés.

#### Scénarios utilisateur (M4)

1. Étudiant télécharge un partiel avec correction proposée, ajoute des annotations et partage le lien à son groupe TD.
2. Professeur valide une correction officielle et publie une mise à jour avec errata.
3. Étudiant cherche "Algorithmes 2024" et trie par difficultés pour réviser en priorité.

#### Backlog initial (M4)

1. Créer pipeline d'upload (frontend drag & drop, backend storage S3, métadonnées DB).
2. Intégrer service d'OCR (Tesseract ou API tiers) avec queue asynchrone.
3. Développer visionneuse PDF custom (React-PDF) avec annotation collaborative (yjs/Liveblocks).
4. Implémenter moteur de recommandation simple (collaborative filtering basé sur consultations).
5. Prévoir module de modération et workflow de validation (statuts : soumis, en revue, approuvé, rejeté).

#### KPIs & monitoring (M4)

- Nombre de ressources ajoutées par mois.
- Taux de consultation des examens validés vs proposés.
- Temps moyen de traitement (soumission → validation) par type de ressource.
- Volume d'annotations créées.

## Module 5 — Retours d'expérience de stages

### Objectifs principaux (M5)

- Capitaliser sur les retours étudiants pour guider les futures candidatures.
- Donner de la visibilité aux entreprises partenaires et aux tendances de marché.

### Capacités clés (M5)

- Formulaire de retour détaillé (missions, ambiance, rémunération, recrutement).
- Dashboards par entreprise (notes agrégées, nuage de compétences, graphes).
- Comparaison multi-entreprises (tableaux, radar chart, filtres dynamiques).
- Statistiques & insights (salaires moyens, compétences demandées, satisfaction).

#### Exigences fonctionnelles (M5)

- Proposer formulaire dynamique selon type de contrat (stage, alternance, CDD, freelance).
- Anonymiser optionnellement les retours (masquer identité, afficher promotion).
- Générer synthèse automatique (résumé IA + statistiques) par entreprise.
- Permettre export CSV/PNG des dashboards pour les services carrières.

#### Règles métier (M5)

- Un retour ne peut être publié qu'après validation de l'étudiant (double opt-in) et modération.
- Les informations de rémunération restent visibles uniquement pour le campus par défaut.
- Les entreprises partenaires peuvent répondre officiellement mais pas éditer le retour.

#### Scénarios utilisateur (M5)

1. Étudiant remplit un retour détaillé post-stage, choisit anonymisation et soumet à modération.
2. Responsable carrière compare trois entreprises et télécharge les insights pour un atelier.
3. Entreprise partenaire répond publiquement à un retour pour clarifier des points.

#### Backlog initial (M5)

1. Créer schéma `InternshipReview`, `ReviewAnswer`, `Company` avec index par secteur et localisation.
2. Mettre en place formulaire conditionnel (React Hook Form + Zod) avec autosave.
3. Développer pipeline de modération (scores IA + revue humaine) et notifications.
4. Construire dashboards (Metabase/Redash ou composants custom) avec filtres multiples.
5. Intégrer module de résumé IA (OpenAI/Mistral via RAG) avec citations des retours sources.

#### KPIs & monitoring (M5)

- Nombre de retours publiés par promotion.
- Temps moyen entre soumission et validation.
- Entreprises les mieux notées (tracking des variations trimestrielles).
- Taux de consultation des comparatifs entreprise.

## Module 6 — Salons de communication

### Objectifs principaux (M6)

- Offrir une messagerie temps réel adaptée aux différentes communautés du campus.
- Structurer les salons et notifications pour réduire le bruit.

### Capacités clés (M6)

- Salons automatiques (TD, promotions, projets, associations, thématiques).
- Messages riches (Markdown, code, fichiers, images, sondages, messages programmés).
- Gestion fine des permissions (admin, modérateur, membre, invité) et mentions ciblées.
- Recherche full-text, archives, favoris, notifications personnalisables.

#### Exigences fonctionnelles (M6)

- Supporter messages temps réel via WebSockets (Socket.IO) avec fallback HTTP.
- Proposer threads, réactions emoji, sondages et messages programmés.
- Permettre création de salons privés/publics avec catégories et favoris.
- Intégrer un moteur de recherche global (messages, fichiers) avec filtres.

#### Règles métier (M6)

- Les salons auto-créés (TD/promotion) héritent automatiquement des membres correspondants via synchronisation annuaire.
- Les messages supprimés par modérateur sont archivés (audit log) 30 jours.
- Les fichiers partagés >10 Mo sont stockés côté objet et limités à 30 jours sauf si épinglés.

#### Scénarios utilisateur (M6)

1. Étudiant rejoint un salon projet, planifie un message de rappel de deadline.
2. Modérateur archive un salon d'événement terminé et consulte l'historique.
3. Étudiant recherche "TP réseaux" et retrouve un snippet code partagé la semaine précédente.

#### Backlog initial (M6)

1. Mettre en place infrastructure WebSocket (namespace par salon, rooms par TD/promo).
2. Développer UI messages (virtualized list), composer riche (Markdown, upload, poll builder).
3. Implémenter permissions granulaires (RBAC) et gestion des invitations.
4. Ajouter moteur de recherche (Elastic) avec indexation temps réel et highlight résultats.
5. Configurer notifications push/email (digest quotidien, mentions only, mute).

#### KPIs & monitoring (M6)

- Messages envoyés par jour par salon.
- Taux d'ouverture des notifications.
- Latence moyenne des messages (<300 ms idéal).
- Nombre de salons actifs/semaine.

## Module 7 — Opportunités

### Objectifs principaux (M7)

- Centraliser stages, alternances, hackathons, projets de recherche, emplois, bénévolat.
- Simplifier la candidature et le suivi depuis la plateforme.

### Capacités clés (M7)

- Publication multi-acteurs avec modération (étudiants, BDE, administration, entreprises).
- Formulaire adapté par type d'opportunité (tags, expirations, visibilité).
- Pipeline de candidature (statut, calendrier, notes, historique, notifications).
- Recherche avancée et recommandations IA (match %, explications, alertes).

#### Exigences fonctionnelles (M7)

- Offrir formulaires contextuels (stage, alternance, hackathon, job, bénévolat) avec champs spécifiques.
- Permettre suivi candidatures (Kanban stages : nouvelle, vue, entretien, décision).
- Générer recommandations basées sur compétences profil + historique candidatures.
- Mettre en place alertes (email/push) sur opportunités match >80 % et deadlines proches.

#### Règles métier (M7)

- Les opportunités publiques doivent être validées par un modérateur (SLA <48h).
- Les entreprises externes doivent posséder un compte vérifié pour publier.
- Les candidatures internes stockent toutes les communications dans la plateforme (journal).

#### Scénarios utilisateur (M7)

1. BDE Publie un hackathon, ajoute tags "IA", "Week-end", fixe deadline, soumet à validation.
2. Étudiant voit recommandation "Stage Data Analyst", postule avec CV version A et note un suivi.
3. Administrateur suit le pipeline de candidatures d'une promotion et exporte un rapport.

#### Backlog initial (M7)

1. Concevoir schémas `Opportunity`, `OpportunitySubmission`, `CompanyAccount`, `MatchingScore`.
2. Développer formulaires dynamiques (form builder) et workflow de validation.
3. Implémenter pipeline candidature avec drag-and-drop et prises de notes (RichText).
4. Créer moteur de recommandations (matching skills vs requirements + pondération préférences localisation/durée).
5. Mettre en place alerting (CRON + notifications) et centre de notifications utilisateur.

#### KPIs & monitoring (M7)

- Opportunités publiées/mois par type.
- Taux de match >80 % générés et consultés.
- Nombre de candidatures suivies via pipeline.
- Temps moyen de validation des offres.

## Module 8 — Actualités & événements

### Objectifs principaux (M8)

- Diffuser annonces officielles, activités associatives et événements campus.
- Offrir un fil personnalisé et un calendrier synchronisé.

### Capacités clés (M8)

- Publication catégorisée (administration, BDE, conférence, soutenance, success story).
- Fil enrichi (cards, badges, likes, commentaires, partage, ajout agenda, rappels).
- Notifications paramétrables (toutes, catégories choisies, événements, digest).
- Calendrier intégré (agenda perso, synchronisation iCal/Google/Outlook, rappels).

#### Exigences fonctionnelles (M8)

- Proposer un éditeur riche (Markdown + médias) pour publier actualités.
- Permettre programmation de publication et d'expiration automatique.
- Intégrer synchronisation calendrier (iCal feed, export Google/Outlook).
- Offrir filtres par catégorie, date, localisation, organisateur.

#### Règles métier (M8)

- Les actualités "Administration" nécessitent badge vérifié et double validation.
- Maximum 3 actualités épinglées simultanément ; expiration après 7 jours par défaut.
- Les commentaires sont modérés automatiquement (filtre contenu inapproprié) avec possibilité de suppression manuelle.

#### Scénarios utilisateur (M8)

1. Responsable BDE planifie une publication pour un événement et gère les inscriptions depuis le tableau de bord.
2. Étudiant filtre les actualités pour ne voir que les événements en présentiel cette semaine et ajoute deux événements à son calendrier.
3. Administration épingle une annonce critique (grève) et envoie un digest immédiat à tous les étudiants.

#### Backlog initial (M8)

1. Créer modules `News`, `Event`, `EventRegistration`, `Category`.
2. Développer éditeur riche (TipTap/Slate) avec upload média et prévisualisation.
3. Construire fil d'actualités avec infinite scroll, badges, actions (like/comment/share).
4. Implémenter calendrier intégré (React Big Calendar) et synchronisation iCal export.
5. Configurer digest notifications (quotidien/semaine) avec préférences utilisateur.

#### KPIs & monitoring (M8)

- Nombre d'actualités consultées par jour.
- Taux de participation aux événements vs inscriptions.
- Taux d'ouverture des digests.
- Volume de commentaires signalés.

## Module 9 — Intelligence artificielle

### Objectifs principaux (M9)

- Augmenter l'expérience utilisateur via automatisation, recommandations et analytics.
- Accompagner les étudiants dans la valorisation de leur profil et leurs choix.

### Capacités clés (M9)

- **Assistant IA "Claude Campus"** (FAQ, navigation guidée, recherche sémantique, chat contextuel).
- **Génération automatisée** (bio, descriptions de projets, CV ATS, suggestions compétences).
- **Recommandations intelligentes** (matching collaborateurs, opportunités, ressources).
- **Analytics avancés** (sentiment salons, prédiction réussite académique, résumés retours, détection plagiat, correcteur de code, assistant debugging).
- **🆕 Import automatique GitHub** (connexion OAuth, scan repositories, génération descriptions IA, import bulk avec métadonnées).
- **🆕 Publication automatique GitHub** (configuration token personnel, push projets depuis plateforme vers GitHub, synchronisation bidirectionnelle).
- **🆕 Génération portfolio intelligente** (analyse profil complet, sélection automatique projets pertinents, génération contenu optimisé SEO/ATS, suggestions de mise en avant).

#### Exigences fonctionnelles (M9)

- Implémenter chatbot contextuel avec mémoire de session et redirection vers actions (deep links, formulaires).
- Mettre en place pipelines RAG (indexation documentation, recherche vectorielle, LLM orchestrator).
- Offrir génération de contenu (bio, project summary) avec suggestions multiples et édition.
- Fournir analytics IA (sentiment, prédiction réussite) avec justification et actions recommandées.
- **🆕 GitHub OAuth & Token Management** : Permettre connexion sécurisée GitHub, stockage chiffré des tokens personnels, gestion des scopes (repo, read:user, read:org).
- **🆕 Import automatique repositories** : Scanner tous les repos GitHub de l'utilisateur, extraire métadonnées (README, stack tech, contributeurs, stats), générer descriptions enrichies via IA, permettre sélection multi-repos avec import bulk.
- **🆕 Publication bidirectionnelle GitHub** : Permettre création de repository depuis la plateforme avec template, push automatique du code/documentation, synchronisation continue (commits, issues, PRs), webhooks pour mise à jour temps réel.
- **🆕 Génération portfolio intelligente** : Analyser profil + projets + expériences, sélectionner automatiquement les 5-8 projets les plus pertinents selon objectif (stage, alternance, emploi), générer descriptions optimisées SEO/ATS, suggérer ordre et sections à mettre en avant.

#### Règles métier (M9)

- Toute décision critique (recommandation opportunité, alerte réussite) doit inclure explication lisible et possibilité de désactivation.
- Les données personnelles utilisées pour l'IA doivent être anonymisées/pseudonymisées avant stockage dans le vector store.
- Les modèles IA doivent être évalués trimestriellement (biais, précision) et documentés.

#### Scénarios utilisateur (M9)

1. Étudiant demande à l'assistant "Quels projets me correspondent ?" et reçoit trois suggestions avec actions rapides.
2. Étudiant utilise génération de bio (style technique) puis édite avant validation.
3. Responsable pédagogique consulte tableau de bord IA montrant salons en tension (sentiment négatif) et déclenche intervention.
4. **🆕 Import GitHub** : Étudiant connecte son compte GitHub, voit ses 15 repositories, sélectionne 8 projets académiques, l'IA génère descriptions enrichies en français, import en masse avec tags automatiques.
5. **🆕 Publication GitHub** : Étudiant crée projet "AppMobile-IoT" sur la plateforme, configure son token GitHub, clique "Publier sur GitHub", le repository est créé avec README généré, code committé, et lien synchronisé.
6. **🆕 Portfolio auto-généré** : Étudiant clique "Générer portfolio intelligent", l'IA analyse son profil (M2 Data Science, cherche stage), sélectionne 6 projets ML pertinents, génère descriptions optimisées ATS, suggère ordre (projet vedette : Prédiction churn), étudiant valide et publie.

#### Backlog initial (M9)

1. Sélectionner stack IA (LLM provider, vector store, orchestrateur) et définir budget token.
2. Indexer documentation (full spec, guidelines) et créer pipelines ingestion (embeddings, métadonnées).
3. Développer chatbot (UI + API) avec contexte utilisateur, boutons d'action, logs conversationnels.
4. Implémenter générateur de contenu avec gabarits (bio, projet, CV) et sauvegarde versionnée.
5. Construire premiers analytics IA (sentiment salons) avec alerts vers modérateurs.
6. **🆕 Module GitHub Integration** :
   - Implémenter OAuth GitHub (Passport.js) avec stockage sécurisé tokens (chiffrement AES-256).
   - Créer service `GitHubSyncService` pour scanner repos, extraire métadonnées (Octokit API).
   - Développer worker IA pour génération descriptions (LangChain + prompt engineering).
   - Construire UI import bulk avec prévisualisation et édition descriptions générées.
   - Implémenter webhooks GitHub pour synchronisation bidirectionnelle (commits, issues, stars).
7. **🆕 Module Portfolio Auto-Généré** :
   - Créer service `PortfolioAIService` pour analyse profil + projets (scoring pertinence).
   - Implémenter algorithme de sélection intelligente (ML ou règles métier).
   - Générer contenu optimisé SEO/ATS avec templates personnalisables.
   - Ajouter suggestions interactives (drag-and-drop pour réorganiser, A/B testing descriptions).

#### KPIs & monitoring (M9)

- Nombre d'interactions assistant/jour et taux de satisfaction.
- Temps de réponse moyen IA (<5 s).
- Taux d'adoption des fonctionnalités génératives.
- Nombre d'alertes IA traitées vs ignorées.

---
Dernière mise à jour : 21/10/2025

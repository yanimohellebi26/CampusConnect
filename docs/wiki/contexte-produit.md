# Contexte produit

## Vision & Pitch

- **Nom** : Campus Connect — plateforme numérique unifiée pour la vie de campus.
- **Pitch (30 s)** : combine réseau professionnel, collaboration projet, communication temps réel et intelligence artificielle afin d'offrir aux étudiants un portfolio automatique, des ressources partagées, des opportunités ciblées et un assistant IA.

## Problématiques adressées

- Multiplication des outils (WhatsApp, Discord, LinkedIn, Google Drive) qui fragmente l'expérience.
- Difficulté à identifier des collaborateurs pertinents pour les projets académiques ou personnels.
- Manque de visibilité professionnelle pour les étudiants (absence de portfolio vivant).
- Dispersion des informations académiques (examens, cours, opportunités) sur différents canaux.
- Faible networking entre étudiants, associations, administration et entreprises partenaires.

## Personas principaux

- **Étudiante Sophie (M1 IA)** : souhaite valoriser ses projets IA et trouver une alternance. Besoin d'un portfolio crédible et d'opportunités pertinentes.
- **Responsable BDE Malik** : anime la vie associative, doit communiquer rapidement et coordonner des événements.
- **Responsable carrière Clara** : cherche à suivre les candidatures et retours de stages pour conseiller les promotions.
- **Entreprise partenaire Hugo (RH)** : veut accéder à des profils qualifiés, publier des offres et suivre les candidatures.

## Parcours macro

1. **Onboarding étudiant** : création de compte → complétion profil → activation portfolio → intégration salons → suivi opportunités.
2. **Gestion projet** : idée → création fiche → recrutement collaborateurs → synchronisation GitHub → livraison, diffusion.
3. **Recrutement** : publication offre → matching → candidature → entretiens → retour de stage → analyse insights.

## Indicateurs de succès

- 70 % des étudiants actifs avec portfolio publié dans les 3 mois suivant le lancement.
- 60 % des offres postées reçoivent au moins 5 candidatures qualifiées.
- Temps moyen pour trouver un collaborateur projet < 7 jours.
- Satisfaction utilisateur (NPS) > +30 auprès des étudiants et > +20 pour les entreprises partenaires.
- Taux d'engagement salons (messages/semaine par utilisateur) supérieur à 5.

## Hypothèses & risques

- **Hypothèse** : Les étudiants sont prêts à centraliser leurs interactions sur une nouvelle plateforme si la valeur ajoutée est immédiate (portfolio, matching).
- **Hypothèse** : Les entreprises partenaires acceptent de publier via Campus Connect si les candidatures sont qualitatives.
- **Risque** : Charge modération (ressources, salons) trop élevée sans outils automatisés.
- **Risque** : Confidentialité des données (documents académiques, retours de stages) : fuite ou mauvaise gestion.
- **Risque** : Adoption faible si l'expérience mobile n'est pas optimisée.

## Contraintes et dépendances

- Intégration avec SSO universitaire pour authentification (dépend du service IT).
- Nécessité d'accords juridiques pour partager examens/corrections (validation administration).
- Politique RGPD stricte (consentement, suppression données) à implémenter dès le MVP.
- Disponibilité API GitHub et limitation rate pour intégration projets.

## Roadmap stratégique (18 mois)

1. **Semestre 1 (MVP)** : profils, portfolio auto, salons essentiels, bibliothèque examens.
2. **Semestre 2** : matching opportunités, retours de stages, analytics basiques.
3. **Semestre 3** : assistant IA, recommandation avancée, intégrations entreprises, mobile.

## Initiatives transverses prioritaires

- Gouvernance data : classification, politiques d'accès, modèle de consentement.
- Expérience mobile-first : responsive, PWA, notifications push.
- Support & modération : workflows, outils automatisés, SLA de réponse.
- Communication : kit de lancement (onboarding, tutoriels, ateliers campus).

## Tâches stratégiques (prochain trimestre)

1. Organiser ateliers co-conception avec étudiants, BDE, administration (recueil feedback).
2. Formaliser design system (token, composants, guidelines d'accessibilité).
3. Définir politique de confidentialité et procédures RGPD (processus demande suppression).
4. Mettre en place métriques d'usage (instrumentation analytics, dashboards produit).
5. Préparer campagne de lancement (plan communication, ambassadeurs, tutoriels vidéo).

## Cibles

- **Primaire** : Étudiants en informatique/ingénierie (L3 à M2).
- **Secondaire** : BDE, associations étudiantes, services administratifs.
- **Tertiaire** : Professeurs, intervenants extérieurs, entreprises partenaires en recrutement.

## Proposition de valeur

- **Identité professionnelle** : Portfolios auto-générés et mis à jour automatiquement.
- **Collaboration** : Projets, salons et ressources mutualisées pour travailler efficacement.
- **Opportunités** : Matching intelligent entre profils, offres et événements du campus.
- **IA contextuelle** : Assistant, recommandations, analytics et génération de contenu personnalisés.

## Principes produit

1. **One-stop platform** : un point d'entrée unique pour la vie académique et associative.
2. **Visibilité maîtrisée** : contrôle granulaire des données partagées.
3. **Personnalisation** : expériences et contenus adaptés au profil de chaque utilisateur.
4. **Communauté engagée** : mise en lumière des réussites, retours d'expérience et entraide.
5. **Ethique data** : transparence, consentement et protection des données étudiantes.

## Gouvernance & rôles

- **Product owner** : priorise roadmap, aligne stakeholders, suit KPIs.
- **Tech lead** : garantit architecture, qualité, sécurité.
- **Data privacy officer** : supervise conformité RGPD et consentements.
- **Modération** : équipes BDE + administration avec outils d'alerte (IA sentiment, signalements).
- **Success partenaires** : relation entreprises, onboarding, feedback.

Dernière mise à jour : 21/10/2025

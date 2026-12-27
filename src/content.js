// Everything you are likely to edit lives in this file.

export const config = {
  email: 'merci.noupouwo@gmail.com',
  github: 'https://github.com/Stephane-Merci',
  linkedin: 'https://www.linkedin.com/in/stephane-noupouwo',
  cv: './Stephane-Noupouwo-CV.pdf',
  // Paste a Cal.com, Calendly or Google appointment link here to replace the built-in calendar's
  // two buttons with a single "confirm" button that opens it.
  bookingUrl: '',
  booking: {
    weekdays: [1, 2, 3, 4, 5],                       // 0 = Sunday
    times: ['10:00', '11:00', '14:00', '15:00', '16:00', '17:00'], // Kigali time (UTC+2)
    minutes: 30,
    daysAhead: 60,
    noticeHours: 24,
  },
};

export const ui = {
  en: {
    title: 'Stephane Noupouwo, machine learning and software engineer',
    skip: 'Skip to content',
    nav_craft: 'Approach', nav_work: 'Work', nav_research: 'Research', nav_career: 'Career', nav_book: 'Book a call',
    theme_light: 'Switch to light mode', theme_dark: 'Switch to dark mode', menu: 'Menu',
    hero_lead: 'I build machine learning and software that people use every day, from telecom data in Douala to workforce planning in Montreal.',
    hero_status: 'Studying AI at Carnegie Mellon University Africa. Open to machine learning internships.',
    hero_work: 'See the work', hero_time: 'in Kigali, live on the dial',
    craft_steps: 'Steps of a project',
    site: 'Visit the site', more_h: 'More on GitHub',
    research_h: 'Research', research_with: 'With', research_read: 'Read the paper',
    about_h: 'I like problems with real constraints.',
    about_1: 'I am Stephane Merci Noupouwo Dongmo, an engineer from Cameroon now based in Kigali. My focus is computer vision, especially medical imaging for low-resource settings, along with applied machine learning and AI operations.',
    about_2: 'Before Carnegie Mellon I spent a year at Huawei in Douala, reading millions of telecom logs and turning them into decisions that Orange Cameroon signed off on. Since then I have shipped software for teams in Canada and online.',
    cv: 'Download my CV',
    work_h: 'Selected work', prev: 'Previous project', next: 'Next project', code: 'View the code',
    illus: 'Illustration', shot: 'Running app, demo data', live: 'Live site',
    career_h: 'Career so far',
    dist_h: 'Distinctions', cert_h: 'Certifications',
    book_h: 'Pick a time. The watch will follow.',
    book_p: 'Thirty minutes, by video. Internships, research, a project, or a question about something you saw here.',
    book_month_prev: 'Previous month', book_month_next: 'Next month',
    book_pick: 'Choose a day to see the times.',
    book_tz: 'Times shown in your time zone', book_kgl: 'in Kigali',
    book_name: 'Your name', book_topic: 'What would you like to talk about?',
    book_google: 'Add to Google Calendar', book_mail: 'Request by email', book_confirm: 'Confirm this time',
    book_ready: 'Your request is ready. Save the event or send the email that just opened, and I will reply to confirm.',
    book_need: 'Choose a day and a time first.', book_need_name: 'Add your name so I know who is asking.',
    book_event: 'Call with Stephane Noupouwo',
    book_mail_body: 'Hello Stephane,\n\nI would like to book a 30-minute call.\n\nWhen: {when} ({kgl} in Kigali)\nTopic: {topic}\n\n{name}',
    contact_h: 'Or write to me', to_top: 'Back to top',
  },
  fr: {
    title: 'Stephane Noupouwo, ingénieur en apprentissage automatique et logiciel',
    skip: 'Aller au contenu',
    nav_craft: 'Démarche', nav_work: 'Projets', nav_research: 'Recherche', nav_career: 'Parcours', nav_book: 'Réserver un appel',
    theme_light: 'Passer en mode clair', theme_dark: 'Passer en mode sombre', menu: 'Menu',
    hero_lead: 'Je conçois des modèles d’apprentissage automatique et des logiciels utilisés au quotidien, des données télécoms à Douala à la planification d’équipes à Montréal.',
    hero_status: 'Étudiant en IA à Carnegie Mellon University Africa. À la recherche d’un stage en apprentissage automatique.',
    hero_work: 'Voir les projets', hero_time: 'à Kigali, en direct sur le cadran',
    craft_steps: 'Étapes d’un projet',
    site: 'Voir le site', more_h: 'Également sur GitHub',
    research_h: 'Recherche', research_with: 'Avec', research_read: 'Lire l’article',
    about_h: 'J’aime les problèmes qui ont de vraies contraintes.',
    about_1: 'Je suis Stephane Merci Noupouwo Dongmo, ingénieur camerounais installé à Kigali. Je me consacre à la vision par ordinateur, en particulier à l’imagerie médicale pour les milieux à faibles ressources, ainsi qu’à l’apprentissage automatique appliqué et aux opérations d’IA.',
    about_2: 'Avant Carnegie Mellon, j’ai passé un an chez Huawei à Douala, à analyser des millions de logs télécoms pour en tirer des décisions validées par Orange Cameroun. Depuis, j’ai livré des logiciels pour des équipes au Canada et en ligne.',
    cv: 'Télécharger mon CV',
    work_h: 'Projets choisis', prev: 'Projet précédent', next: 'Projet suivant', code: 'Voir le code',
    illus: 'Illustration', shot: 'Application en marche, données fictives', live: 'Site en ligne',
    career_h: 'Mon parcours',
    dist_h: 'Distinctions', cert_h: 'Certifications',
    book_h: 'Choisissez une heure. La montre suivra.',
    book_p: 'Trente minutes, en visio. Un stage, une recherche, un projet, ou une question sur ce que vous avez vu ici.',
    book_month_prev: 'Mois précédent', book_month_next: 'Mois suivant',
    book_pick: 'Choisissez un jour pour voir les horaires.',
    book_tz: 'Horaires dans votre fuseau', book_kgl: 'à Kigali',
    book_name: 'Votre nom', book_topic: 'De quoi souhaitez-vous parler ?',
    book_google: 'Ajouter à Google Agenda', book_mail: 'Demander par e-mail', book_confirm: 'Confirmer cet horaire',
    book_ready: 'Votre demande est prête. Enregistrez l’événement ou envoyez l’e-mail qui vient de s’ouvrir, et je vous répondrai pour confirmer.',
    book_need: 'Choisissez d’abord un jour et une heure.', book_need_name: 'Ajoutez votre nom pour que je sache qui me contacte.',
    book_event: 'Appel avec Stephane Noupouwo',
    book_mail_body: 'Bonjour Stephane,\n\nJe souhaite réserver un appel de 30 minutes.\n\nQuand : {when} ({kgl} à Kigali)\nSujet : {topic}\n\n{name}',
    contact_h: 'Ou écrivez-moi', to_top: 'Retour en haut',
  },
};

// The film: a project from raw data to daily use, told by a watch being built.
export const craft = [
  {
    step: { en: 'Data', fr: 'Données' },
    name: { en: 'It starts as raw data.', fr: 'Tout part de données brutes.' },
    text: {
      en: 'One loose part, no use to anyone yet. At Huawei it was millions of telecom logs, which I cleaned and read until they showed what customers were doing.',
      fr: 'Une pièce isolée, encore inutile. Chez Huawei, c’étaient des millions de logs télécoms, que j’ai nettoyés et analysés jusqu’à comprendre ce que faisaient les clients.',
    },
    skills: ['Python', 'SQL', 'Pandas', 'Excel'],
  },
  {
    step: { en: 'Model', fr: 'Modèle' },
    name: { en: 'A model finds the pattern.', fr: 'Un modèle trouve la logique.' },
    text: {
      en: 'The parts start to turn together. I train several models on the same problem, compare them on data they have not seen, and keep the one that does best.',
      fr: 'Les pièces commencent à tourner ensemble. J’entraîne plusieurs modèles sur un même problème, je les compare sur des données inédites et je garde le meilleur.',
    },
    skills: ['PyTorch', 'Prophet', 'LSTM', 'NLP'],
  },
  {
    step: { en: 'Vision', fr: 'Vision' },
    name: { en: 'It learns to see.', fr: 'Il apprend à voir.' },
    text: {
      en: 'Computer vision is my specialty: findings on a chest X-ray, an obstacle in front of a blind pedestrian, a banknote, a face.',
      fr: 'La vision par ordinateur est ma spécialité : une anomalie sur une radio du thorax, un obstacle devant un piéton aveugle, un billet de banque, un visage.',
    },
    skills: ['DenseNet', 'ResNet', 'OCR', 'TFLite'],
  },
  {
    step: { en: 'Software', fr: 'Logiciel' },
    name: { en: 'Software makes it solid.', fr: 'Le logiciel le rend solide.' },
    text: {
      en: 'A model needs a case around it: accounts, payments, live updates, deployment. I build the whole application, from database to screen.',
      fr: 'Un modèle a besoin d’un boîtier : comptes, paiements, mises à jour en direct, déploiement. Je construis toute l’application, de la base de données à l’écran.',
    },
    skills: ['React', 'Node.js', 'Django', 'PostgreSQL', 'Docker'],
  },
  {
    step: { en: 'In use', fr: 'En service' },
    name: { en: 'Then people rely on it.', fr: 'Et des gens s’en servent.' },
    text: {
      en: 'Over 100 managers plan their teams with it. Three small businesses forecast their sales with it. That is when I call it finished.',
      fr: 'Plus de 100 responsables planifient leurs équipes avec. Trois PME prévoient leurs ventes avec. C’est là que je considère le travail terminé.',
    },
    skills: [], cta: true,
  },
];

export const projects = [
  {
    id: 'uniselect', name: 'UNI-SELECT', image: './img/project-uniselect.webp',
    kind: { en: 'Workforce allocation', fr: 'Affectation du personnel' },
    text: {
      en: 'Managers drag workers onto posts and see every shift, absence and replacement in one plan. Serves over 100 managers at UNI-SELECT Canada.',
      fr: 'Les responsables glissent les employés sur les postes et voient quarts, absences et remplacements dans un seul plan. Utilisé par plus de 100 responsables chez UNI-SELECT Canada.',
    },
    stack: ['React', 'Node.js', 'PostgreSQL', 'Socket.IO'], url: 'https://github.com/Stephane-Merci/UNI-SELECT-2.0',
  },
  {
    id: 'nova', name: 'NOVA',
    kind: { en: 'Assistive vision for blind users', fr: 'Vision assistée pour personnes aveugles' },
    text: {
      en: 'A phone that describes what is ahead. It detects obstacles, reads text, recognises CFA franc notes and familiar faces on the device itself, then speaks the answer aloud.',
      fr: 'Un téléphone qui décrit ce qui se trouve devant. Il détecte les obstacles, lit le texte, reconnaît les billets en francs CFA et les visages connus directement sur l’appareil, puis énonce la réponse.',
    },
    stack: ['TFLite', 'OCR', { en: 'Text-to-speech', fr: 'Synthèse vocale' }], url: 'https://github.com/Stephane-Merci/NOVA',
  },
  {
    id: 'ajebocv', name: 'AjeboCV', image: './img/project-ajebocv.webp', badge: 'live',
    kind: { en: 'Payments and subscriptions', fr: 'Paiements et abonnements' },
    text: {
      en: 'An online CV builder. I added its payment gateway and subscription management on a multi-tenant Django architecture, then built AjeboTalent, which matches those CVs to jobs.',
      fr: 'Un créateur de CV en ligne. J’y ai ajouté le paiement et la gestion des abonnements sur une architecture Django multi-locataire, puis j’ai développé AjeboTalent, qui associe ces CV à des offres d’emploi.',
    },
    stack: ['Django', 'React'], url: 'https://ajebocv.com', link: 'site',
  },
  {
    id: 'sales', name: 'Sales Forecasting',
    kind: { en: 'Business intelligence', fr: 'Informatique décisionnelle' },
    text: {
      en: 'Upload a spreadsheet, choose a column, get a forecast. Compares Prophet, ARIMA and LSTM, and has been adopted by three small businesses for financial decisions.',
      fr: 'Importez un tableur, choisissez une colonne, obtenez une prévision. L’application compare Prophet, ARIMA et LSTM ; trois PME l’ont adoptée pour leurs décisions financières.',
    },
    stack: ['Django', 'Prophet', 'LSTM', 'MongoDB'], url: 'https://github.com/Stephane-Merci/Sales-forecasting',
  },
  {
    id: 'simba', name: 'Simba', image: './img/project-simba.webp',
    kind: { en: 'Yard management', fr: 'Gestion de site logistique' },
    text: {
      en: 'Tracks every truck from the gate to the dock to the exit. Time in each zone is recorded, long waits are flagged, and every screen on site stays in sync.',
      fr: 'Suit chaque camion de l’accueil au quai jusqu’à la sortie. Le temps passé dans chaque zone est enregistré, les longues attentes sont signalées et tous les postes restent synchronisés.',
    },
    stack: ['TypeScript', 'React', 'Prisma', 'Socket.IO'], url: 'https://github.com/Stephane-Merci/Simba',
  },
  {
    id: 'kabiri', name: 'Kabiri', badge: 'illus',
    kind: { en: 'Private cloud migration, team of three', fr: 'Migration vers un cloud privé, équipe de trois' },
    text: {
      en: 'A shop application moved from one server to a private cloud we ran ourselves: OpenStack, a three-node Kubernetes cluster and a replicated MongoDB. In the load test it answered 84,322 requests without a single failure.',
      fr: 'Une boutique en ligne passée d’un seul serveur à un cloud privé que nous gérions nous-mêmes : OpenStack, un cluster Kubernetes de trois nœuds et une base MongoDB répliquée. Lors du test de charge, 84 322 requêtes ont abouti sans aucun échec.',
    },
    stack: ['Kubernetes', 'OpenStack', 'Terraform', 'Grafana'],
  },
  {
    id: 'faces', name: 'Face Verification',
    kind: { en: 'Deep learning study', fr: 'Étude en apprentissage profond' },
    text: {
      en: 'Are these two photos the same person? Moving from a small Siamese network to a ResNet-18 with attention and triplet loss took AUC from 0.61 to 0.93 on Labeled Faces in the Wild.',
      fr: 'Ces deux photos montrent-elles la même personne ? Passer d’un petit réseau siamois à un ResNet-18 avec attention et triplet loss a fait progresser l’AUC de 0,61 à 0,93 sur Labeled Faces in the Wild.',
    },
    stack: ['PyTorch', 'ResNet-18', 'Triplet loss'], url: 'https://github.com/Stephane-Merci/face-verification-pytorch-lfw',
  },
];

const gh = (n) => `https://github.com/Stephane-Merci/${n}`;
export const more = [
  { name: 'Umurima Relay', url: gh('UMURIMA-mobile-relay'), tech: 'Flutter', text: { en: 'Android gateway that passes farmers’ text messages to the AI advisor and sends the answers back.', fr: 'Passerelle Android qui transmet les SMS des agriculteurs au conseiller IA et renvoie les réponses.' } },
  { name: 'Object Collection', url: gh('Object-collection-application'), tech: 'Next.js, NestJS', text: { en: 'Shared catalogue with image storage and live updates across every open screen.', fr: 'Catalogue partagé avec stockage d’images et mises à jour en direct sur tous les écrans.' } },
  { name: 'Data Preprocessing Pipeline', url: gh('Data-preprocessing-pipeline'), tech: 'Python', text: { en: 'Cleaning, encoding, scaling and feature selection for three classic datasets.', fr: 'Nettoyage, encodage, mise à l’échelle et sélection de variables pour trois jeux de données classiques.' } },
  { name: 'Movie App', url: gh('Movie-app2.0'), tech: 'React, Express, MySQL', text: { en: 'Streaming-style application I built to teach students full-stack development.', fr: 'Application de type streaming conçue pour enseigner le développement full stack à des étudiants.' } },
];

export const research = [
  {
    id: 'umurima', name: 'Umurima AI', year: 2026,
    kind: { en: 'Paper on Zenodo', fr: 'Article sur Zenodo' },
    title: 'An AI-Powered Farming Advisor Delivered offline by SMS',
    text: {
      en: 'Only 38% of people in Rwanda use the internet, but most have a phone. Umurima lets farmers ask a question by text message, in Kinyarwanda or English, and answers from official agricultural guidance. If it is not sure, it passes the question to a person.',
      fr: 'Seuls 38 % des Rwandais utilisent internet, mais la plupart ont un téléphone. Umurima permet aux agriculteurs de poser une question par SMS, en kinyarwanda ou en anglais, et répond à partir des recommandations agricoles officielles. En cas de doute, il transmet la question à une personne.',
    },
    facts: [
      { n: '15/16', en: 'test questions matched to the right source', fr: 'questions de test reliées à la bonne source' },
      { n: { en: '1.8 s', fr: '1,8 s' }, en: 'median time to answer', fr: 'temps de réponse médian' },
      { n: '0', en: 'invented dosages or medical claims', fr: 'dosage ou conseil médical inventé' },
    ],
    team: 'Getachew Asradew Dawit, Elsie Baraza, David Rwaje, Lion Irumva', url: 'https://doi.org/10.5281/zenodo.23188894',
  },
  {
    id: 'medivision', name: 'MediVision-Africa', year: 2026,
    kind: { en: 'Master’s dissertation, University of Buea', fr: 'Mémoire de master, Université de Buea' },
    text: {
      en: 'Reading chest X-rays where radiologists are scarce. I compared three deep learning approaches that look for 15 labels at once, and corrected the class imbalance that made the first model call almost everything normal.',
      fr: 'Lire des radios du thorax là où les radiologues manquent. J’ai comparé trois approches d’apprentissage profond qui recherchent 15 catégories à la fois, et corrigé le déséquilibre qui poussait le premier modèle à presque tout juger normal.',
    },
    facts: [{ n: '15', en: 'labels read from one image', fr: 'catégories lues sur une image' }, { n: '3', en: 'approaches compared', fr: 'approches comparées' }],
    stack: ['PyTorch', 'DenseNet121', 'DCGAN'],
  },
  {
    id: 'federated', name: { en: 'Learning across hospitals', fr: 'Apprendre entre hôpitaux' }, year: 2026,
    kind: { en: 'Federated learning study', fr: 'Étude sur l’apprentissage fédéré' },
    text: {
      en: 'Hospitals often cannot share patient images. I simulated five that train one model together while every X-ray stays where it was taken, and measured what happens as their patients differ more.',
      fr: 'Les hôpitaux ne peuvent souvent pas partager les images de leurs patients. J’en ai simulé cinq qui entraînent un modèle commun sans qu’aucune radio ne quitte son lieu d’origine, puis mesuré l’effet de différences croissantes entre leurs patients.',
    },
    facts: [
      { n: { en: '0.7635', fr: '0,7635' }, en: 'AUROC when hospitals see similar cases', fr: 'd’AUROC quand les hôpitaux voient des cas semblables' },
      { n: { en: '0.6646', fr: '0,6646' }, en: 'AUROC when their cases differ most', fr: 'd’AUROC quand leurs cas diffèrent le plus' },
      { n: '0', en: 'X-rays leaving their hospital', fr: 'radio sortie de son hôpital' },
    ],
    stack: ['Flower', 'FedAvg', 'DP-SGD'],
  },
];

export const career = [
  {
    year: 2026, dates: { en: '2026 to 2028', fr: '2026 à 2028' }, place: 'Kigali, Rwanda',
    role: { en: 'MS in Engineering, Artificial Intelligence', fr: 'Master en ingénierie, intelligence artificielle' }, org: 'Carnegie Mellon University Africa', points: [],
  },
  {
    year: 2026, dates: { en: 'January to June 2026', fr: 'Janvier à juin 2026' }, place: { en: 'Montreal, Canada', fr: 'Montréal, Canada' },
    role: { en: 'Software Engineer', fr: 'Ingénieur logiciel' }, org: 'UNI-SELECT',
    points: [{ en: 'Designed, built and deployed the HR allocation app used by over 100 managers.', fr: 'Conception, développement et déploiement de l’application d’affectation RH utilisée par plus de 100 responsables.' }],
  },
  {
    year: 2025, dates: { en: 'August 2025 to January 2026', fr: 'Août 2025 à janvier 2026' }, place: { en: 'Remote', fr: 'À distance' },
    role: { en: 'Full Stack Software Developer', fr: 'Développeur full stack' }, org: 'TekSynapseAI',
    points: [
      { en: 'Added payments and subscriptions to ajebocv.com on a multi-tenant Django architecture, serving up to 250 users.', fr: 'Ajout des paiements et abonnements à ajebocv.com sur une architecture Django multi-locataire, jusqu’à 250 utilisateurs.' },
      { en: 'Built AjeboTalent end to end, matching candidates to jobs.', fr: 'Développement complet d’AjeboTalent, qui associe candidats et offres d’emploi.' },
    ],
  },
  {
    year: 2025, dates: { en: '2025 to 2026', fr: '2025 à 2026' }, place: { en: 'Buea, Cameroon', fr: 'Buea, Cameroun' },
    role: { en: 'MEng in Computer Vision', fr: 'Master en vision par ordinateur' }, org: 'University of Buea', points: [],
  },
  {
    year: 2024, dates: { en: 'July 2024 to July 2025', fr: 'Juillet 2024 à juillet 2025' }, place: { en: 'Douala, Cameroon', fr: 'Douala, Cameroun' },
    role: { en: 'VAS Software Operations Manager', fr: 'Responsable des opérations logicielles VAS' }, org: 'Huawei Technologies',
    points: [
      { en: 'Designed promotions from user-behaviour data: about $3,700 more revenue a month (up 12%) and 50% more subscriptions.', fr: 'Promotions conçues à partir du comportement des utilisateurs : environ 3 700 $ de revenus mensuels en plus (+12 %) et 50 % d’abonnements supplémentaires.' },
      { en: 'Led the rollout of outbound dialling, which brought in up to 100 new users a day and became the third-best acquisition channel.', fr: 'Pilotage du lancement des appels sortants : jusqu’à 100 nouveaux utilisateurs par jour, troisième meilleur canal d’acquisition.' },
      { en: 'Won approval for new features from Orange Cameroon’s CMO and Digital Manager.', fr: 'Nouvelles fonctionnalités approuvées par le directeur marketing et le responsable digital d’Orange Cameroun.' },
    ],
  },
  {
    year: 2021, dates: { en: '2021 to 2025', fr: '2021 à 2025' }, place: { en: 'Buea, Cameroon', fr: 'Buea, Cameroun' },
    role: { en: 'BEng in Software Engineering', fr: 'Licence en génie logiciel' }, org: 'University of Buea', points: [],
  },
];

export const distinctions = [
  { year: 2024, name: { en: 'Huawei ICT Competition, Cloud Track: 3rd place', fr: 'Huawei ICT Competition, filière Cloud : 3e place' } },
  { year: '', name: { en: 'Team leader, Tech Leadership conference, Renewed Mind Leaders', fr: 'Chef d’équipe, conférence Tech Leadership, Renewed Mind Leaders' } },
];
export const certifications = [
  { year: 2025, name: 'Oracle AI Foundations Associate' },
  { year: 2025, name: 'DataCamp Intermediate Python' },
  { year: 2024, name: 'IBM Enterprise Design Thinking Practitioner' },
  { year: 2024, name: 'Pendo Product Management' },
];

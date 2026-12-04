export default {
  nav: [
    { id: 'home', l: 'Accueil' }, { id: 'platform', l: 'Plateforme' }, { id: 'solutions', l: 'Solutions' },
    { id: 'actors', l: 'Pour qui' }, { id: 'vericare', l: 'VeriCare' }, { id: 'vitalis', l: 'VITALIS' },
    { id: 'ledger', l: 'Registres' }, { id: 'intel', l: 'Intelligence' }, { id: 'research', l: 'Recherche' }, { id: 'data', l: 'Données' }, { id: 'resources', l: 'Développeurs' }, { id: 'about', l: 'À propos' }
  ],
  ui: { contact: 'Nous contacter', demo: 'Demander une démo', theme: 'Thème', light: 'Clair', dark: 'Sombre', target: 'Objectif technique', more: 'En savoir plus', back: 'Retour' },
  home: {
    eyebrow: 'NHDB · National Health Digital Backbone',
    h1a: 'Un dossier de santé.', h1b: 'Pour tout un pays.',
    lead: "NHDB relie hôpitaux, laboratoires, pharmacies, assureurs et citoyens sur une infrastructure nationale souveraine bâtie sur Hyperledger Fabric.",
    a: 'Découvrir la plateforme', b: 'Demander une démo',
    dashT: 'Tableau de bord national', dashS: 'Simulation · données illustratives',
    kpis: [{ l: 'Consultations', v: 128430 }, { l: 'Résultats de labo', v: 46210 }, { l: 'Ordonnances vérifiées', v: 39874 }],
    regions: ['Centre', 'Littoral', 'Ouest', 'Nord', 'Extrême-Nord', 'Adamaoua', 'Est', 'Sud', 'Nord-Ouest', 'Sud-Ouest'],
    probT: "Aujourd’hui, l’information médicale ne suit pas le patient.",
    probs: [
      { t: 'Dossiers papier', d: "Les antécédents restent dans l’établissement qui les a produits. Chaque nouvelle consultation repart de zéro." },
      { t: 'Faux médicaments', d: "Sans traçabilité, une ordonnance ou une boîte ne peut pas être vérifiée au comptoir." },
      { t: 'Décisions à l’aveugle', d: "Les autorités sanitaires voient les épidémies avec des semaines de retard." }
    ],
    layersT: 'Quatre couches. Une seule infrastructure.',
    layersL: "Chaque couche peut être déployée seule. Ensemble, elles forment le socle numérique de santé d’un pays.",
    targetsT: 'Conçue pour l’échelle nationale.',
    targets: [
      { v: '500 M+', l: 'événements cliniques par jour, capacité visée' },
      { v: '99,99 %', l: 'disponibilité visée' },
      { v: '< 200 ms', l: 'temps de réponse API visé' },
      { v: '100 %', l: 'des accès journalisés et vérifiables' }
    ],
    actorsT: 'Une plateforme, six points de vue.',
    vitT: 'VITALIS met le dossier dans la poche du patient.',
    vitL: "Résultats, ordonnances, vaccins, rendez-vous et consentements, dans une application qui fonctionne aussi hors ligne.",
    endT: 'Construisons le système de santé numérique de votre pays.',
    endL: 'Ministères, hôpitaux, partenaires techniques : parlons de votre déploiement.'
  },
  layers: [
    { k: '01', n: 'NHDB Core', r: 'Interopérabilité', d: "Le registre national sur Hyperledger Fabric : identifiant patient unique, annuaire des soignants et des établissements, échanges au standard HL7 FHIR.", f: ['Identifiant santé unique', 'API FHIR R4', 'Annuaire des professionnels', 'Mode hors ligne et synchronisation'] },
    { k: '02', n: 'SANUS', r: 'Soins', d: "Le dossier médical partagé et les outils cliniques des hôpitaux, cliniques et centres de santé.", f: ['Dossier patient partagé', 'Prescription électronique', 'Résultats de laboratoire', 'Imagerie et comptes rendus'] },
    { k: '03', n: 'VeriCare', r: 'Confiance', d: "La couche de vérification : chaque ordonnance, diplôme et lot de médicaments reçoit une empreinte infalsifiable.", f: ['Ancrage Hyperledger Fabric', 'Vérification par QR code', 'Traçabilité des médicaments', 'Journal d’audit immuable'] },
    { k: '04', n: 'VITALIS', r: 'Citoyen', d: "L’application du patient : son dossier, ses consentements et ses rendez-vous, sur son téléphone.", f: ['Carnet de santé mobile', 'Gestion des consentements', 'Rappels de vaccination', 'Téléconsultation'] }
  ],
  platform: {
    eyebrow: 'Plateforme NHDB', h: 'L’architecture d’un système de santé numérique.',
    l: "Les données entrent par les établissements, sont normalisées par le Core, vérifiées par VeriCare et rendues au patient par VITALIS.",
    flowT: 'Comment circule une donnée', flow: [
      { t: 'Saisie', d: 'Un médecin enregistre une consultation dans SANUS.' },
      { t: 'Normalisation', d: 'Le Core la convertit au format FHIR et la rattache à l’identifiant du patient.' },
      { t: 'Empreinte', d: 'VeriCare calcule une empreinte et l’ancre sur le registre Hyperledger Fabric.' },
      { t: 'Accès', d: 'Le patient la consulte dans VITALIS et décide qui peut la voir.' }
    ],
    mapT: 'Flux de données', mapL: 'Les échanges entre acteurs, en temps réel. Les données personnelles ne quittent jamais le territoire national.'
  },
  solutions: {
    eyebrow: 'Solutions', h: 'Des réponses pour chaque étape du parcours de soins.',
    items: [
      { k: 'Care', t: 'Soins coordonnés', d: "Un dossier unique partagé entre généralistes, spécialistes et urgences.", u: ['Transfert d’un patient entre deux hôpitaux sans ressaisie', 'Allergies et traitements visibles dès l’admission', 'Lettres de liaison automatiques'] },
      { k: 'Diagnostic', t: 'Laboratoire et imagerie', d: "Les résultats arrivent directement dans le dossier et chez le prescripteur.", u: ['Résultats transmis dès validation', 'Alertes sur valeurs critiques', 'Historique comparé des examens'] },
      { k: 'Santé publique', t: 'Surveillance épidémiologique', d: "Des indicateurs agrégés et anonymisés pour piloter la politique de santé.", u: ['Détection précoce des foyers', 'Couverture vaccinale par district', 'Suivi des stocks de médicaments'] },
      { k: 'Citoyen', t: 'Santé du citoyen', d: "Le patient accède à ses données et contrôle leur partage.", u: ['Carnet de vaccination numérique', 'Ordonnances vérifiables en pharmacie', 'Prise de rendez-vous'] }
    ]
  },
  actors: {
    eyebrow: 'Pour qui', h: 'Chaque acteur voit ce dont il a besoin. Rien de plus.',
    items: [
      { k: 'gov', t: 'Ministères de la santé', n: 'Piloter avec des données fiables.', g: ['Tableaux de bord nationaux', 'Indicateurs anonymisés', 'Souveraineté des données'] },
      { k: 'hos', t: 'Hôpitaux et cliniques', n: 'Soigner sans ressaisir.', g: ['Dossier patient partagé', 'Interopérabilité avec l’existant', 'Facturation simplifiée'] },
      { k: 'doc', t: 'Médecins et soignants', n: 'Voir l’historique complet en un regard.', g: ['Synthèse patient', 'Prescription électronique', 'Diplôme vérifié'] },
      { k: 'lab', t: 'Laboratoires et pharmacies', n: 'Recevoir et vérifier en un scan.', g: ['Ordonnances vérifiables', 'Traçabilité des lots', 'Envoi automatique des résultats'] },
      { k: 'ins', t: 'Assureurs et mutuelles', n: 'Rembourser plus vite, frauder moins.', g: ['Actes vérifiés', 'Tiers payant', 'Détection des doublons'] },
      { k: 'pat', t: 'Patients et citoyens', n: 'Garder la main sur sa santé.', g: ['Dossier mobile', 'Consentements', 'Rappels et rendez-vous'] }
    ]
  },
  vericare: {
    eyebrow: 'VeriCare', h: 'La preuve, intégrée à chaque acte de soin.',
    l: "VeriCare n’enregistre aucune donnée médicale sur le registre Hyperledger Fabric. Seule une empreinte cryptographique y est ancrée, ce qui suffit à prouver qu’un document n’a pas été modifié.",
    steps: [
      { t: 'Émission', d: 'Le médecin signe une ordonnance.' },
      { t: 'Empreinte', d: 'Une empreinte SHA-256 est calculée.' },
      { t: 'Ancrage', d: 'L’empreinte est inscrite sur le registre.' },
      { t: 'Vérification', d: 'Le pharmacien scanne le QR code.' }
    ],
    uses: [
      { t: 'Ordonnances', d: 'Impossible de falsifier un dosage ou de réutiliser une ordonnance.' },
      { t: 'Médicaments', d: 'Chaque lot est suivi du fabricant au comptoir.' },
      { t: 'Diplômes', d: 'Le droit d’exercer de chaque soignant se vérifie en un scan.' },
      { t: 'Certificats', d: 'Vaccination, naissance et décès deviennent vérifiables partout.' }
    ],
    scan: { ok: 'Ordonnance authentique', by: 'Dr A. Mbarga · CHU de Yaoundé', at: 'Ancrée le 02/12/2026 · bloc 4 812 309' }
  },
  vitalis: {
    eyebrow: 'VITALIS', h: 'Votre santé. Dans votre main.',
    l: "L’application patient de NHDB. Gratuite, disponible sur iOS et Android, utilisable hors connexion.",
    feats: [
      { t: 'Tout votre dossier', d: 'Consultations, résultats, imagerie et traitements au même endroit.' },
      { t: 'Vous décidez', d: 'Accordez et retirez l’accès à votre dossier, médecin par médecin.' },
      { t: 'Jamais en retard', d: 'Rappels de vaccins, de traitements et de rendez-vous.' },
      { t: 'Partout', d: 'Fonctionne hors ligne et se synchronise dès que le réseau revient.' }
    ],
    app: { hi: 'Bonjour, Aïcha', next: 'Prochain rendez-vous', appt: 'Dr Nkoulou · Cardiologie', when: 'Mar. 9 déc. · 10:30', res: 'Derniers résultats', items: [{ n: 'Glycémie', v: '0,92 g/L', s: 'Normal' }, { n: 'Hémoglobine', v: '13,1 g/dL', s: 'Normal' }, { n: 'Cholestérol LDL', v: '1,62 g/L', s: 'À surveiller' }], vax: 'Rappel tétanos', vaxD: 'Dans 3 semaines', share: 'Accès partagés', shareD: '2 médecins' }
  },
  data: {
    eyebrow: 'Données et conformité', h: 'Les données de santé d’un pays restent dans ce pays.',
    principles: [
      { t: 'Souveraineté', d: 'Hébergement sur le territoire national, sous le contrôle des autorités sanitaires.' },
      { t: 'Consentement', d: 'Le patient autorise chaque accès. Les urgences suivent une procédure tracée.' },
      { t: 'Chiffrement', d: 'Chiffrement de bout en bout, au repos et en transit.' },
      { t: 'Traçabilité', d: 'Chaque lecture est journalisée et consultable par le patient.' },
      { t: 'Minimisation', d: 'Chaque acteur ne voit que les données nécessaires à son rôle.' },
      { t: 'Anonymisation', d: 'Les statistiques de santé publique sont calculées sur des données agrégées.' }
    ],
    stdT: 'Référentiels visés',
    std: ['HL7 FHIR R4', 'ISO 27001', 'ISO 27799', 'RGPD', 'Convention de Malabo', 'OpenID Connect']
  },
  resources: {
    eyebrow: 'Développeurs', h: 'Construisez sur NHDB.',
    l: "Une API FHIR standard, des SDK et un environnement de test pour connecter votre logiciel en quelques jours.",
    docs: [
      { t: 'Référence API', d: 'Toutes les ressources FHIR exposées.' },
      { t: 'Démarrage rapide', d: 'Première requête en dix minutes.' },
      { t: 'SDK', d: 'JavaScript, Python, Kotlin, Swift.' },
      { t: 'Bac à sable', d: 'Données synthétiques pour tester.' },
      { t: 'Statut', d: 'Disponibilité des services en direct.' },
      { t: 'Journal des versions', d: 'Les nouveautés de chaque version.' }
    ]
  },
  about: {
    eyebrow: 'À propos', h: 'Nous construisons l’infrastructure de santé que l’Afrique mérite.',
    l: "NHDB est conçue par Synthi AI avec des ministères, des hôpitaux et des soignants, pour qu’aucun patient ne soit soigné sans son historique.",
    values: [
      { t: 'Le patient d’abord', d: 'Chaque décision produit se juge à son effet sur le soin.' },
      { t: 'Souverain par conception', d: 'Les pays gardent le contrôle de leurs données et de leur infrastructure.' },
      { t: 'Ouvert', d: 'Standards ouverts, aucune dépendance propriétaire.' }
    ]
  },
  contact: {
    eyebrow: 'Contact', h: 'Parlons de votre projet.',
    f: { name: 'Nom complet', org: 'Organisation', email: 'Email professionnel', type: 'Vous êtes', msg: 'Votre message', send: 'Envoyer', sent: 'Merci. Nous revenons vers vous sous 48 heures.' },
    types: ['Ministère / agence', 'Hôpital / clinique', 'Laboratoire / pharmacie', 'Assureur', 'Développeur', 'Autre'],
    ch: [{ t: 'Partenariats', v: 'contact@synthi-ai.com' }, { t: 'Support', v: 'support@synthi-ai.com' }]
  },
  fabric: {
    eyebrow: 'Technologie', h: 'Bâtie sur Hyperledger Fabric.',
    l: "NHDB repose sur Hyperledger Fabric, le registre distribué permissionné de la Linux Foundation. Chaque hôpital, laboratoire, assureur et ministère opère ses propres nœuds, et aucune transaction n’est inscrite sans l’accord du réseau.",
    flowT: 'Exécuter, ordonner, valider',
    flow: [
      { t: 'Exécution', d: 'Les pairs des organisations concernées simulent la transaction avec le chaincode et la signent.' },
      { t: 'Ordonnancement', d: 'Le service d’ordonnancement Raft regroupe les transactions endossées en blocs.' },
      { t: 'Validation', d: 'Chaque pair vérifie la politique d’endossement avant d’inscrire le bloc dans son registre.' }
    ],
    caps: [
      { t: 'Canaux', d: 'Un registre séparé par périmètre : soins, assurance, santé publique.' },
      { t: 'Collections privées', d: 'Les données médicales restent chez les organisations autorisées. Seule une empreinte est partagée.' },
      { t: 'Chaincode', d: 'Les règles de consentement et de prescription s’exécutent comme contrats intelligents.' },
      { t: 'Identités MSP', d: 'Chaque soignant et établissement signe avec un certificat émis par une autorité nationale.' },
      { t: 'Consensus Raft', d: 'Tolérance aux pannes, finalité immédiate, aucune cryptomonnaie.' },
      { t: 'HL7 FHIR R4', d: 'Les données cliniques circulent au standard international.' }
    ],
    sceneT: 'Réseau NHDB', sceneS: 'Pairs, ordonnanceurs et canaux · visualisation',
    legend: ['Pairs des organisations', 'Service d’ordonnancement', 'Transactions'],
    block: 'Bloc'
  },
  menu: [
    { l: 'Plateforme', cols: [
      { h: 'Les quatre couches', items: [
        { l: 'NHDB Core', d: 'Registre national, identifiant unique, API FHIR', p: 'platform' },
        { l: 'SANUS', d: 'Dossier médical partagé et outils cliniques', p: 'platform' },
        { l: 'VeriCare', d: 'Preuve et traçabilité sur Hyperledger Fabric', p: 'vericare' },
        { l: 'VITALIS', d: 'L’application du patient', p: 'vitalis' } ] },
      { h: 'Technologie', items: [
        { l: 'Architecture', d: 'Le parcours d’une donnée, de la saisie au patient', p: 'platform', a: 'flow' },
        { l: 'Hyperledger Fabric', d: 'Fabric et Indy : fonctionnement et flux', p: 'ledger' },
        { l: 'Flux de données', d: 'Les échanges entre acteurs en temps réel', p: 'platform', a: 'map' },
        { l: 'NHDB Intelligence', d: 'L’IA au service du soignant', p: 'intel' },
        { l: 'Recherche et entrepôt', d: 'Stockage, pseudonymisation, export', p: 'research' },
        { l: 'Sécurité et conformité', d: 'Souveraineté, chiffrement, consentement', p: 'data' } ] } ],
      feat: { k: 'Vue d’ensemble', t: 'L’architecture NHDB en 3D', d: 'Explorez les quatre couches, une par une.', p: 'platform' } },
    { l: 'Solutions', cols: [
      { h: 'Par besoin', items: [
        { l: 'Soins coordonnés', d: 'Un dossier unique entre tous les soignants', p: 'solutions', tab: 0 },
        { l: 'Laboratoire et imagerie', d: 'Résultats transmis dès validation', p: 'solutions', tab: 1 },
        { l: 'Santé publique', d: 'Surveillance et pilotage national', p: 'solutions', tab: 2 },
        { l: 'Santé du citoyen', d: 'Le patient maître de ses données', p: 'solutions', tab: 3 } ] },
      { h: 'Par acteur', items: [
        { l: 'Ministères de la santé', d: 'Piloter avec des données fiables', p: 'actors', a: 'actor-gov' },
        { l: 'Hôpitaux et cliniques', d: 'Soigner sans ressaisir', p: 'actors', a: 'actor-hos' },
        { l: 'Médecins et soignants', d: 'L’historique complet en un regard', p: 'actors', a: 'actor-doc' },
        { l: 'Laboratoires et pharmacies', d: 'Recevoir et vérifier en un scan', p: 'actors', a: 'actor-lab' },
        { l: 'Assureurs et mutuelles', d: 'Rembourser plus vite', p: 'actors', a: 'actor-ins' },
        { l: 'Patients et citoyens', d: 'Garder la main sur sa santé', p: 'actors', a: 'actor-pat' } ] } ],
      feat: { k: 'Récit', t: 'Le parcours d’Aïcha', d: 'Une journée de soins, de la consultation au remboursement.', p: 'home', a: 'journey' } },
    { l: 'VITALIS', p: 'vitalis' },
    { l: 'Développeurs', cols: [
      { h: 'Construire', items: [
        { l: 'Référence API', d: 'Toutes les ressources FHIR exposées', p: 'resources', a: 'docs' },
        { l: 'Démarrage rapide', d: 'Première requête en dix minutes', p: 'resources', a: 'docs' },
        { l: 'SDK', d: 'JavaScript, Python, Kotlin, Swift', p: 'resources', a: 'docs' },
        { l: 'Bac à sable', d: 'Données synthétiques pour tester', p: 'resources', a: 'docs' } ] },
      { h: 'Exploiter', items: [
        { l: 'Statut des services', d: 'Disponibilité en direct', p: 'resources', a: 'docs' },
        { l: 'Journal des versions', d: 'Les nouveautés de chaque version', p: 'resources', a: 'docs' } ] } ],
      feat: { k: 'API', t: 'HL7 FHIR R4, prêt à l’emploi', d: 'Connectez votre logiciel en quelques jours.', p: 'resources' } },
    { l: 'Entreprise', cols: [
      { h: 'NHDB', items: [
        { l: 'À propos', d: 'Notre mission et nos valeurs', p: 'about' },
        { l: 'Données et confiance', d: 'Comment nous protégeons les données', p: 'data' },
        { l: 'Contact', d: 'Parler à notre équipe', p: 'contact' } ] } ],
      feat: { k: 'Partenariats', t: 'Déployer NHDB dans votre pays', d: 'Ministères, bailleurs, intégrateurs.', p: 'contact' } }
  ],
  journey: {
    eyebrow: 'Le parcours d’Aïcha', h: 'Une journée de soins. Un seul dossier.',
    l: 'Aïcha, 38 ans, vit à Bafoussam. Voici ce que NHDB change pour elle, étape par étape.',
    next: 'Suivant', sov: { eyebrow: 'Souveraineté', h: 'Les données de santé d’un pays lui appartiennent.', items: [{ v: '100 %', t: 'hébergé sur le territoire national' }, { v: '0', t: 'donnée médicale inscrite sur le registre' }, { v: '1', t: 'autorité de certification nationale' }], cta: 'Notre approche des données' },
    steps: [
      { time: '08:10', who: 'Centre de santé de Bafoussam', t: 'Consultation', d: 'L’infirmière scanne la carte d’Aïcha. Ses antécédents, allergies et traitements s’affichent avant même qu’elle ne s’assoie.', layer: 'SANUS', ev: 'Dossier ouvert · consentement vérifié' },
      { time: '08:35', who: 'Dr Fotso, médecin généraliste', t: 'Prescription', d: 'Le médecin demande un bilan sanguin et prescrit un traitement. L’ordonnance est signée avec son certificat professionnel.', layer: 'VeriCare', ev: 'Ordonnance RX-08841 ancrée' },
      { time: '10:20', who: 'Laboratoire régional', t: 'Analyse', d: 'Le laboratoire reçoit la demande sans papier. Les résultats sont validés puis transmis au médecin et à Aïcha.', layer: 'NHDB Core', ev: 'Résultat FHIR créé et partagé' },
      { time: '11:05', who: 'Pharmacie du Marché', t: 'Délivrance', d: 'Le pharmacien scanne le QR code. L’ordonnance est authentique, jamais utilisée, et chaque boîte est tracée jusqu’au fabricant.', layer: 'VeriCare', ev: 'Lot vérifié · ordonnance délivrée' },
      { time: '11:06', who: 'Mutuelle santé', t: 'Remboursement', d: 'L’acte vérifié déclenche le tiers payant. Aïcha ne paie que sa part.', layer: 'NHDB Core', ev: 'Prise en charge validée' },
      { time: '18:30', who: 'Aïcha, chez elle', t: 'Suivi', d: 'Dans VITALIS, Aïcha consulte ses résultats, ses rappels de traitement et la liste de ceux qui ont ouvert son dossier.', layer: 'VITALIS', ev: '3 accès journalisés' },
      { time: 'J+7', who: 'Ministère de la santé', t: 'Santé publique', d: 'Ses données, anonymisées et agrégées avec des milliers d’autres, aident à repérer une hausse du diabète dans la région.', layer: 'NHDB Core', ev: 'Indicateur régional mis à jour' }
    ]
  },
  detail: {
    before: 'Aujourd’hui', after: 'Avec NHDB', wf: 'Le déroulé',
    actors: {
      gov: { b: 'Des statistiques consolidées à la main, avec des mois de retard.', a: 'Des indicateurs agrégés chaque jour, par district, sans donnée nominative.', v: 'J+1', m: 'délai visé des indicateurs nationaux' },
      hos: { b: 'Chaque admission repart de zéro et les examens sont refaits.', a: 'Le dossier suit le patient d’un établissement à l’autre.', v: '0', m: 'ressaisie visée lors d’un transfert' },
      doc: { b: 'Le médecin reconstitue les antécédents en interrogeant le patient.', a: 'Synthèse, allergies et traitements visibles dès l’ouverture du dossier.', v: '< 3 s', m: 'pour afficher la synthèse patient (visé)' },
      lab: { b: 'Ordonnances papier, résultats remis en main propre, médicaments falsifiés.', a: 'Demandes électroniques, résultats transmis, lots tracés jusqu’au fabricant.', v: '1 scan', m: 'pour vérifier une ordonnance' },
      ins: { b: 'Remboursements lents, actes fictifs, doublons.', a: 'Chaque acte remboursé est vérifié sur le registre.', v: '100 %', m: 'des actes vérifiables (visé)' },
      pat: { b: 'Un carnet papier, souvent perdu, jamais complet.', a: 'Un dossier complet dans VITALIS, et le contrôle de qui y accède.', v: '24/7', m: 'accès au dossier, même hors ligne' }
    },
    wfs: [
      [{ t: 'Admission', d: 'Identification par l’identifiant santé unique.' }, { t: 'Synthèse', d: 'Antécédents et allergies affichés.' }, { t: 'Soins', d: 'Actes et prescriptions saisis dans SANUS.' }, { t: 'Sortie', d: 'Lettre de liaison envoyée au médecin traitant.' }],
      [{ t: 'Demande', d: 'Prescription électronique de l’examen.' }, { t: 'Prélèvement', d: 'Échantillon lié au dossier.' }, { t: 'Validation', d: 'Résultat signé par le biologiste.' }, { t: 'Diffusion', d: 'Envoi au prescripteur et au patient.' }],
      [{ t: 'Collecte', d: 'Événements cliniques anonymisés.' }, { t: 'Agrégation', d: 'Indicateurs calculés par district.' }, { t: 'Alerte', d: 'Seuils épidémiques détectés.' }, { t: 'Décision', d: 'Tableau de bord du ministère.' }],
      [{ t: 'Inscription', d: 'Identifiant santé activé dans VITALIS.' }, { t: 'Consentement', d: 'Choix des soignants autorisés.' }, { t: 'Suivi', d: 'Résultats et rappels.' }, { t: 'Contrôle', d: 'Journal des accès consultable.' }]
    ]
  },
  foot: { tag: 'L’infrastructure numérique de santé, souveraine et vérifiable.', legal: 'Mentions légales', privacy: 'Confidentialité', copy: '© 2026 Synthi AI' }
};

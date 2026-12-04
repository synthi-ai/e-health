export default {
  intel: {
    eyebrow: 'NHDB Intelligence',
    h: 'L’IA médicale d’un pays, entraînée et hébergée chez lui.',
    l: 'Lire les dossiers, comprendre les comptes rendus, coder les actes, repérer les épidémies. NHDB Intelligence réunit les modèles dont un système de santé a besoin, sur ses propres serveurs, sous le contrôle de ses soignants.',
    a: 'Voir les cas d’usage', b: 'Parler à un expert',
    nlpT: 'Compréhension du texte clinique', nlpH: 'Un compte rendu devient une donnée structurée.', nlpL: 'Les modèles repèrent les maladies, médicaments, doses, examens et antécédents dans un texte libre, puis les relient aux terminologies internationales.',
    doc: [
      ['Patiente de 38 ans, ', null], ['hypertendue', 'pb'], [' connue, traitée par ', null], ['amlodipine 5 mg', 'rx'], [' une fois par jour. Consulte pour ', null], ['fièvre', 'sy'], [' depuis ', null], ['3 jours', 'tm'], [' et ', null], ['céphalées', 'sy'], ['. ', null], ['TDR paludisme', 'ex'], [' positif. ', null], ['Glycémie à jeun', 'ex'], [' à 1,32 g/L. Pas d’', null], ['allergie', 'neg'], [' connue. Mise sous ', null], ['artéméther-luméfantrine', 'rx'], [' pendant 3 jours.', null]
    ],
    legend: { pb: 'Problème', rx: 'Médicament', sy: 'Symptôme', ex: 'Examen', tm: 'Durée', neg: 'Négation' },
    codes: [['Hypertension', 'CIM-10 I10', 'SNOMED 38341003'], ['Paludisme', 'CIM-10 B54', 'SNOMED 61462000'], ['Amlodipine', 'ATC C08CA01', 'RxNorm 17767'], ['Artéméther-luméfantrine', 'ATC P01BF01', 'RxNorm 847627'], ['Glycémie à jeun', 'LOINC 1558-6', 'Valeur 1,32 g/L']],
    modT: 'Les modules', modH: 'Huit briques, un seul socle.',
    mods: [
      { k: 'NLP CLINIQUE', t: 'Extraction d’entités', d: 'Maladies, médicaments, doses, examens, antécédents et négations repérés dans le texte libre.' },
      { k: 'LLM MÉDICAL', t: 'Modèle de langage médical', d: 'Résumés de dossier, réponses cliniques sourcées et rédaction de courriers, en français et en anglais.' },
      { k: 'SCRIBE', t: 'Notes de consultation', d: 'La conversation devient une note structurée que le soignant relit et signe.' },
      { k: 'DÉSIDENTIFICATION', t: 'Anonymisation du texte et des images', d: 'Noms, adresses, numéros et dates retirés des documents avant tout usage secondaire.' },
      { k: 'VISION', t: 'Lecture des documents', d: 'Ordonnances, résultats et carnets papier numérisés, lus et convertis en HL7 FHIR.' },
      { k: 'CODAGE', t: 'Codification automatique', d: 'CIM-10, CIM-11, SNOMED CT, LOINC et ATC proposés au codeur, avec leur justification.' },
      { k: 'PARCOURS', t: 'Parcours patient', d: 'Chaque patient reconstitué dans le temps à partir de toutes ses sources, pour la recherche et le pilotage.' },
      { k: 'ATELIER', t: 'Atelier d’annotation', d: 'Les médecins du pays corrigent et annotent. Leurs corrections améliorent les modèles nationaux.' }
    ],
    pipeT: 'Du papier au dossier', pipeH: 'Ce qui arrive à un document, étape par étape.',
    pipe: [
      { k: 'CAPTURE', t: 'Numérisation', d: 'Le résultat papier est photographié au guichet du laboratoire.' },
      { k: 'VISION', t: 'Lecture', d: 'Le texte, les tableaux et les valeurs sont extraits.' },
      { k: 'NLP', t: 'Compréhension', d: 'Chaque valeur est reliée à son examen, son unité et sa norme.' },
      { k: 'CODAGE', t: 'Codification', d: 'L’examen reçoit son code LOINC.' },
      { k: 'FHIR', t: 'Structuration', d: 'Une ressource Observation est créée.' },
      { k: 'SANUS', t: 'Dossier', d: 'Le résultat rejoint le dossier, visible du médecin et du patient.' }
    ],
    casesT: 'Cas d’usage', casesH: 'Ce que l’IA change pour chaque acteur.',
    cases: [
      { who: 'Ministère de la santé', t: 'Surveillance syndromique', d: 'Les motifs de consultation de tous les centres sont lus chaque nuit. Une hausse inhabituelle de fièvres dans un district déclenche une alerte.', r: 'Alerte avant la confirmation biologique', img: 0 },
      { who: 'Hôpital régional', t: 'Codage des séjours', d: 'Les comptes rendus de sortie sont codés automatiquement. Le département d’information médicale valide au lieu de ressaisir.', r: 'Codeur assisté, facturation plus rapide', img: 1 },
      { who: 'Médecin généraliste', t: 'Consultation sans clavier', d: 'Le scribe rédige la note pendant que le médecin regarde son patient. Il relit, corrige et signe.', r: 'Plus de temps avec le patient', img: 2 },
      { who: 'Laboratoire', t: 'Résultats papier numérisés', d: 'Les résultats des laboratoires non connectés sont photographiés, lus et intégrés au dossier.', r: 'Aucun résultat perdu', img: 3 },
      { who: 'Assureur', t: 'Contrôle des demandes', d: 'Les demandes incohérentes avec le dossier ou en double sont signalées, preuve VeriCare à l’appui.', r: 'Contrôle ciblé au lieu d’un contrôle total', img: 4 },
      { who: 'Chercheur', t: 'Constitution de cohortes', d: 'Une question en langage courant devient une requête sur les données anonymisées de l’entrepôt.', r: 'Cohorte constituée en jours', img: 5 }
    ],
    govT: 'Gouvernance des modèles', govH: 'Une IA que les soignants peuvent contrôler.',
    gov: [
      { t: 'Hébergée dans le pays', d: 'Entraînement et inférence sur les serveurs nationaux. Aucune donnée de santé n’est envoyée à un service externe.' },
      { t: 'Validée par un humain', d: 'Aucune suggestion n’entre dans le dossier sans la signature d’un professionnel.' },
      { t: 'Explicable', d: 'Chaque résultat renvoie au passage du texte ou à la source qui le justifie.' },
      { t: 'Évaluée localement', d: 'Chaque modèle est mesuré sur des données du pays, par sous-groupe, avant et après déploiement.' },
      { t: 'Versionnée et tracée', d: 'Version du modèle, date et utilisateur enregistrés pour chaque prédiction.' },
      { t: 'Améliorée par les soignants', d: 'Les corrections faites dans l’atelier d’annotation alimentent les versions suivantes.' }
    ]
  },
  research: {
    eyebrow: 'Stockage et recherche',
    h: 'Des données de santé qui servent la science, sans exposer un seul patient.',
    l: 'NHDB conserve les dossiers du pays sur ses serveurs et ouvre aux chercheurs accrédités un accès encadré à des données anonymisées.',
    a: 'Déposer un projet de recherche', b: 'Lire la charte d’accès',
    story: [
      { k: 'AUJOURD’HUI', t: 'Des données qui dorment.', d: 'Les registres papier, les logiciels non connectés et les fichiers dispersés rendent chaque étude longue et coûteuse. Beaucoup de décisions de santé reposent encore sur des études menées sur d’autres populations.', img: 0 },
      { k: 'LE COFFRE', t: 'Tout est conservé, au même endroit, dans le pays.', d: 'Chaque dossier versé dans SANUS est chiffré, répliqué entre deux centres de données nationaux et sauvegardé chaque jour.', img: 1 },
      { k: 'LE GUICHET', t: 'Un chercheur dépose une question.', d: 'Il décrit son protocole, joint l’avis de son comité d’éthique et précise les variables dont il a besoin, pas une de plus.', img: 2 },
      { k: 'L’ANONYMAT', t: 'Les patients disparaissent des données.', d: 'Identifiants retirés, dates décalées, lieux regroupés, petits effectifs masqués. Les patients qui ont refusé la recherche sont exclus automatiquement.', img: 3 },
      { k: 'L’ESPACE SÉCURISÉ', t: 'Les analyses se font sur place.', d: 'Le chercheur travaille dans un espace isolé, avec ses outils habituels. Seuls les résultats agrégés peuvent en sortir, après contrôle.', img: 4 },
      { k: 'LA PREUVE', t: 'Chaque accès laisse une trace.', d: 'Qui a eu accès à quoi, quand et pour quel protocole est inscrit sur Hyperledger Fabric. Le patient peut le consulter dans VITALIS.', img: 5 }
    ],
    storeT: 'Architecture de stockage', storeH: 'Trois niveaux de conservation, deux sites, une seule règle.',
    tiers: [
      { k: 'CHAUD', t: 'Dossier vivant', d: 'Données des 24 derniers mois, accessibles en temps réel aux soignants.', s: 'SSD chiffré · réplication synchrone' },
      { k: 'TIÈDE', t: 'Entrepôt de recherche', d: 'Copie anonymisée au format OMOP, mise à jour chaque nuit.', s: 'Stockage colonne · Parquet' },
      { k: 'FROID', t: 'Archive légale', d: 'Conservation sur la durée fixée par la loi, suppression tracée à l’échéance.', s: 'Stockage objet · immuable' }
    ],
    sites: ['Centre de données principal', 'Centre de données de secours'],
    catT: 'Catalogue', catH: 'Les jeux de données disponibles.', catNote: 'Exemple illustratif. Les volumes réels seront publiés à l’ouverture.',
    catCols: ['Jeu de données', 'Période', 'Format', 'Accès'],
    cat: [
      ['Consultations de soins primaires', '2024 à aujourd’hui', 'OMOP · FHIR', 'Ouvert'],
      ['Résultats de laboratoire', '2024 à aujourd’hui', 'OMOP · LOINC', 'Ouvert'],
      ['Prescriptions et délivrances', '2025 à aujourd’hui', 'OMOP · ATC', 'Sur demande'],
      ['Santé maternelle et infantile', '2025 à aujourd’hui', 'FHIR', 'Sur demande'],
      ['Imagerie médicale', '2026', 'DICOM désidentifié', 'En préparation']
    ],
    casesT: 'Cas d’usage', casesH: 'Ce que la recherche peut enfin étudier.',
    cases: [
      { k: 'ÉPIDÉMIOLOGIE', t: 'Paludisme et saisons', d: 'Suivre l’incidence par district et par semaine pour planifier les campagnes de prévention.' },
      { k: 'MALADIES CHRONIQUES', t: 'Diabète et hypertension', d: 'Mesurer la prévalence réelle et l’observance des traitements, région par région.' },
      { k: 'PHARMACOVIGILANCE', t: 'Effets indésirables', d: 'Repérer un signal sur un médicament à partir des prescriptions et des consultations qui suivent.' },
      { k: 'SANTÉ MATERNELLE', t: 'Grossesses à risque', d: 'Identifier les facteurs associés aux complications pour mieux orienter le suivi prénatal.' },
      { k: 'ESSAIS CLINIQUES', t: 'Recrutement', d: 'Estimer en quelques heures le nombre de patients éligibles, puis les inviter par VITALIS s’ils l’ont accepté.' },
      { k: 'IA', t: 'Modèles nationaux', d: 'Entraîner et évaluer des modèles sur des données qui ressemblent aux patients du pays.' }
    ],
    pathT: 'Le parcours du chercheur', pathH: 'De la question à la publication.',
    path: [
      { w: 'Semaine 1', t: 'Dépôt du projet', d: 'Protocole, avis éthique, variables demandées.' },
      { w: 'Semaine 2', t: 'Revue', d: 'Le comité d’accès vérifie la finalité et la minimisation.' },
      { w: 'Semaine 3', t: 'Extraction', d: 'Le jeu anonymisé est préparé dans un espace dédié.' },
      { w: 'Semaines 4 à 12', t: 'Analyse', d: 'Travail dans l’espace sécurisé, avec R, Python ou SQL.' },
      { w: 'Fin', t: 'Publication', d: 'Résultats agrégés contrôlés, puis restitués au ministère.' }
    ],
    rulesT: 'La charte', rules: [
      { t: 'Consentement d’abord', d: 'Les dossiers des patients qui ont refusé l’usage pour la recherche sont exclus automatiquement.' },
      { t: 'Rien ne sort en clair', d: 'Seuls des résultats agrégés, contrôlés, quittent l’espace sécurisé.' },
      { t: 'Minimisation', d: 'Chaque projet reçoit uniquement les variables nécessaires à sa question.' },
      { t: 'Retour au pays', d: 'Les résultats sont restitués au ministère et publiés pour les soignants.' }
    ]
  },
  contact: {
    eyebrow: 'Contact', h: 'Parlons de votre système de santé.', l: 'Ministère, hôpital, laboratoire, assureur ou chercheur : dites-nous où vous en êtes, une personne de l’équipe NHDB vous répond sous deux jours ouvrés.',
    proof: [{ t: 'Un interlocuteur dédié', d: 'Une seule personne suit votre projet, du premier appel au déploiement.' }, { t: 'Un pilote cadré', d: 'Un périmètre, une durée et des indicateurs fixés ensemble avant de commencer.' }, { t: 'Vos données restent chez vous', d: 'Hébergement national dès le pilote, sans exception.' }],
    formT: 'Contacter l’équipe', step: 'Étape', of: 'sur',
    q1: 'Vous représentez', roles: ['Ministère ou agence', 'Hôpital ou clinique', 'Laboratoire ou pharmacie', 'Assureur ou mutuelle', 'Recherche', 'Développeur', 'Autre'],
    q2: 'Ce qui vous intéresse', topics: ['Dossier patient SANUS', 'VeriCare et Hyperledger Fabric', 'Application VITALIS', 'NHDB Intelligence', 'Accès aux données de recherche', 'API et intégration'],
    first: 'Prénom', last: 'Nom', email: 'Email professionnel', org: 'Organisation', country: 'Pays', countries: ['Cameroun', 'Côte d’Ivoire', 'Sénégal', 'Gabon', 'République du Congo', 'Tchad', 'Autre pays'], msg: 'Votre projet en quelques lignes', msgPh: 'Contexte, nombre d’établissements, échéance…',
    next: 'Continuer', back: 'Retour', send: 'Envoyer la demande', legal: 'En envoyant ce formulaire, vous acceptez que NHDB utilise ces informations pour vous répondre. Rien n’est partagé avec des tiers.',
    sentT: 'Demande envoyée.', sentL: 'Merci. Voici la suite.', sentSteps: ['Sous 2 jours ouvrés : un email de votre interlocuteur.', 'Un appel de 30 minutes pour comprendre votre contexte.', 'Une proposition de pilote écrite.'], again: 'Envoyer une autre demande',
    routeT: 'Autres demandes', routes: [
      { k: 'SUPPORT', t: 'Support technique', d: 'Établissement déjà connecté : incident, accès, intégration.', v: 'support@synthi-ai.com', s: 'Support' },
      { k: 'RECHERCHE', t: 'Accès aux données', d: 'Déposer un protocole de recherche ou poser une question sur la charte.', v: 'contact@synthi-ai.com', s: 'Recherche' },
      { k: 'DÉVELOPPEURS', t: 'API et bac à sable', d: 'Obtenir des clés de test et l’accès à la documentation.', v: 'support@synthi-ai.com', s: 'API' },
      { k: 'PRESSE', t: 'Presse et médias', d: 'Interviews, éléments de marque, informations sur le projet.', v: 'contact@synthi-ai.com', s: 'Presse' }
    ],
    faqT: 'Questions fréquentes', faq: [
      { q: 'Combien de temps dure un pilote ?', a: 'En général trois à six mois, sur un périmètre limité : un district, un hôpital ou un réseau de laboratoires.' },
      { q: 'Faut-il remplacer nos logiciels actuels ?', a: 'Non. NHDB se connecte à vos logiciels existants par la passerelle HL7 FHIR. Les établissements sans logiciel peuvent utiliser les outils SANUS.' },
      { q: 'Où sont hébergées les données ?', a: 'Dans le pays, sur des centres de données nationaux ou agréés par le ministère. Aucune donnée de santé ne quitte le territoire.' },
      { q: 'Travaillez-vous avec des pays hors du Cameroun ?', a: 'Oui. L’architecture est conçue pour être déployée par d’autres ministères de la santé, chacun avec son propre hébergement.' }
    ]
  },
  vit: {
    eyebrow: 'VITALIS', h: 'Votre santé, enfin avec vous.', l: 'Résultats, ordonnances, vaccins et consentements dans une seule application. Gratuite, sur iOS et Android, même sans réseau.', dl1: 'Télécharger dans l’', dl2: 'Disponible sur', soon: 'Bientôt disponible',
    tourT: 'Ce que VITALIS fait pour vous', tour: [
      { k: 'DOSSIER', t: 'Toute votre histoire médicale.', d: 'Consultations, hospitalisations, résultats et traitements, quel que soit l’établissement où vous avez été soigné.' },
      { k: 'RÉSULTATS', t: 'Des résultats que vous comprenez.', d: 'Chaque valeur est expliquée simplement, comparée à la norme et suivie dans le temps.' },
      { k: 'ORDONNANCES', t: 'L’ordonnance dans votre poche.', d: 'Présentez le QR code VeriCare au pharmacien. Il vérifie l’ordonnance en une seconde.' },
      { k: 'CONSENTEMENT', t: 'Vous décidez qui voit quoi.', d: 'Autorisez un médecin, retirez l’accès, et consultez la liste de tous ceux qui ont ouvert votre dossier.' },
      { k: 'RAPPELS', t: 'Rien n’est oublié.', d: 'Prises de médicaments, rendez-vous et rappels de vaccins, pour vous et vos proches.' }
    ],
    scr: {
      hi: 'Bonjour, Aïcha', today: 'Aujourd’hui', next: 'Prochain rendez-vous', appt: 'Dr Nkoulou · Cardiologie', when: 'Mar. 9 déc. · 10:30',
      tl: [['12 nov.', 'Consultation', 'CSI de Bafoussam'], ['12 nov.', 'Bilan sanguin', 'Laboratoire régional'], ['3 oct.', 'Vaccin tétanos', 'Centre de santé'], ['18 août', 'Échographie', 'Hôpital régional']],
      resT: 'Glycémie à jeun', resV: '0,92', resU: 'g/L', resN: 'Dans la norme (0,70 à 1,10)', resE: 'Votre glycémie est stable depuis 6 mois.',
      rxT: 'Ordonnance', rxId: 'RX-08841', rxDr: 'Dr Fotso · 12 nov.', rxL: ['Artéméther-luméfantrine', 'Paracétamol 500 mg'], rxV: 'Vérifiée par VeriCare',
      csT: 'Qui a accès', cs: [['Dr Fotso', 'Médecin traitant', true], ['Dr Nkoulou', 'Cardiologue', true], ['Laboratoire régional', 'Résultats uniquement', false]], csLog: '3 accès cette semaine',
      rmT: 'Aujourd’hui', rm: [['08:00', 'Amlodipine 5 mg', true], ['13:00', 'Artéméther-luméfantrine', true], ['20:00', 'Artéméther-luméfantrine', false]], rmK: 'Inès, 4 ans · Rappel ROR dans 12 jours'
    },
    forT: 'Pensée pour tout le monde', forH: 'Une application qui fonctionne là où vous vivez.',
    fors: [
      { k: 'HORS LIGNE', t: 'Sans réseau', d: 'Le dossier reste consultable hors connexion et se synchronise au retour du réseau.' },
      { k: 'LÉGÈRE', t: 'Sur tous les téléphones', d: 'Conçue pour les smartphones d’entrée de gamme et les forfaits limités.' },
      { k: 'FAMILLE', t: 'Pour vos proches', d: 'Gérez le carnet de santé de vos enfants ou d’un parent âgé, avec leur accord.' },
      { k: 'LANGUES', t: 'En français et en anglais', d: 'Textes simples, grands caractères et lecture vocale des résultats.' }
    ],
    privT: 'Confidentialité', privH: 'Vous voyez chaque personne qui a ouvert votre dossier.', privL: 'Chaque accès est inscrit sur Hyperledger Fabric. Personne ne peut l’effacer, pas même nous.',
    log: [['Aujourd’hui · 08:12', 'Dr Fotso', 'Consultation', 'Autorisé'], ['Hier · 16:40', 'Laboratoire régional', 'Dépôt de résultat', 'Autorisé'], ['3 déc. · 11:05', 'Pharmacie du Marché', 'Vérification d’ordonnance', 'Autorisé'], ['1 déc. · 09:30', 'Clinique inconnue', 'Demande d’accès', 'Refusé']],
    endT: 'Votre dossier vous attend.', endL: 'Scannez pour télécharger VITALIS.'
  },
  journey: { auto: 'Lecture auto', pause: 'Pause', record: 'Dossier d’Aïcha', live: 'Événements enregistrés' }
};

export default {
  nav: 'Registres',
  eyebrow: 'Hyperledger Fabric · Hyperledger Indy',
  h: 'La confiance, inscrite dans l’infrastructure.',
  l: 'NHDB repose sur deux registres distribués. Hyperledger Fabric prouve que chaque acte de soin a eu lieu. Hyperledger Indy prouve qui est chaque soignant, chaque établissement et chaque patient. Aucune donnée médicale n’est inscrite sur l’un ou l’autre.',
  a: 'Voir le parcours d’une ordonnance', b: 'Lire les user stories',
  duoT: 'Deux registres, deux rôles',
  duo: [
    { k: 'HYPERLEDGER FABRIC', t: 'Le registre des actes', d: 'Un registre privé, à permissions, partagé entre les organisations du système de santé. Il enregistre l’empreinte de chaque ordonnance, résultat, accès et remboursement.', pts: ['Organisations connues et certifiées', 'Contrats intelligents en Go', 'Canaux et collections privées', 'Consensus Raft, finalité immédiate'] },
    { k: 'HYPERLEDGER INDY', t: 'Le registre des identités', d: 'Un registre public à permissions dédié à l’identité numérique. Il publie les identifiants décentralisés et les schémas d’attestations, jamais les attestations elles-mêmes.', pts: ['Identifiants décentralisés (DID)', 'Attestations vérifiables', 'Preuves à divulgation nulle', 'Révocation publique et instantanée'] }
  ],
  netT: 'Le réseau Fabric', netH: 'Chaque organisation garde sa copie du registre.', netL: 'Les hôpitaux, laboratoires, pharmacies, assureurs et le ministère exploitent leurs propres nœuds. Le service d’ordonnancement, opéré par le ministère, range les transactions en blocs.',
  orgs: [{ k: 'MIN', n: 'Ministère', r: 'Ordonnancement · Autorité de certification' }, { k: 'HOP', n: 'Hôpitaux', r: '2 pairs · endossement' }, { k: 'LAB', n: 'Laboratoires', r: '2 pairs · endossement' }, { k: 'PHA', n: 'Pharmacies', r: '1 pair · lecture et validation' }, { k: 'ASS', n: 'Assureurs', r: '1 pair · lecture' }],
  ord: 'Service d’ordonnancement · Raft',
  txT: 'Une transaction Fabric', txH: 'Exécuter, ordonner, valider.', txL: 'Fabric sépare l’exécution du contrat de son classement. Une transaction n’est inscrite que si les organisations exigées par la politique d’endossement l’ont signée.',
  tx: [
    { k: 'PROPOSITION', t: 'Le client propose', d: 'L’application du médecin envoie la proposition signée « émettre l’ordonnance RX-08841 » aux pairs endosseurs.', lane: 0 },
    { k: 'ENDOSSEMENT', t: 'Les pairs simulent', d: 'Chaque pair exécute le contrat sur sa copie, sans rien écrire, et signe le résultat.', lane: 1 },
    { k: 'SOUMISSION', t: 'Le client rassemble', d: 'Le client vérifie que la politique est respectée (hôpital ET ministère) puis transmet au service d’ordonnancement.', lane: 0 },
    { k: 'ORDONNANCEMENT', t: 'Un bloc est formé', d: 'Les nœuds Raft s’accordent sur l’ordre des transactions et diffusent le bloc à tous les pairs.', lane: 2 },
    { k: 'VALIDATION', t: 'Chaque pair valide', d: 'Signatures et versions sont vérifiées. La transaction valide met à jour l’état mondial.', lane: 1 },
    { k: 'ÉVÉNEMENT', t: 'Le réseau est informé', d: 'Un événement est émis. La pharmacie et VITALIS savent que l’ordonnance existe.', lane: 3 }
  ],
  lanes: ['Application', 'Pairs', 'Ordonnancement', 'Abonnés'],
  chT: 'Canaux et confidentialité', chH: 'Chacun ne voit que ce qui le concerne.',
  chans: [
    { n: 'care-channel', m: 'Hôpitaux, laboratoires, pharmacies, ministère', d: 'Ordonnances, résultats, délivrances', p: 'Collection privée : détails de la prescription entre médecin et pharmacie' },
    { n: 'claims-channel', m: 'Assureurs, hôpitaux, ministère', d: 'Demandes et décisions de remboursement', p: 'Collection privée : montants entre assureur et établissement' },
    { n: 'consent-channel', m: 'Toutes les organisations', d: 'Consentements et journal des accès', p: 'Aucune donnée médicale, uniquement des identifiants pseudonymes' },
    { n: 'supply-channel', m: 'Pharmacies, distributeurs, ministère', d: 'Traçabilité des lots de médicaments', p: 'Collection privée : prix et volumes par distributeur' }
  ],
  ccT: 'Contrats intelligents', ccH: 'Les règles du système, exécutées par le réseau.',
  ccs: [
    { n: 'PrescriptionContract', f: ['Issue(rxHash, prescriberDID)', 'Dispense(rxId, pharmacyDID, lot)', 'Verify(rxId) → status'], d: 'Une ordonnance ne peut être délivrée qu’une fois.' },
    { n: 'ConsentContract', f: ['Grant(patientId, actorDID, scope, until)', 'Revoke(patientId, actorDID)', 'LogAccess(patientId, actorDID, purpose)'], d: 'Aucun accès sans consentement valide.' },
    { n: 'ClaimContract', f: ['Submit(claimHash, actId)', 'Approve(claimId, insurerDID)', 'Flag(claimId, reason)'], d: 'Un acte ne peut être remboursé deux fois.' },
    { n: 'ResearchContract', f: ['Request(protocolHash)', 'Approve(requestId, committeeDID)', 'LogExport(requestId, datasetHash)'], d: 'Chaque export de recherche est tracé.' }
  ],
  indyT: 'Hyperledger Indy', indyH: 'Une identité que l’on prouve sans la montrer.', indyL: 'Trois rôles : l’émetteur délivre une attestation, le détenteur la garde dans son portefeuille, le vérificateur la contrôle. Le registre Indy ne contient que les clés publiques et les schémas.',
  roles: [
    { k: 'ÉMETTEUR', n: 'Ordre national des médecins', d: 'Délivre l’attestation « médecin inscrit » au Dr Fotso.' },
    { k: 'DÉTENTEUR', n: 'Dr Fotso', d: 'Garde l’attestation dans son portefeuille numérique.' },
    { k: 'VÉRIFICATEUR', n: 'Pharmacie du Marché', d: 'Vérifie que le prescripteur est inscrit, sans connaître son numéro d’inscription.' }
  ],
  ledgerBox: 'Registre Indy', ledgerItems: ['DID de l’Ordre', 'Schéma « Médecin inscrit »', 'Définition d’attestation', 'Registre de révocation'],
  zkT: 'Preuve à divulgation nulle', zkQ: 'Le prescripteur est-il un médecin inscrit et non suspendu ?', zkA: ['Inscrit à l’Ordre', 'Non révoqué', 'Spécialité : médecine générale'], zkH: ['Numéro d’inscription', 'Date de naissance', 'Adresse'],
  credsT: 'Attestations émises sur NHDB',
  creds: [
    { i: 'Ordre des médecins', c: 'Médecin inscrit', h: 'Médecins' },
    { i: 'Ordre des pharmaciens', c: 'Pharmacien inscrit', h: 'Pharmaciens' },
    { i: 'Ministère de la santé', c: 'Établissement agréé', h: 'Hôpitaux, laboratoires' },
    { i: 'Assureur', c: 'Carte d’assuré', h: 'Patients' },
    { i: 'Centre de vaccination', c: 'Vaccination', h: 'Patients' }
  ],
  seqT: 'Bout en bout', seqH: 'Une ordonnance, de la signature à la délivrance.',
  actors: ['Dr Fotso', 'VeriCare', 'Indy', 'Fabric', 'Pharmacie', 'VITALIS'],
  seq: [
    { f: 0, t: 1, m: 'Signe l’ordonnance avec son portefeuille' },
    { f: 1, t: 2, m: 'Vérifie l’attestation « médecin inscrit »' },
    { f: 1, t: 3, m: 'Issue(rxHash) · endossement hôpital et ministère' },
    { f: 3, t: 5, m: 'Événement : nouvelle ordonnance' },
    { f: 4, t: 3, m: 'Verify(RX-08841) au scan du QR code' },
    { f: 4, t: 2, m: 'Vérifie l’agrément de la pharmacie' },
    { f: 4, t: 3, m: 'Dispense(RX-08841, lot) · ordonnance close' }
  ],
  usT: 'User stories', usH: 'Ce que chaque acteur peut faire.',
  us: [
    { r: 'Médecin', w: 'signer une ordonnance avec mon identité professionnelle', b: 'la pharmacie sache qu’elle vient bien de moi.', ac: ['Attestation Indy valide requise', 'Empreinte inscrite sur care-channel', 'QR code remis au patient'] },
    { r: 'Pharmacien', w: 'vérifier une ordonnance en un scan', b: 'je ne délivre jamais une fausse ordonnance ou une ordonnance déjà utilisée.', ac: ['Statut lu en moins de 2 secondes', 'Délivrance unique garantie par contrat', 'Lot du médicament enregistré'] },
    { r: 'Patiente', w: 'voir qui a consulté mon dossier', b: 'je garde le contrôle sur mes données.', ac: ['Journal issu de consent-channel', 'Révocation possible dans VITALIS', 'Notification à chaque nouvel accès'] },
    { r: 'Assureur', w: 'vérifier qu’un acte a réellement eu lieu', b: 'je rembourse vite sans fraude.', ac: ['Preuve lue sur claims-channel', 'Doublon refusé par contrat', 'Aucune donnée médicale reçue'] },
    { r: 'Ordre des médecins', w: 'suspendre un praticien', b: 'il ne puisse plus prescrire nulle part, immédiatement.', ac: ['Révocation publiée sur Indy', 'Prochaine vérification refusée', 'Historique conservé'] },
    { r: 'Ministère', w: 'auditer l’ensemble du réseau', b: 'je garantisse l’intégrité du système national.', ac: ['Accès en lecture à tous les canaux publics', 'Blocs signés et horodatés', 'Rapport d’audit exportable'] }
  ],
  usAs: 'En tant que', usWant: 'je veux', usSo: 'afin que', usAc: 'Critères d’acceptation',
  specT: 'Exploitation', specs: [
    { v: 'Raft', l: 'consensus tolérant aux pannes, 5 nœuds d’ordonnancement' },
    { v: '< 2 s', l: 'finalité d’une transaction, objectif' },
    { v: 'mTLS', l: 'entre tous les nœuds, certificats X.509 de l’AC nationale' },
    { v: 'HSM', l: 'clés des organisations dans des modules matériels' }
  ]
};

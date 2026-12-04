export default {
  nav: 'Ledgers',
  eyebrow: 'Hyperledger Fabric · Hyperledger Indy',
  h: 'Trust, built into the infrastructure.',
  l: 'NHDB runs on two distributed ledgers. Hyperledger Fabric proves that every act of care happened. Hyperledger Indy proves who every clinician, facility and patient is. No medical data is written to either.',
  a: 'Follow a prescription', b: 'Read the user stories',
  duoT: 'Two ledgers, two roles',
  duo: [
    { k: 'HYPERLEDGER FABRIC', t: 'The ledger of acts', d: 'A private, permissioned ledger shared between the organisations of the health system. It records the hash of every prescription, result, access and claim.', pts: ['Known, certified organisations', 'Smart contracts in Go', 'Channels and private collections', 'Raft consensus, immediate finality'] },
    { k: 'HYPERLEDGER INDY', t: 'The ledger of identities', d: 'A public permissioned ledger dedicated to digital identity. It publishes decentralised identifiers and credential schemas, never the credentials themselves.', pts: ['Decentralised identifiers (DIDs)', 'Verifiable credentials', 'Zero-knowledge proofs', 'Public, instant revocation'] }
  ],
  netT: 'The Fabric network', netH: 'Each organisation keeps its own copy of the ledger.', netL: 'Hospitals, laboratories, pharmacies, insurers and the ministry run their own nodes. The ordering service, operated by the ministry, packages transactions into blocks.',
  orgs: [{ k: 'MIN', n: 'Ministry', r: 'Ordering · Certificate authority' }, { k: 'HOS', n: 'Hospitals', r: '2 peers · endorsing' }, { k: 'LAB', n: 'Laboratories', r: '2 peers · endorsing' }, { k: 'PHA', n: 'Pharmacies', r: '1 peer · read and validate' }, { k: 'INS', n: 'Insurers', r: '1 peer · read' }],
  ord: 'Ordering service · Raft',
  txT: 'A Fabric transaction', txH: 'Execute, order, validate.', txL: 'Fabric separates contract execution from ordering. A transaction is only written if the organisations required by the endorsement policy have signed it.',
  tx: [
    { k: 'PROPOSAL', t: 'The client proposes', d: 'The doctor’s app sends the signed proposal “issue prescription RX-08841” to the endorsing peers.', lane: 0 },
    { k: 'ENDORSEMENT', t: 'Peers simulate', d: 'Each peer runs the contract on its copy, writes nothing, and signs the result.', lane: 1 },
    { k: 'SUBMISSION', t: 'The client collects', d: 'The client checks the policy is met (hospital AND ministry) and sends to the ordering service.', lane: 0 },
    { k: 'ORDERING', t: 'A block is formed', d: 'Raft nodes agree on transaction order and broadcast the block to every peer.', lane: 2 },
    { k: 'VALIDATION', t: 'Every peer validates', d: 'Signatures and versions are checked. The valid transaction updates the world state.', lane: 1 },
    { k: 'EVENT', t: 'The network is told', d: 'An event is emitted. The pharmacy and VITALIS know the prescription exists.', lane: 3 }
  ],
  lanes: ['Application', 'Peers', 'Ordering', 'Subscribers'],
  chT: 'Channels and confidentiality', chH: 'Everyone sees only what concerns them.',
  chans: [
    { n: 'care-channel', m: 'Hospitals, laboratories, pharmacies, ministry', d: 'Prescriptions, results, dispensing', p: 'Private collection: prescription details between doctor and pharmacy' },
    { n: 'claims-channel', m: 'Insurers, hospitals, ministry', d: 'Claims and decisions', p: 'Private collection: amounts between insurer and facility' },
    { n: 'consent-channel', m: 'All organisations', d: 'Consent and access log', p: 'No medical data, pseudonymous identifiers only' },
    { n: 'supply-channel', m: 'Pharmacies, distributors, ministry', d: 'Medicine batch traceability', p: 'Private collection: prices and volumes per distributor' }
  ],
  ccT: 'Smart contracts', ccH: 'The system’s rules, executed by the network.',
  ccs: [
    { n: 'PrescriptionContract', f: ['Issue(rxHash, prescriberDID)', 'Dispense(rxId, pharmacyDID, lot)', 'Verify(rxId) → status'], d: 'A prescription can only be dispensed once.' },
    { n: 'ConsentContract', f: ['Grant(patientId, actorDID, scope, until)', 'Revoke(patientId, actorDID)', 'LogAccess(patientId, actorDID, purpose)'], d: 'No access without valid consent.' },
    { n: 'ClaimContract', f: ['Submit(claimHash, actId)', 'Approve(claimId, insurerDID)', 'Flag(claimId, reason)'], d: 'An act cannot be reimbursed twice.' },
    { n: 'ResearchContract', f: ['Request(protocolHash)', 'Approve(requestId, committeeDID)', 'LogExport(requestId, datasetHash)'], d: 'Every research export is traced.' }
  ],
  indyT: 'Hyperledger Indy', indyH: 'An identity you prove without showing it.', indyL: 'Three roles: the issuer delivers a credential, the holder keeps it in a wallet, the verifier checks it. The Indy ledger only holds public keys and schemas.',
  roles: [
    { k: 'ISSUER', n: 'National Medical Council', d: 'Issues the “registered doctor” credential to Dr Fotso.' },
    { k: 'HOLDER', n: 'Dr Fotso', d: 'Keeps the credential in a digital wallet.' },
    { k: 'VERIFIER', n: 'Pharmacie du Marché', d: 'Checks the prescriber is registered without learning the registration number.' }
  ],
  ledgerBox: 'Indy ledger', ledgerItems: ['Council DID', '“Registered doctor” schema', 'Credential definition', 'Revocation registry'],
  zkT: 'Zero-knowledge proof', zkQ: 'Is the prescriber a registered, non-suspended doctor?', zkA: ['Registered with the Council', 'Not revoked', 'Specialty: general practice'], zkH: ['Registration number', 'Date of birth', 'Address'],
  credsT: 'Credentials issued on NHDB',
  creds: [
    { i: 'Medical Council', c: 'Registered doctor', h: 'Doctors' },
    { i: 'Pharmacy Council', c: 'Registered pharmacist', h: 'Pharmacists' },
    { i: 'Ministry of health', c: 'Licensed facility', h: 'Hospitals, laboratories' },
    { i: 'Insurer', c: 'Insurance card', h: 'Patients' },
    { i: 'Vaccination centre', c: 'Vaccination', h: 'Patients' }
  ],
  seqT: 'End to end', seqH: 'A prescription, from signature to dispensing.',
  actors: ['Dr Fotso', 'VeriCare', 'Indy', 'Fabric', 'Pharmacy', 'VITALIS'],
  seq: [
    { f: 0, t: 1, m: 'Signs the prescription with their wallet' },
    { f: 1, t: 2, m: 'Checks the “registered doctor” credential' },
    { f: 1, t: 3, m: 'Issue(rxHash) · hospital and ministry endorse' },
    { f: 3, t: 5, m: 'Event: new prescription' },
    { f: 4, t: 3, m: 'Verify(RX-08841) on QR scan' },
    { f: 4, t: 2, m: 'Checks the pharmacy licence' },
    { f: 4, t: 3, m: 'Dispense(RX-08841, lot) · prescription closed' }
  ],
  usT: 'User stories', usH: 'What each stakeholder can do.',
  us: [
    { r: 'doctor', w: 'sign a prescription with my professional identity', b: 'the pharmacy knows it really comes from me.', ac: ['Valid Indy credential required', 'Hash written to care-channel', 'QR code given to the patient'] },
    { r: 'pharmacist', w: 'verify a prescription with one scan', b: 'I never dispense a forged or already used prescription.', ac: ['Status read in under 2 seconds', 'Single dispensing enforced by contract', 'Medicine batch recorded'] },
    { r: 'patient', w: 'see who opened my record', b: 'I stay in control of my data.', ac: ['Log from consent-channel', 'Revocation available in VITALIS', 'Notification on each new access'] },
    { r: 'insurer', w: 'check that an act really happened', b: 'I reimburse fast without fraud.', ac: ['Proof read from claims-channel', 'Duplicates rejected by contract', 'No medical data received'] },
    { r: 'medical council', w: 'suspend a practitioner', b: 'they can no longer prescribe anywhere, immediately.', ac: ['Revocation published on Indy', 'Next verification refused', 'History preserved'] },
    { r: 'ministry', w: 'audit the whole network', b: 'I guarantee the integrity of the national system.', ac: ['Read access to all public channels', 'Signed, timestamped blocks', 'Exportable audit report'] }
  ],
  usAs: 'As a', usWant: 'I want to', usSo: 'so that', usAc: 'Acceptance criteria',
  specT: 'Operations', specs: [
    { v: 'Raft', l: 'crash-fault-tolerant consensus, 5 ordering nodes' },
    { v: '< 2 s', l: 'transaction finality, target' },
    { v: 'mTLS', l: 'between all nodes, X.509 certificates from the national CA' },
    { v: 'HSM', l: 'organisation keys in hardware modules' }
  ]
};

export default {
  nav: [
    { id: 'home', l: 'Home' }, { id: 'platform', l: 'Platform' }, { id: 'solutions', l: 'Solutions' },
    { id: 'actors', l: 'Who it’s for' }, { id: 'vericare', l: 'VeriCare' }, { id: 'vitalis', l: 'VITALIS' },
    { id: 'ledger', l: 'Ledgers' }, { id: 'intel', l: 'Intelligence' }, { id: 'research', l: 'Research' }, { id: 'data', l: 'Data' }, { id: 'resources', l: 'Developers' }, { id: 'about', l: 'About' }
  ],
  ui: { contact: 'Contact us', demo: 'Request a demo', theme: 'Theme', light: 'Light', dark: 'Dark', target: 'Technical target', more: 'Learn more', back: 'Back' },
  home: {
    eyebrow: 'NHDB · National Health Digital Backbone',
    h1a: 'One health record.', h1b: 'For an entire nation.',
    lead: 'NHDB connects hospitals, labs, pharmacies, insurers and citizens on a sovereign national infrastructure built on Hyperledger Fabric.',
    a: 'Explore the platform', b: 'Request a demo',
    dashT: 'National dashboard', dashS: 'Simulation · illustrative data',
    kpis: [{ l: 'Consultations', v: 128430 }, { l: 'Lab results', v: 46210 }, { l: 'Verified prescriptions', v: 39874 }],
    regions: ['Centre', 'Littoral', 'West', 'North', 'Far North', 'Adamawa', 'East', 'South', 'North-West', 'South-West'],
    probT: 'Today, medical information doesn’t follow the patient.',
    probs: [
      { t: 'Paper records', d: 'History stays in the facility that produced it. Every new visit starts from zero.' },
      { t: 'Counterfeit drugs', d: 'Without traceability, a prescription or a box can’t be verified at the counter.' },
      { t: 'Flying blind', d: 'Health authorities see outbreaks weeks too late.' }
    ],
    layersT: 'Four layers. One infrastructure.',
    layersL: 'Each layer can be deployed on its own. Together they form a country’s digital health foundation.',
    targetsT: 'Built for national scale.',
    targets: [
      { v: '500M+', l: 'clinical events per day, target capacity' },
      { v: '99.99%', l: 'target availability' },
      { v: '< 200 ms', l: 'target API response time' },
      { v: '100%', l: 'of access logged and verifiable' }
    ],
    actorsT: 'One platform, six points of view.',
    vitT: 'VITALIS puts the record in the patient’s pocket.',
    vitL: 'Results, prescriptions, vaccines, appointments and consents, in an app that also works offline.',
    endT: 'Let’s build your country’s digital health system.',
    endL: 'Ministries, hospitals, technical partners: let’s talk about your rollout.'
  },
  layers: [
    { k: '01', n: 'NHDB Core', r: 'Interoperability', d: 'The national registry on Hyperledger Fabric: unique patient ID, directory of providers and facilities, exchanges in HL7 FHIR.', f: ['Unique health ID', 'FHIR R4 API', 'Provider directory', 'Offline mode and sync'] },
    { k: '02', n: 'SANUS', r: 'Care', d: 'The shared medical record and clinical tools for hospitals, clinics and health centres.', f: ['Shared patient record', 'e-Prescribing', 'Lab results', 'Imaging and reports'] },
    { k: '03', n: 'VeriCare', r: 'Trust', d: 'The verification layer: every prescription, licence and drug batch gets a tamper-proof fingerprint.', f: ['Hyperledger Fabric anchoring', 'QR verification', 'Drug traceability', 'Immutable audit log'] },
    { k: '04', n: 'VITALIS', r: 'Citizen', d: 'The patient app: their record, consents and appointments, on their phone.', f: ['Mobile health record', 'Consent management', 'Vaccination reminders', 'Teleconsultation'] }
  ],
  platform: {
    eyebrow: 'NHDB Platform', h: 'The architecture of a digital health system.',
    l: 'Data enters through facilities, is normalised by Core, verified by VeriCare and returned to the patient by VITALIS.',
    flowT: 'How a record travels', flow: [
      { t: 'Capture', d: 'A doctor records a consultation in SANUS.' },
      { t: 'Normalise', d: 'Core converts it to FHIR and links it to the patient ID.' },
      { t: 'Fingerprint', d: 'VeriCare hashes it and anchors the hash on the Hyperledger Fabric ledger.' },
      { t: 'Access', d: 'The patient sees it in VITALIS and decides who else can.' }
    ],
    mapT: 'Data flows', mapL: 'Exchanges between actors, in real time. Personal data never leaves national territory.'
  },
  solutions: {
    eyebrow: 'Solutions', h: 'Answers for every step of the care journey.',
    items: [
      { k: 'Care', t: 'Coordinated care', d: 'One record shared between GPs, specialists and emergency teams.', u: ['Transfer a patient between hospitals without re-entry', 'Allergies and medication visible on admission', 'Automatic referral letters'] },
      { k: 'Diagnostic', t: 'Lab and imaging', d: 'Results land directly in the record and with the prescriber.', u: ['Results sent on validation', 'Critical value alerts', 'Side-by-side test history'] },
      { k: 'Public health', t: 'Disease surveillance', d: 'Aggregated, anonymised indicators to steer health policy.', u: ['Early outbreak detection', 'Vaccination coverage by district', 'Drug stock monitoring'] },
      { k: 'Citizen', t: 'Citizen health', d: 'Patients access their data and control who sees it.', u: ['Digital vaccination card', 'Prescriptions verifiable at the pharmacy', 'Appointment booking'] }
    ]
  },
  actors: {
    eyebrow: 'Who it’s for', h: 'Every actor sees what they need. Nothing more.',
    items: [
      { k: 'gov', t: 'Ministries of health', n: 'Steer with reliable data.', g: ['National dashboards', 'Anonymised indicators', 'Data sovereignty'] },
      { k: 'hos', t: 'Hospitals and clinics', n: 'Treat without re-typing.', g: ['Shared patient record', 'Works with existing systems', 'Simpler billing'] },
      { k: 'doc', t: 'Doctors and nurses', n: 'See the full history at a glance.', g: ['Patient summary', 'e-Prescribing', 'Verified licence'] },
      { k: 'lab', t: 'Labs and pharmacies', n: 'Receive and verify in one scan.', g: ['Verifiable prescriptions', 'Batch traceability', 'Automatic result delivery'] },
      { k: 'ins', t: 'Insurers', n: 'Reimburse faster, lose less to fraud.', g: ['Verified procedures', 'Direct billing', 'Duplicate detection'] },
      { k: 'pat', t: 'Patients and citizens', n: 'Stay in control of your health.', g: ['Mobile record', 'Consents', 'Reminders and appointments'] }
    ]
  },
  vericare: {
    eyebrow: 'VeriCare', h: 'Proof, built into every act of care.',
    l: 'VeriCare stores no medical data on the Hyperledger Fabric ledger. Only a cryptographic fingerprint is anchored there, which is enough to prove a document hasn’t been altered.',
    steps: [
      { t: 'Issue', d: 'The doctor signs a prescription.' },
      { t: 'Fingerprint', d: 'A SHA-256 hash is computed.' },
      { t: 'Anchor', d: 'The hash is written to the ledger.' },
      { t: 'Verify', d: 'The pharmacist scans the QR code.' }
    ],
    uses: [
      { t: 'Prescriptions', d: 'No forged dosages, no reused prescriptions.' },
      { t: 'Medicines', d: 'Every batch tracked from manufacturer to counter.' },
      { t: 'Licences', d: 'Every provider’s right to practise verified in one scan.' },
      { t: 'Certificates', d: 'Vaccination, birth and death records become verifiable anywhere.' }
    ],
    scan: { ok: 'Authentic prescription', by: 'Dr A. Mbarga · Yaoundé University Hospital', at: 'Anchored 02/12/2026 · block 4,812,309' }
  },
  vitalis: {
    eyebrow: 'VITALIS', h: 'Your health. In your hand.',
    l: 'The NHDB patient app. Free, on iOS and Android, and usable offline.',
    feats: [
      { t: 'Your whole record', d: 'Visits, results, imaging and treatments in one place.' },
      { t: 'You decide', d: 'Grant and revoke access to your record, doctor by doctor.' },
      { t: 'Never late', d: 'Reminders for vaccines, treatments and appointments.' },
      { t: 'Anywhere', d: 'Works offline and syncs when the network returns.' }
    ],
    app: { hi: 'Hello, Aïcha', next: 'Next appointment', appt: 'Dr Nkoulou · Cardiology', when: 'Tue 9 Dec · 10:30', res: 'Latest results', items: [{ n: 'Glucose', v: '0.92 g/L', s: 'Normal' }, { n: 'Haemoglobin', v: '13.1 g/dL', s: 'Normal' }, { n: 'LDL cholesterol', v: '1.62 g/L', s: 'Watch' }], vax: 'Tetanus booster', vaxD: 'In 3 weeks', share: 'Shared access', shareD: '2 doctors' }
  },
  data: {
    eyebrow: 'Data and compliance', h: 'A country’s health data stays in that country.',
    principles: [
      { t: 'Sovereignty', d: 'Hosted on national territory, under the control of health authorities.' },
      { t: 'Consent', d: 'Patients authorise every access. Emergencies follow a logged procedure.' },
      { t: 'Encryption', d: 'End-to-end encryption, at rest and in transit.' },
      { t: 'Traceability', d: 'Every read is logged and visible to the patient.' },
      { t: 'Minimisation', d: 'Each actor only sees the data their role requires.' },
      { t: 'Anonymisation', d: 'Public health statistics are computed on aggregated data.' }
    ],
    stdT: 'Target frameworks',
    std: ['HL7 FHIR R4', 'ISO 27001', 'ISO 27799', 'GDPR', 'Malabo Convention', 'OpenID Connect']
  },
  resources: {
    eyebrow: 'Developers', h: 'Build on NHDB.',
    l: 'A standard FHIR API, SDKs and a sandbox to connect your software in days.',
    docs: [
      { t: 'API reference', d: 'Every exposed FHIR resource.' },
      { t: 'Quickstart', d: 'Your first request in ten minutes.' },
      { t: 'SDKs', d: 'JavaScript, Python, Kotlin, Swift.' },
      { t: 'Sandbox', d: 'Synthetic data for testing.' },
      { t: 'Status', d: 'Live service availability.' },
      { t: 'Changelog', d: 'What’s new in each release.' }
    ]
  },
  about: {
    eyebrow: 'About', h: 'We’re building the health infrastructure Africa deserves.',
    l: 'NHDB is designed by Synthi AI with ministries, hospitals and clinicians so that no patient is treated without their history.',
    values: [
      { t: 'Patient first', d: 'Every product decision is judged by its effect on care.' },
      { t: 'Sovereign by design', d: 'Countries keep control of their data and infrastructure.' },
      { t: 'Open', d: 'Open standards, no proprietary lock-in.' }
    ]
  },
  contact: {
    eyebrow: 'Contact', h: 'Let’s talk about your project.',
    f: { name: 'Full name', org: 'Organisation', email: 'Work email', type: 'You are', msg: 'Your message', send: 'Send', sent: 'Thank you. We’ll get back to you within 48 hours.' },
    types: ['Ministry / agency', 'Hospital / clinic', 'Lab / pharmacy', 'Insurer', 'Developer', 'Other'],
    ch: [{ t: 'Partnerships', v: 'contact@synthi-ai.com' }, { t: 'Support', v: 'support@synthi-ai.com' }]
  },
  fabric: {
    eyebrow: 'Technology', h: 'Built on Hyperledger Fabric.',
    l: 'NHDB runs on Hyperledger Fabric, the Linux Foundation’s permissioned distributed ledger. Every hospital, lab, insurer and ministry operates its own nodes, and no transaction is written without the network’s agreement.',
    flowT: 'Execute, order, validate',
    flow: [
      { t: 'Execute', d: 'Peers of the organisations involved simulate the transaction with chaincode and sign it.' },
      { t: 'Order', d: 'The Raft ordering service batches endorsed transactions into blocks.' },
      { t: 'Validate', d: 'Every peer checks the endorsement policy before committing the block to its ledger.' }
    ],
    caps: [
      { t: 'Channels', d: 'A separate ledger per scope: care, insurance, public health.' },
      { t: 'Private data collections', d: 'Medical data stays with authorised organisations. Only a hash is shared.' },
      { t: 'Chaincode', d: 'Consent and prescription rules run as smart contracts.' },
      { t: 'MSP identities', d: 'Every clinician and facility signs with a certificate issued by a national authority.' },
      { t: 'Raft consensus', d: 'Crash fault tolerant, immediate finality, no cryptocurrency.' },
      { t: 'HL7 FHIR R4', d: 'Clinical data moves in the international standard.' }
    ],
    sceneT: 'NHDB network', sceneS: 'Peers, orderers and channels · visualisation',
    legend: ['Organisation peers', 'Ordering service', 'Transactions'],
    block: 'Block'
  },
  menu: [
    { l: 'Platform', cols: [
      { h: 'The four layers', items: [
        { l: 'NHDB Core', d: 'National registry, unique ID, FHIR API', p: 'platform' },
        { l: 'SANUS', d: 'Shared medical record and clinical tools', p: 'platform' },
        { l: 'VeriCare', d: 'Proof and traceability on Hyperledger Fabric', p: 'vericare' },
        { l: 'VITALIS', d: 'The patient app', p: 'vitalis' } ] },
      { h: 'Technology', items: [
        { l: 'Architecture', d: 'A record’s journey, from capture to patient', p: 'platform', a: 'flow' },
        { l: 'Hyperledger Fabric', d: 'Fabric and Indy: how it works', p: 'ledger' },
        { l: 'Data flows', d: 'Real-time exchanges between actors', p: 'platform', a: 'map' },
        { l: 'NHDB Intelligence', d: 'AI in service of clinicians', p: 'intel' },
        { l: 'Research and warehouse', d: 'Storage, pseudonymization, export', p: 'research' },
        { l: 'Security and compliance', d: 'Sovereignty, encryption, consent', p: 'data' } ] } ],
      feat: { k: 'Overview', t: 'NHDB architecture in 3D', d: 'Explore the four layers, one at a time.', p: 'platform' } },
    { l: 'Solutions', cols: [
      { h: 'By need', items: [
        { l: 'Coordinated care', d: 'One record across every clinician', p: 'solutions', tab: 0 },
        { l: 'Lab and imaging', d: 'Results sent on validation', p: 'solutions', tab: 1 },
        { l: 'Public health', d: 'National surveillance and steering', p: 'solutions', tab: 2 },
        { l: 'Citizen health', d: 'Patients in control of their data', p: 'solutions', tab: 3 } ] },
      { h: 'By actor', items: [
        { l: 'Ministries of health', d: 'Steer with reliable data', p: 'actors', a: 'actor-gov' },
        { l: 'Hospitals and clinics', d: 'Treat without re-typing', p: 'actors', a: 'actor-hos' },
        { l: 'Doctors and nurses', d: 'The full history at a glance', p: 'actors', a: 'actor-doc' },
        { l: 'Labs and pharmacies', d: 'Receive and verify in one scan', p: 'actors', a: 'actor-lab' },
        { l: 'Insurers', d: 'Reimburse faster', p: 'actors', a: 'actor-ins' },
        { l: 'Patients and citizens', d: 'Stay in control of your health', p: 'actors', a: 'actor-pat' } ] } ],
      feat: { k: 'Story', t: 'Aïcha’s journey', d: 'One day of care, from visit to reimbursement.', p: 'home', a: 'journey' } },
    { l: 'VITALIS', p: 'vitalis' },
    { l: 'Developers', cols: [
      { h: 'Build', items: [
        { l: 'API reference', d: 'Every exposed FHIR resource', p: 'resources', a: 'docs' },
        { l: 'Quickstart', d: 'Your first request in ten minutes', p: 'resources', a: 'docs' },
        { l: 'SDKs', d: 'JavaScript, Python, Kotlin, Swift', p: 'resources', a: 'docs' },
        { l: 'Sandbox', d: 'Synthetic data for testing', p: 'resources', a: 'docs' } ] },
      { h: 'Operate', items: [
        { l: 'Service status', d: 'Live availability', p: 'resources', a: 'docs' },
        { l: 'Changelog', d: 'What’s new in each release', p: 'resources', a: 'docs' } ] } ],
      feat: { k: 'API', t: 'HL7 FHIR R4, ready to use', d: 'Connect your software in days.', p: 'resources' } },
    { l: 'Company', cols: [
      { h: 'NHDB', items: [
        { l: 'About', d: 'Our mission and values', p: 'about' },
        { l: 'Data and trust', d: 'How we protect data', p: 'data' },
        { l: 'Contact', d: 'Talk to our team', p: 'contact' } ] } ],
      feat: { k: 'Partnerships', t: 'Deploy NHDB in your country', d: 'Ministries, funders, integrators.', p: 'contact' } }
  ],
  journey: {
    eyebrow: 'Aïcha’s journey', h: 'One day of care. One record.',
    l: 'Aïcha, 38, lives in Bafoussam. Here is what NHDB changes for her, step by step.',
    next: 'Next', sov: { eyebrow: 'Sovereignty', h: 'A country’s health data belongs to that country.', items: [{ v: '100%', t: 'hosted on national territory' }, { v: '0', t: 'medical records written to the ledger' }, { v: '1', t: 'national certificate authority' }], cta: 'Our approach to data' },
    steps: [
      { time: '08:10', who: 'Bafoussam health centre', t: 'Visit', d: 'The nurse scans Aïcha’s card. Her history, allergies and medication appear before she even sits down.', layer: 'SANUS', ev: 'Record opened · consent verified' },
      { time: '08:35', who: 'Dr Fotso, GP', t: 'Prescription', d: 'The doctor orders a blood test and prescribes treatment. The prescription is signed with his professional certificate.', layer: 'VeriCare', ev: 'Prescription RX-08841 anchored' },
      { time: '10:20', who: 'Regional laboratory', t: 'Testing', d: 'The lab receives the order without paper. Results are validated, then sent to the doctor and to Aïcha.', layer: 'NHDB Core', ev: 'FHIR result created and shared' },
      { time: '11:05', who: 'Market Pharmacy', t: 'Dispensing', d: 'The pharmacist scans the QR code. The prescription is authentic and unused, and every box is traced to the manufacturer.', layer: 'VeriCare', ev: 'Batch verified · prescription filled' },
      { time: '11:06', who: 'Health insurer', t: 'Reimbursement', d: 'The verified act triggers direct billing. Aïcha only pays her share.', layer: 'NHDB Core', ev: 'Coverage approved' },
      { time: '18:30', who: 'Aïcha, at home', t: 'Follow-up', d: 'In VITALIS, Aïcha sees her results, her treatment reminders and who has opened her record.', layer: 'VITALIS', ev: '3 accesses logged' },
      { time: 'D+7', who: 'Ministry of health', t: 'Public health', d: 'Her data, anonymised and aggregated with thousands of others, helps detect a rise in diabetes in the region.', layer: 'NHDB Core', ev: 'Regional indicator updated' }
    ]
  },
  detail: {
    before: 'Today', after: 'With NHDB', wf: 'How it works',
    actors: {
      gov: { b: 'Statistics consolidated by hand, months late.', a: 'Indicators aggregated daily, by district, with no personal data.', v: 'D+1', m: 'target delay for national indicators' },
      hos: { b: 'Every admission starts from zero and tests are repeated.', a: 'The record follows the patient from one facility to the next.', v: '0', m: 'target re-entry on transfer' },
      doc: { b: 'Doctors rebuild the history by questioning the patient.', a: 'Summary, allergies and medication visible as soon as the record opens.', v: '< 3 s', m: 'to display the patient summary (target)' },
      lab: { b: 'Paper prescriptions, results handed over in person, counterfeit drugs.', a: 'Electronic orders, results delivered, batches traced to the manufacturer.', v: '1 scan', m: 'to verify a prescription' },
      ins: { b: 'Slow reimbursements, fictitious procedures, duplicates.', a: 'Every reimbursed procedure is verified on the ledger.', v: '100%', m: 'of procedures verifiable (target)' },
      pat: { b: 'A paper booklet, often lost, never complete.', a: 'A complete record in VITALIS, and control over who sees it.', v: '24/7', m: 'record access, even offline' }
    },
    wfs: [
      [{ t: 'Admission', d: 'Identified by the unique health ID.' }, { t: 'Summary', d: 'History and allergies displayed.' }, { t: 'Care', d: 'Procedures and prescriptions entered in SANUS.' }, { t: 'Discharge', d: 'Referral letter sent to the GP.' }],
      [{ t: 'Order', d: 'Electronic test order.' }, { t: 'Sample', d: 'Specimen linked to the record.' }, { t: 'Validation', d: 'Result signed by the biologist.' }, { t: 'Delivery', d: 'Sent to prescriber and patient.' }],
      [{ t: 'Collect', d: 'Anonymised clinical events.' }, { t: 'Aggregate', d: 'Indicators computed by district.' }, { t: 'Alert', d: 'Epidemic thresholds detected.' }, { t: 'Decide', d: 'Ministry dashboard.' }],
      [{ t: 'Sign up', d: 'Health ID activated in VITALIS.' }, { t: 'Consent', d: 'Choose authorised clinicians.' }, { t: 'Follow-up', d: 'Results and reminders.' }, { t: 'Control', d: 'Access log always visible.' }]
    ]
  },
  foot: { tag: 'Sovereign, verifiable digital health infrastructure.', legal: 'Legal notice', privacy: 'Privacy', copy: '© 2026 Synthi AI' }
};

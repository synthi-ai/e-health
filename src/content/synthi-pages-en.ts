export default {
  intel: {
    eyebrow: 'NHDB Intelligence',
    h: 'A nation’s medical AI, trained and hosted at home.',
    l: 'Read records, understand reports, code procedures, spot outbreaks. NHDB Intelligence brings together the models a health system needs, on its own servers, under the control of its clinicians.',
    a: 'See use cases', b: 'Talk to an expert',
    nlpT: 'Clinical text understanding', nlpH: 'A clinical note becomes structured data.', nlpL: 'Models find diseases, drugs, doses, tests and history in free text, then link them to international terminologies.',
    doc: [
      ['38-year-old woman with known ', null], ['hypertension', 'pb'], [', on ', null], ['amlodipine 5 mg', 'rx'], [' once daily. Presents with ', null], ['fever', 'sy'], [' for ', null], ['3 days', 'tm'], [' and ', null], ['headache', 'sy'], ['. ', null], ['Malaria RDT', 'ex'], [' positive. ', null], ['Fasting glucose', 'ex'], [' 1.32 g/L. No known ', null], ['allergy', 'neg'], ['. Started on ', null], ['artemether-lumefantrine', 'rx'], [' for 3 days.', null]
    ],
    legend: { pb: 'Problem', rx: 'Drug', sy: 'Symptom', ex: 'Test', tm: 'Duration', neg: 'Negation' },
    codes: [['Hypertension', 'ICD-10 I10', 'SNOMED 38341003'], ['Malaria', 'ICD-10 B54', 'SNOMED 61462000'], ['Amlodipine', 'ATC C08CA01', 'RxNorm 17767'], ['Artemether-lumefantrine', 'ATC P01BF01', 'RxNorm 847627'], ['Fasting glucose', 'LOINC 1558-6', 'Value 1.32 g/L']],
    modT: 'Modules', modH: 'Eight building blocks, one foundation.',
    mods: [
      { k: 'CLINICAL NLP', t: 'Entity extraction', d: 'Diseases, drugs, doses, tests, history and negations found in free text.' },
      { k: 'MEDICAL LLM', t: 'Medical language model', d: 'Record summaries, sourced clinical answers and letters, in French and English.' },
      { k: 'SCRIBE', t: 'Visit notes', d: 'The conversation becomes a structured note the clinician reviews and signs.' },
      { k: 'DE-IDENTIFICATION', t: 'Text and image anonymisation', d: 'Names, addresses, numbers and dates removed before any secondary use.' },
      { k: 'VISION', t: 'Document reading', d: 'Paper prescriptions, results and health booklets scanned, read and turned into HL7 FHIR.' },
      { k: 'CODING', t: 'Automatic coding', d: 'ICD-10, ICD-11, SNOMED CT, LOINC and ATC suggested to the coder, with justification.' },
      { k: 'PATIENT JOURNEY', t: 'Longitudinal view', d: 'Each patient rebuilt over time from every source, for research and planning.' },
      { k: 'STUDIO', t: 'Annotation studio', d: 'Local clinicians correct and annotate. Their corrections improve the national models.' }
    ],
    pipeT: 'From paper to record', pipeH: 'What happens to a document, step by step.',
    pipe: [
      { k: 'CAPTURE', t: 'Scan', d: 'The paper result is photographed at the lab desk.' },
      { k: 'VISION', t: 'Read', d: 'Text, tables and values are extracted.' },
      { k: 'NLP', t: 'Understand', d: 'Each value is linked to its test, unit and range.' },
      { k: 'CODING', t: 'Code', d: 'The test receives its LOINC code.' },
      { k: 'FHIR', t: 'Structure', d: 'An Observation resource is created.' },
      { k: 'SANUS', t: 'Record', d: 'The result joins the record, visible to doctor and patient.' }
    ],
    casesT: 'Use cases', casesH: 'What AI changes for each stakeholder.',
    cases: [
      { who: 'Ministry of health', t: 'Syndromic surveillance', d: 'Visit reasons from every centre are read each night. An unusual rise in fevers in a district triggers an alert.', r: 'Alert before lab confirmation', img: 0 },
      { who: 'Regional hospital', t: 'Stay coding', d: 'Discharge summaries are coded automatically. The medical records team validates instead of re-typing.', r: 'Assisted coding, faster billing', img: 1 },
      { who: 'General practitioner', t: 'Keyboard-free visits', d: 'The scribe writes the note while the doctor looks at the patient. They review, correct and sign.', r: 'More time with the patient', img: 2 },
      { who: 'Laboratory', t: 'Digitised paper results', d: 'Results from unconnected labs are photographed, read and added to the record.', r: 'No result lost', img: 3 },
      { who: 'Insurer', t: 'Claims review', d: 'Claims inconsistent with the record or duplicated are flagged, with VeriCare proof.', r: 'Targeted review instead of full review', img: 4 },
      { who: 'Researcher', t: 'Cohort building', d: 'A plain-language question becomes a query on the warehouse’s de-identified data.', r: 'Cohort built in days', img: 5 }
    ],
    govT: 'Model governance', govH: 'AI that clinicians can control.',
    gov: [
      { t: 'Hosted in-country', d: 'Training and inference on national servers. No health data is sent to an external service.' },
      { t: 'Human-approved', d: 'No suggestion enters the record without a professional’s signature.' },
      { t: 'Explainable', d: 'Every output points to the passage or source that supports it.' },
      { t: 'Evaluated locally', d: 'Each model is measured on local data, by subgroup, before and after deployment.' },
      { t: 'Versioned and traced', d: 'Model version, date and user recorded for every prediction.' },
      { t: 'Improved by clinicians', d: 'Corrections made in the annotation studio feed the next versions.' }
    ]
  },
  research: {
    eyebrow: 'Storage and research',
    h: 'Health data that serves science without exposing a single patient.',
    l: 'NHDB keeps the country’s records on its own servers and gives accredited researchers governed access to de-identified data.',
    a: 'Submit a research project', b: 'Read the access charter',
    story: [
      { k: 'TODAY', t: 'Data left asleep.', d: 'Paper registers, unconnected software and scattered files make every study slow and costly. Many health decisions still rely on studies of other populations.', img: 0 },
      { k: 'THE VAULT', t: 'Everything kept in one place, in the country.', d: 'Every record in SANUS is encrypted, replicated across two national data centres and backed up daily.', img: 1 },
      { k: 'THE DESK', t: 'A researcher submits a question.', d: 'They describe their protocol, attach ethics approval and list the variables they need, and no more.', img: 2 },
      { k: 'ANONYMITY', t: 'Patients disappear from the data.', d: 'Identifiers removed, dates shifted, places grouped, small counts suppressed. Patients who declined research are excluded automatically.', img: 3 },
      { k: 'THE SECURE SPACE', t: 'Analysis happens on site.', d: 'The researcher works in an isolated workspace with familiar tools. Only checked aggregate results can leave it.', img: 4 },
      { k: 'THE PROOF', t: 'Every access leaves a trace.', d: 'Who accessed what, when and for which protocol is written to Hyperledger Fabric. Patients can see it in VITALIS.', img: 5 }
    ],
    storeT: 'Storage architecture', storeH: 'Three retention tiers, two sites, one rule.',
    tiers: [
      { k: 'HOT', t: 'Live record', d: 'Last 24 months of data, available in real time to clinicians.', s: 'Encrypted SSD · synchronous replication' },
      { k: 'WARM', t: 'Research warehouse', d: 'De-identified OMOP copy, refreshed nightly.', s: 'Columnar storage · Parquet' },
      { k: 'COLD', t: 'Legal archive', d: 'Kept for the legally required period, with traced deletion at expiry.', s: 'Object storage · immutable' }
    ],
    sites: ['Primary data centre', 'Backup data centre'],
    catT: 'Catalogue', catH: 'Available datasets.', catNote: 'Illustrative example. Actual volumes will be published at launch.',
    catCols: ['Dataset', 'Period', 'Format', 'Access'],
    cat: [
      ['Primary care visits', '2024 to date', 'OMOP · FHIR', 'Open'],
      ['Laboratory results', '2024 to date', 'OMOP · LOINC', 'Open'],
      ['Prescriptions and dispensing', '2025 to date', 'OMOP · ATC', 'On request'],
      ['Maternal and child health', '2025 to date', 'FHIR', 'On request'],
      ['Medical imaging', '2026', 'De-identified DICOM', 'In preparation']
    ],
    casesT: 'Use cases', casesH: 'What research can finally study.',
    cases: [
      { k: 'EPIDEMIOLOGY', t: 'Malaria and seasons', d: 'Track incidence by district and week to plan prevention campaigns.' },
      { k: 'CHRONIC DISEASE', t: 'Diabetes and hypertension', d: 'Measure true prevalence and treatment adherence, region by region.' },
      { k: 'PHARMACOVIGILANCE', t: 'Adverse effects', d: 'Detect a signal on a drug from prescriptions and the visits that follow.' },
      { k: 'MATERNAL HEALTH', t: 'High-risk pregnancies', d: 'Identify factors linked to complications to better target antenatal care.' },
      { k: 'CLINICAL TRIALS', t: 'Recruitment', d: 'Estimate eligible patients in hours, then invite them via VITALIS if they opted in.' },
      { k: 'AI', t: 'National models', d: 'Train and evaluate models on data that looks like the country’s patients.' }
    ],
    pathT: 'The researcher’s path', pathH: 'From question to publication.',
    path: [
      { w: 'Week 1', t: 'Submission', d: 'Protocol, ethics approval, requested variables.' },
      { w: 'Week 2', t: 'Review', d: 'The access committee checks purpose and minimisation.' },
      { w: 'Week 3', t: 'Extraction', d: 'The de-identified dataset is prepared in a dedicated space.' },
      { w: 'Weeks 4 to 12', t: 'Analysis', d: 'Work in the secure space with R, Python or SQL.' },
      { w: 'End', t: 'Publication', d: 'Checked aggregate results, then shared with the ministry.' }
    ],
    rulesT: 'The charter', rules: [
      { t: 'Consent first', d: 'Records of patients who declined research use are excluded automatically.' },
      { t: 'Nothing leaves in the clear', d: 'Only checked aggregate results leave the secure space.' },
      { t: 'Minimisation', d: 'Each project receives only the variables its question requires.' },
      { t: 'Back to the country', d: 'Results are shared with the ministry and published for clinicians.' }
    ]
  },
  contact: {
    eyebrow: 'Contact', h: 'Let’s talk about your health system.', l: 'Ministry, hospital, laboratory, insurer or researcher: tell us where you are and someone from the NHDB team will reply within two business days.',
    proof: [{ t: 'One dedicated contact', d: 'A single person follows your project from first call to deployment.' }, { t: 'A scoped pilot', d: 'Scope, duration and indicators agreed together before we start.' }, { t: 'Your data stays home', d: 'National hosting from the pilot onwards, without exception.' }],
    formT: 'Contact the team', step: 'Step', of: 'of',
    q1: 'You represent', roles: ['Ministry or agency', 'Hospital or clinic', 'Laboratory or pharmacy', 'Insurer', 'Research', 'Developer', 'Other'],
    q2: 'What interests you', topics: ['SANUS patient record', 'VeriCare and Hyperledger Fabric', 'VITALIS app', 'NHDB Intelligence', 'Research data access', 'API and integration'],
    first: 'First name', last: 'Last name', email: 'Work email', org: 'Organisation', country: 'Country', countries: ['Cameroon', 'Côte d’Ivoire', 'Senegal', 'Gabon', 'Republic of the Congo', 'Chad', 'Other country'], msg: 'Your project in a few lines', msgPh: 'Context, number of facilities, timeline…',
    next: 'Continue', back: 'Back', send: 'Send request', legal: 'By sending this form you agree that NHDB uses this information to reply to you. Nothing is shared with third parties.',
    sentT: 'Request sent.', sentL: 'Thank you. Here is what happens next.', sentSteps: ['Within 2 business days: an email from your contact.', 'A 30-minute call to understand your context.', 'A written pilot proposal.'], again: 'Send another request',
    routeT: 'Other requests', routes: [
      { k: 'SUPPORT', t: 'Technical support', d: 'Already connected facility: incident, access, integration.', v: 'support@synthi-ai.com', s: 'Support' },
      { k: 'RESEARCH', t: 'Data access', d: 'Submit a research protocol or ask about the charter.', v: 'contact@synthi-ai.com', s: 'Research' },
      { k: 'DEVELOPERS', t: 'API and sandbox', d: 'Get test keys and documentation access.', v: 'support@synthi-ai.com', s: 'API' },
      { k: 'PRESS', t: 'Press and media', d: 'Interviews, brand assets, project information.', v: 'contact@synthi-ai.com', s: 'Press' }
    ],
    faqT: 'Frequently asked questions', faq: [
      { q: 'How long does a pilot last?', a: 'Usually three to six months, on a limited scope: one district, one hospital or one laboratory network.' },
      { q: 'Do we need to replace our current software?', a: 'No. NHDB connects to your existing software through the HL7 FHIR gateway. Facilities without software can use SANUS tools.' },
      { q: 'Where is the data hosted?', a: 'In-country, in national or ministry-approved data centres. No health data leaves the territory.' },
      { q: 'Do you work with countries other than Cameroon?', a: 'Yes. The architecture is designed to be deployed by other ministries of health, each with its own hosting.' }
    ]
  },
  vit: {
    eyebrow: 'VITALIS', h: 'Your health, finally with you.', l: 'Results, prescriptions, vaccines and consent in one app. Free, on iOS and Android, even without a network.', dl1: 'Download on the', dl2: 'Get it on', soon: 'Coming soon',
    tourT: 'What VITALIS does for you', tour: [
      { k: 'RECORD', t: 'Your whole medical history.', d: 'Visits, hospital stays, results and treatments, wherever you were treated.' },
      { k: 'RESULTS', t: 'Results you understand.', d: 'Each value explained simply, compared to the normal range and tracked over time.' },
      { k: 'PRESCRIPTIONS', t: 'The prescription in your pocket.', d: 'Show the VeriCare QR code to the pharmacist. They verify it in a second.' },
      { k: 'CONSENT', t: 'You decide who sees what.', d: 'Grant a doctor access, revoke it, and see everyone who opened your record.' },
      { k: 'REMINDERS', t: 'Nothing forgotten.', d: 'Medication, appointments and vaccine reminders, for you and your family.' }
    ],
    scr: {
      hi: 'Hello, Aïcha', today: 'Today', next: 'Next appointment', appt: 'Dr Nkoulou · Cardiology', when: 'Tue 9 Dec · 10:30',
      tl: [['12 Nov', 'Visit', 'Bafoussam health centre'], ['12 Nov', 'Blood test', 'Regional laboratory'], ['3 Oct', 'Tetanus vaccine', 'Health centre'], ['18 Aug', 'Ultrasound', 'Regional hospital']],
      resT: 'Fasting glucose', resV: '0.92', resU: 'g/L', resN: 'Within range (0.70 to 1.10)', resE: 'Your blood glucose has been stable for 6 months.',
      rxT: 'Prescription', rxId: 'RX-08841', rxDr: 'Dr Fotso · 12 Nov', rxL: ['Artemether-lumefantrine', 'Paracetamol 500 mg'], rxV: 'Verified by VeriCare',
      csT: 'Who has access', cs: [['Dr Fotso', 'GP', true], ['Dr Nkoulou', 'Cardiologist', true], ['Regional laboratory', 'Results only', false]], csLog: '3 accesses this week',
      rmT: 'Today', rm: [['08:00', 'Amlodipine 5 mg', true], ['13:00', 'Artemether-lumefantrine', true], ['20:00', 'Artemether-lumefantrine', false]], rmK: 'Inès, 4 · MMR reminder in 12 days'
    },
    forT: 'Designed for everyone', forH: 'An app that works where you live.',
    fors: [
      { k: 'OFFLINE', t: 'No network needed', d: 'Your record stays available offline and syncs when the network returns.' },
      { k: 'LIGHT', t: 'On every phone', d: 'Built for entry-level smartphones and limited data plans.' },
      { k: 'FAMILY', t: 'For your loved ones', d: 'Manage your children’s or an elderly parent’s health record, with their consent.' },
      { k: 'LANGUAGES', t: 'In French and English', d: 'Plain language, large text and spoken results.' }
    ],
    privT: 'Privacy', privH: 'You see every person who opened your record.', privL: 'Every access is written to Hyperledger Fabric. No one can erase it, not even us.',
    log: [['Today · 08:12', 'Dr Fotso', 'Visit', 'Allowed'], ['Yesterday · 16:40', 'Regional laboratory', 'Result upload', 'Allowed'], ['3 Dec · 11:05', 'Pharmacie du Marché', 'Prescription check', 'Allowed'], ['1 Dec · 09:30', 'Unknown clinic', 'Access request', 'Denied']],
    endT: 'Your record is waiting.', endL: 'Scan to download VITALIS.'
  },
  journey: { auto: 'Autoplay', pause: 'Pause', record: 'Aïcha’s record', live: 'Recorded events' }
};

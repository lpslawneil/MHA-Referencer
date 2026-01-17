export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  source: 'mha1983' | 'mha2025' | 'both';
  relatedSections?: string[];
}

export const GLOSSARY_TERMS: GlossaryTerm[] = [
  // A
  {
    id: 'amhp',
    term: 'Approved Mental Health Professional (AMHP)',
    definition: 'A professional approved by a local social services authority to carry out certain functions under the Mental Health Act, including making applications for compulsory admission. AMHPs are usually social workers but can also be nurses, occupational therapists, or psychologists with additional training.',
    source: 'both',
    relatedSections: ['s.114'],
  },
  {
    id: 'approved-clinician',
    term: 'Approved Clinician',
    definition: 'A mental health professional approved to act as a responsible clinician or to provide certain treatment. May be a doctor, psychologist, nurse, occupational therapist, or social worker with appropriate qualifications and experience.',
    source: 'both',
    relatedSections: ['s.145'],
  },
  {
    id: 'autism',
    term: 'Autism',
    definition: 'MHA 2025 statutory definition: "A lifelong developmental disorder of the mind that affects how people perceive, communicate and interact with others." Cannot be sole basis for Section 3 detention under 2025 amendments.',
    source: 'mha2025',
    relatedSections: ['s.1'],
  },
  // C
  {
    id: 'capacity-competence',
    term: 'Capacity / Competence',
    definition: 'MHA 2025 clarification: For patients aged 16+, "capacity" aligns with Mental Capacity Act 2005 definitions. For patients under 16, references to "capacity" read as "competence" (Gillick competence). Includes defined terms for advance decisions, donees, and deputies.',
    source: 'mha2025',
    relatedSections: ['s.64'],
  },
  {
    id: 'community-clinician',
    term: 'Community Clinician',
    definition: 'MHA 2025 addition: The approved clinician overseeing a patient\'s care in the community. Must be consulted on CTO decisions including making, varying conditions, recall, and revocation.',
    source: 'mha2025',
    relatedSections: ['s.17A', 's.17B', 's.17E', 's.17F'],
  },
  {
    id: 'community-patient',
    term: 'Community Patient',
    definition: 'A patient who is subject to a Community Treatment Order (CTO) - discharged from hospital but subject to conditions and liable to recall.',
    source: 'both',
    relatedSections: ['s.17A'],
  },
  {
    id: 'cto',
    term: 'Community Treatment Order (CTO)',
    definition: 'An order allowing a patient to be discharged from hospital while remaining subject to the Act. The patient must comply with mandatory conditions and can be recalled to hospital if necessary.',
    source: 'both',
    relatedSections: ['s.17A', 's.17B', 's.17E', 's.17F', 's.17G'],
  },
  {
    id: 'compelling-reason',
    term: 'Compelling Reason',
    definition: 'MHA 2025 concept (s.57A): Required to give treatment where patient refuses or has conflicting advance decision/deputy decision. A compelling reason exists ONLY if: (a) alternative treatments also conflict with patient\'s wishes, OR (b) no alternative treatments are available. Requires SOAD certification.',
    source: 'mha2025',
    relatedSections: ['s.57A'],
  },
  {
    id: 'ctr',
    term: 'Care and Treatment Review (CTR)',
    definition: 'MHA 2025 addition: A statutory review for adults with autism or learning disability who are detained or at risk of detention. Must be held within 28 days of detention, then annually.',
    source: 'mha2025',
    relatedSections: ['s.125A-G'],
  },
  {
    id: 'cetr',
    term: 'Care, Education and Treatment Review (CETR)',
    definition: 'MHA 2025 addition: A statutory review for children and young people under 18 with autism or learning disability who are detained or at risk of detention. Must be held within 14 days of detention.',
    source: 'mha2025',
    relatedSections: ['s.125A-G'],
  },
  // G
  {
    id: 'guardianship',
    term: 'Guardianship',
    definition: 'A way of providing a framework of care for patients in the community. The guardian (local authority or approved individual) has powers to require the patient to reside at a specified place, attend for treatment, and allow access to professionals.',
    source: 'both',
    relatedSections: ['s.7', 's.8'],
  },
  // H
  {
    id: 'hospital-order',
    term: 'Hospital Order',
    definition: 'A court order directing that a convicted offender be admitted to hospital for treatment under Part 3 of the Act, instead of punishment.',
    source: 'both',
    relatedSections: ['s.37'],
  },
  // I
  {
    id: 'imha',
    term: 'Independent Mental Health Advocate (IMHA)',
    definition: 'An advocate who helps qualifying patients understand their rights and the Act. Under MHA 2025, IMHA services are extended to informal patients and advocates must proactively contact qualifying compulsory patients.',
    source: 'both',
    relatedSections: ['s.130A', 's.130B', 's.130C'],
  },
  {
    id: 'informal-patient',
    term: 'Informal Patient',
    definition: 'A patient receiving treatment in hospital who is not detained under the Act - they have agreed to treatment voluntarily and are free to leave.',
    source: 'both',
  },
  // L
  {
    id: 'learning-disability',
    term: 'Learning Disability',
    definition: 'MHA 1983: A state of arrested or incomplete development of the mind which includes significant impairment of intelligence and social functioning. Can be grounds for Section 2 detention without additional requirements. For Section 3, guardianship and certain Part 3 provisions, learning disability only qualifies as mental disorder if associated with abnormally aggressive or seriously irresponsible conduct. MHA 2025: Cannot be sole basis for S3 detention - must have co-occurring psychiatric disorder.',
    source: 'both',
    relatedSections: ['s.1'],
  },
  // M
  {
    id: 'mental-disorder',
    term: 'Mental Disorder',
    definition: 'MHA 1983 definition (retained in 2025): "Any disorder or disability of the mind." Expressly excludes dependence on alcohol or drugs. Includes mental illness, personality disorder, and other disorders of the mind. Learning disability can be grounds for Section 2 but for Section 3 only qualifies if associated with abnormally aggressive or seriously irresponsible conduct.',
    source: 'both',
    relatedSections: ['s.1'],
  },
  // N
  {
    id: 'nearest-relative',
    term: 'Nearest Relative',
    definition: 'MHA 1983: A person identified by a statutory hierarchy (spouse, child, parent, sibling, etc.) who has certain powers including objecting to admission and ordering discharge. REPLACED by Nominated Person under MHA 2025.',
    source: 'mha1983',
    relatedSections: ['s.26', 's.27', 's.28', 's.29', 's.30'],
  },
  {
    id: 'nominated-person',
    term: 'Nominated Person',
    definition: 'MHA 2025 replacement for nearest relative. Patient can choose their nominated person (must be 16+ or local authority). If patient lacks capacity, AMHP can appoint. Has power to object to S3, guardianship, and CTOs.',
    source: 'mha2025',
    relatedSections: ['s.30A', 's.30B', 'Sch.A1'],
  },
  // P
  {
    id: 'psychiatric-disorder',
    term: 'Psychiatric Disorder',
    definition: 'MHA 2025 definition: "Mental disorder other than autism or learning disability." This is the type of disorder required for Section 3 detention under the 2025 amendments (autism/LD alone no longer sufficient).',
    source: 'mha2025',
    relatedSections: ['s.1', 's.3'],
  },
  // R
  {
    id: 'responsible-clinician',
    term: 'Responsible Clinician (RC)',
    definition: 'The approved clinician with overall responsibility for a patient\'s case. Has powers including renewing detention, granting leave, and making CTOs.',
    source: 'both',
    relatedSections: ['s.34'],
  },
  {
    id: 'restriction-order',
    term: 'Restriction Order',
    definition: 'An order made by the Crown Court alongside a hospital order, restricting the patient\'s discharge. Requires Secretary of State consent for leave, transfer, or discharge.',
    source: 'both',
    relatedSections: ['s.41'],
  },
  {
    id: 'relevant-disorder',
    term: 'Relevant Disorder',
    definition: 'MHA 2025 definition for Part 3 patients: "Psychiatric disorder, autism, or learning disability which has serious behavioural consequences." Broader than psychiatric disorder alone.',
    source: 'mha2025',
    relatedSections: ['s.34A'],
  },
  // S
  {
    id: 'soad',
    term: 'Second Opinion Appointed Doctor (SOAD)',
    definition: 'MHA 2025 terminology: A doctor appointed by the regulatory authority (CQC in England) to provide a second opinion on treatment. Previously referred to as "registered medical practitioner appointed...by the regulatory authority". Must certify treatment decisions comply with s.56A requirements.',
    source: 'mha2025',
    relatedSections: ['s.57', 's.57A', 's.58', 's.62ZA-62ZC'],
  },
  {
    id: 'section-2',
    term: 'Section 2 (Admission for Assessment)',
    definition: 'Compulsory admission for assessment (and treatment) for up to 28 days. Requires application by AMHP or nominated person, supported by two medical recommendations.',
    source: 'both',
    relatedSections: ['s.2'],
  },
  {
    id: 'section-3',
    term: 'Section 3 (Admission for Treatment)',
    definition: 'Compulsory admission for treatment. Under MHA 2025: requires "psychiatric disorder" (not mental disorder generally), "serious harm" threshold, and that treatment cannot be provided without detention. Initial period 3 months (was 6), renewable.',
    source: 'both',
    relatedSections: ['s.3'],
  },
  {
    id: 'section-4',
    term: 'Section 4 (Emergency Admission)',
    definition: 'Emergency admission for assessment for up to 72 hours when a second medical opinion would cause undesirable delay. Requires one medical recommendation only.',
    source: 'both',
    relatedSections: ['s.4'],
  },
  {
    id: 'section-5-2',
    term: 'Section 5(2) (Doctor\'s Holding Power)',
    definition: 'Power of doctor or approved clinician to detain an informal inpatient for up to 72 hours while arrangements for a formal assessment are made.',
    source: 'both',
    relatedSections: ['s.5(2)'],
  },
  {
    id: 'section-5-4',
    term: 'Section 5(4) (Nurse\'s Holding Power)',
    definition: 'Power of a registered mental health nurse to detain an informal inpatient for up to 6 hours until a doctor can attend.',
    source: 'both',
    relatedSections: ['s.5(4)'],
  },
  {
    id: 'section-117',
    term: 'Section 117 (After-care)',
    definition: 'Duty on NHS and local authority to provide after-care services to patients who have been detained under S3, S37, S45A, S47, or S48. Cannot be charged for. Continues until both bodies agree it is no longer needed.',
    source: 'both',
    relatedSections: ['s.117'],
  },
  {
    id: 'section-135',
    term: 'Section 135 (Warrant to Search)',
    definition: 'Magistrate\'s warrant authorising police to enter premises to remove a person believed to have a mental disorder and take them to a place of safety.',
    source: 'both',
    relatedSections: ['s.135'],
  },
  {
    id: 'section-136',
    term: 'Section 136 (Removal from Public Place)',
    definition: 'Police power to remove a person who appears to have a mental disorder from a public place to a place of safety, if they appear to be in immediate need of care or control.',
    source: 'both',
    relatedSections: ['s.136'],
  },
  // T
  {
    id: 'tribunal',
    term: 'Mental Health Tribunal',
    definition: 'Independent judicial body that reviews the detention of patients and can order discharge. Under MHA 2025, application periods extended and automatic referrals more frequent.',
    source: 'both',
    relatedSections: ['s.65-79'],
  },
];

export function searchGlossary(query: string): GlossaryTerm[] {
  const lowerQuery = query.toLowerCase();
  return GLOSSARY_TERMS.filter(
    term =>
      term.term.toLowerCase().includes(lowerQuery) ||
      term.definition.toLowerCase().includes(lowerQuery)
  );
}

export function getTermById(id: string): GlossaryTerm | undefined {
  return GLOSSARY_TERMS.find(term => term.id === id);
}

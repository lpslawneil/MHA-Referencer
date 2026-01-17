export type ImplementationStatus = 'in_force' | 'coming_soon' | 'not_yet_in_force';
export type Jurisdiction = 'england' | 'wales' | 'both';

export interface CrossReference {
  act: string;
  section: string;
  description: string;
}

export interface MHAChange {
  id: string;
  title: string;
  category: string;
  mha1983: string;
  mha2025: string;
  practicalImpact: string;
  status: ImplementationStatus;
  implementationDate?: string;
  section2025: string;
  relatedSections1983: string[];
  jurisdiction: Jurisdiction;
  crossReferences?: CrossReference[];
}

export const MHA_CHANGES: MHAChange[] = [
  // Statutory Principles
  {
    id: 'principles',
    title: 'Four Statutory Principles',
    category: 'Code of Practice',
    mha1983: 'Code of Practice contained guiding principles but these were not specified in statute.',
    mha2025: 'New section 118ZA of the 1983 Act requires decisions to be made with regard to four principles:\n\n1. Choice and autonomy - patient involvement in decisions\n2. Least restriction - minimising restrictions on liberty\n3. Therapeutic benefit - treatment must be of therapeutic benefit\n4. Person as an individual - respect for dignity, past and present wishes, and individual circumstances',
    practicalImpact: 'All decisions under the Act must have regard to these principles. Expect revised Code of Practice.',
    status: 'not_yet_in_force',
    section2025: 's.1 (amending s.118)',
    relatedSections1983: ['s.118'],
    jurisdiction: 'both',
  },

  // Appropriate Medical Treatment
  {
    id: 'appropriate-treatment',
    title: 'Appropriate Medical Treatment Redefined',
    category: 'Detention',
    mha1983: '"Appropriate medical treatment" defined in s.3(4) as treatment which is appropriate in the patient\'s case, taking into account the nature and degree of the mental disorder and all other circumstances.',
    mha2025: 'Section 8 inserts new s.1A redefining "appropriate medical treatment" throughout the 1983 Act. Treatment is only appropriate if it:\n\n• Is appropriate in the patient\'s case, AND\n• Has a reasonable prospect of alleviating, or preventing the worsening of, the disorder or one or more of its symptoms or manifestations\n\nThis therapeutic benefit test applies wherever "appropriate medical treatment" is referenced in the Act.',
    practicalImpact: 'Higher threshold - treatment must now show reasonable prospect of therapeutic benefit. Affects S3, CTOs, and all detention criteria requiring appropriate treatment.',
    status: 'not_yet_in_force',
    section2025: 's.8 (inserting s.1A)',
    relatedSections1983: ['s.3(4)', 's.17A', 's.20', 's.37'],
    jurisdiction: 'both',
  },

  // Detention Grounds
  {
    id: 'detention-grounds-s2',
    title: 'Section 2 Grounds - Assessment',
    category: 'Detention',
    mha1983: 'Patient suffering from mental disorder of a nature or degree warranting detention for assessment, and detention is in interests of patient\'s health or safety, or for protection of others.',
    mha2025: 'Section 2 amended so that patient can only be detained for assessment where:\n\n• Suffering from mental disorder AND\n• There is a risk of serious harm to health/safety of patient or serious harm to others\n• Given the nature, degree and likelihood of the harm, the patient ought to be so detained',
    practicalImpact: 'Higher threshold - "serious harm" test. Must now consider likelihood of harm explicitly.',
    status: 'not_yet_in_force',
    section2025: 's.5 (amending s.2)',
    relatedSections1983: ['s.2'],
    jurisdiction: 'both',
  },
  {
    id: 'detention-grounds-s3',
    title: 'Section 3 Grounds - Treatment',
    category: 'Detention',
    mha1983: 'Mental disorder of nature/degree making hospital treatment appropriate; necessary for health/safety of patient or protection of others; appropriate treatment available.',
    mha2025: 'Section 3 amended so that patient can only be detained for treatment where:\n\n• Suffering from a psychiatric disorder (not mental disorder generally) AND\n• There is a risk of serious harm unless patient receives treatment\n• Necessary, given nature, degree and likelihood of harm\n• Treatment cannot be provided unless patient detained\n• Appropriate medical treatment available',
    practicalImpact: 'Now requires "psychiatric disorder" (defined as mental disorder other than autism or learning disability alone). Must demonstrate treatment cannot be provided without detention. Explicit consideration of harm likelihood.',
    status: 'not_yet_in_force',
    section2025: 's.5 (amending s.3)',
    relatedSections1983: ['s.3'],
    jurisdiction: 'both',
    crossReferences: [
      { act: 'Mental Capacity Act 2005', section: 's.4', description: 'Best interests decision-making' },
    ],
  },

  // Detention Periods
  {
    id: 'detention-periods',
    title: 'Shorter Detention Periods',
    category: 'Detention',
    mha1983: 'Section 3: Initial 6 months, renewable for 6 months, then yearly.',
    mha2025: 'Section 20 amended so that detention periods are:\n\n• Initial period: 3 months (reduced from 6)\n• First renewal: 3 months\n• Second renewal: 6 months\n• Subsequent renewals: yearly',
    practicalImpact: 'More frequent reviews required. Renewal reports needed earlier.',
    status: 'not_yet_in_force',
    section2025: 's.29 (amending s.20)',
    relatedSections1983: ['s.20'],
    jurisdiction: 'both',
  },

  // Autism and Learning Disability
  {
    id: 'autism-ld-s3',
    title: 'Autism & LD Exclusion from Section 3',
    category: 'Autism & Learning Disability',
    mha1983: 'Learning disability can be grounds for Section 2 detention. For Section 3, learning disability only qualifies as mental disorder if associated with abnormally aggressive or seriously irresponsible conduct. Autism not separately defined.',
    mha2025: 'People CANNOT be detained under Section 3 solely on basis of autism or learning disability.\n\nNew definitions inserted into s.1:\n• Autism: condition which affects how a person communicates with and relates to other people, and how they experience the world around them\n• Learning disability: a state of arrested or incomplete development of the mind which includes significant impairment of intelligence and social functioning\n• Psychiatric disorder: mental disorder other than autism or learning disability',
    practicalImpact: 'Major change - autism/LD alone insufficient for S3. Must have co-occurring psychiatric disorder. S2 and Part 3 still permit detention for "relevant disorder" (includes autism/LD with serious harm risk).',
    status: 'not_yet_in_force',
    section2025: 's.3 (amending s.1 and s.3)',
    relatedSections1983: ['s.1', 's.3'],
    jurisdiction: 'both',
    crossReferences: [
      { act: 'Care Act 2014', section: 's.9', description: 'Assessment of needs' },
      { act: 'Children and Families Act 2014', section: 's.37', description: 'EHC plans' },
    ],
  },
  {
    id: 'autism-ld-reviews',
    title: 'Care and Treatment Reviews (CTRs)',
    category: 'Autism & Learning Disability',
    mha1983: 'No statutory requirement for CTRs - existed only as NHS England policy.',
    mha2025: 'New sections 125A-125G inserted into the 1983 Act creating statutory CTRs:\n\n• CETRs for under-18s (within 28 days of detention)\n• CTRs for adults (within 28 days of detention)\n• Reviews at least annually thereafter\n• Reports must be sent to ICB and local authority\n• Decision-makers must have regard to recommendations',
    practicalImpact: 'Responsible commissioners must arrange reviews. Reports have legal weight.',
    status: 'not_yet_in_force',
    section2025: 's.4 (inserting ss.125A-125G)',
    relatedSections1983: [],
    jurisdiction: 'england',
  },
  {
    id: 'autism-ld-registers',
    title: 'Risk Registers for Autism/LD',
    category: 'Autism & Learning Disability',
    mha1983: 'No equivalent provision.',
    mha2025: 'ICBs (and Welsh equivalents) must establish and maintain registers of people with autism or learning disability who may be at risk of detention.\n\nNew s.125E: ICBs and local authorities must seek to ensure that the needs of people with autism or a learning disability can be met without detaining them under Part 2.',
    practicalImpact: 'Preventive focus - identifying and supporting people before crisis. Duty on both health and local authorities to meet needs without detention.',
    status: 'not_yet_in_force',
    section2025: 's.4 (inserting ss.125D-125E)',
    relatedSections1983: [],
    jurisdiction: 'england',
  },

  // Nominated Person
  {
    id: 'nominated-person',
    title: 'Nominated Person (replaces Nearest Relative)',
    category: 'Nominated Person',
    mha1983: 'Nearest relative determined by statutory hierarchy (s.26). Patient cannot choose. NR can object to S3/guardianship, order discharge, apply to tribunal.',
    mha2025: 'New "Nominated Person" replaces nearest relative:\n\n• Patient can choose their nominated person (must have capacity if 16+, or competence if under 16)\n• Nominated person must be 16+ years old\n• Written appointment must be witnessed by approved mental health professional or IMHA\n• If patient lacks capacity (16+) or competence (under 16), the AMHP can appoint on their behalf\n• Can object to S3, guardianship, CTOs\n• County court can terminate appointment if nominated person acts unreasonably',
    practicalImpact: 'Patients have control over who represents them. AMHPs must work with nominated persons. New appointment procedures.',
    status: 'not_yet_in_force',
    section2025: 's.24-28, Sch.2',
    relatedSections1983: ['s.26', 's.27', 's.28', 's.29', 's.30'],
    jurisdiction: 'both',
  },
  {
    id: 'nominated-person-objection',
    title: 'Nominated Person Objection Rights',
    category: 'Nominated Person',
    mha1983: 'Nearest relative objection blocks S3/guardianship application entirely (unless displaced by court).',
    mha2025: 'Nominated person can object to S3/guardianship BUT application can proceed if AMHP certifies:\n\n• The patient would be likely to act in a manner dangerous to themselves or others if not detained\n\nOR\n\n• Consultation with the nominated person was not reasonably practicable',
    practicalImpact: 'Objection is not absolute barrier. AMHP certification provides override mechanism.',
    status: 'not_yet_in_force',
    section2025: 's.25 (amending s.11)',
    relatedSections1983: ['s.11(4)'],
    jurisdiction: 'both',
  },
  {
    id: 'nominated-person-discharge',
    title: 'Nominated Person Discharge Rights',
    category: 'Nominated Person',
    mha1983: 'Nearest relative can order discharge. RC can bar discharge for 6 months.',
    mha2025: 'Nominated person retains right to order discharge. Barring period reduced:\n\n• RC can bar nominated person\'s discharge order for 3 months (reduced from 6)\n• After barring, nominated person can apply to tribunal immediately',
    practicalImpact: 'Shorter barring period - earlier tribunal application right.',
    status: 'not_yet_in_force',
    section2025: 's.26 (amending s.25)',
    relatedSections1983: ['s.25'],
    jurisdiction: 'both',
  },

  // Community Treatment Orders
  {
    id: 'cto-grounds',
    title: 'CTO Grounds',
    category: 'Community Treatment Orders',
    mha1983: 'Patient liable to detention for treatment; appropriate treatment available; necessary for health/safety or protection of others that patient receive treatment; treatment can be provided without detention subject to recall; necessary that RC can recall patient.',
    mha2025: 'Section 17A amended so CTOs require:\n\n• Patient suffering from psychiatric disorder (not autism/LD alone for Part 2 patients)\n• Risk of serious harm to patient or others unless treatment provided\n• Necessary given nature, degree and likelihood of harm\n• Treatment can be provided without detention subject to recall\n• Necessary that RC can recall patient\n• Appropriate treatment available',
    practicalImpact: '"Serious harm" test applies. Psychiatric disorder only (not autism/LD alone for Part 2 patients).',
    status: 'not_yet_in_force',
    section2025: 's.6 (amending s.17A)',
    relatedSections1983: ['s.17A'],
    jurisdiction: 'both',
  },
  {
    id: 'cto-community-clinician',
    title: 'Community Clinician Role',
    category: 'Community Treatment Orders',
    mha1983: 'No separate community clinician role.',
    mha2025: 'New "community clinician" role - an approved clinician responsible for supervising community treatment. Must be consulted on:\n\n• Making CTOs\n• Varying or suspending conditions\n• Recalling patients to hospital\n• Revoking CTOs\n\nMay be the same person as the responsible clinician or different.',
    practicalImpact: 'Community perspective required in CTO decisions. May be different from RC.',
    status: 'not_yet_in_force',
    section2025: 's.22 (amending s.17A-17G)',
    relatedSections1983: ['s.17A', 's.17B', 's.17E', 's.17F'],
    jurisdiction: 'both',
  },
  {
    id: 'cto-conditions',
    title: 'CTO Conditions Must Be "Necessary"',
    category: 'Community Treatment Orders',
    mha1983: 'Conditions must be "necessary or appropriate" for treatment, preventing risk, or ensuring patient receives treatment.',
    mha2025: 'Section 17B amended: conditions must now be "necessary" only. The word "appropriate" is removed, creating a higher threshold.',
    practicalImpact: 'Higher threshold for imposing conditions.',
    status: 'not_yet_in_force',
    section2025: 's.23 (amending s.17B)',
    relatedSections1983: ['s.17B(2)'],
    jurisdiction: 'both',
  },

  // Tribunals
  {
    id: 'tribunal-s2-period',
    title: 'Tribunal Application Period - Section 2',
    category: 'Tribunals',
    mha1983: 'Patient can apply within 14 days of admission.',
    mha2025: 'Section 66 amended: patient can apply within 21 days of admission (extended from 14 days).',
    practicalImpact: 'Longer window for S2 patients to apply.',
    status: 'not_yet_in_force',
    section2025: 's.30 (amending s.66)',
    relatedSections1983: ['s.66(2)(a)'],
    jurisdiction: 'both',
  },
  {
    id: 'tribunal-s3-period',
    title: 'Tribunal Application Period - Section 3',
    category: 'Tribunals',
    mha1983: 'Patient can apply once within first 6 months, then once during each renewal period.',
    mha2025: 'Section 66 amended: patient can apply within first 3 months (aligned with shorter detention period).',
    practicalImpact: 'Aligns with shorter initial detention period. Earlier access to tribunal.',
    status: 'not_yet_in_force',
    section2025: 's.30 (amending s.66)',
    relatedSections1983: ['s.66(2)(b)'],
    jurisdiction: 'both',
  },
  {
    id: 'tribunal-auto-referral',
    title: 'Automatic Tribunal Referrals',
    category: 'Tribunals',
    mha1983: 'Managers must refer if no tribunal in first 6 months (S3) or 3 years thereafter.',
    mha2025: 'Section 68 amended to increase frequency of automatic referrals:\n\n• S3 patients: referral if no tribunal in first 3 months, then within each renewal period\n• CTO patients: referral if no tribunal in first 6 months, then within each renewal period\n• All patients: annual referral if no tribunal in previous 12 months',
    practicalImpact: 'More frequent automatic reviews. Maximum 12 months between tribunals.',
    status: 'not_yet_in_force',
    section2025: 's.31 (amending s.68)',
    relatedSections1983: ['s.68'],
    jurisdiction: 'both',
  },

  // Care and Treatment Plans
  {
    id: 'care-treatment-plans',
    title: 'Statutory Care and Treatment Plans',
    category: 'Patient Rights',
    mha1983: 'No statutory requirement for care plans in England (existed in Code of Practice only). In Wales, statutory care and treatment plans already exist under the Mental Health (Wales) Measure 2010.',
    mha2025: 'Section 21 inserts new section 130ZA into 1983 Act creating statutory care and treatment plans for England:\n\n• Must include patient\'s views on treatment\n• Clinical justification for treatment\n• Therapeutic aims of treatment\n• How carers will be involved\n\nPlan must be given to patient and reviewed when:\n• Following CTR/CETR recommendations\n• Significant change in condition or circumstances\n• Change in detention status being considered\n• Tribunal referral made\n• Patient requests a review',
    practicalImpact: 'Legal requirement - must document and share plans. Statutory review triggers ensure plans stay current.',
    status: 'not_yet_in_force',
    section2025: 's.21 (inserting s.130ZA)',
    relatedSections1983: [],
    jurisdiction: 'england',
  },

  // IMHA
  {
    id: 'imha-informal',
    title: 'IMHA Extended to Informal Patients',
    category: 'Patient Rights',
    mha1983: 'IMHA available to qualifying compulsory patients only in England. In Wales, IMHAs are already available to informal patients under the Mental Health (Wales) Measure 2010.',
    mha2025: 'Section 130A amended: IMHA now available to "qualifying informal patients" in England - those receiving treatment or assessment for mental disorder as inpatients who are not detained.',
    practicalImpact: 'Broader advocacy access in England. Commissioners must fund expanded service.',
    status: 'not_yet_in_force',
    section2025: 's.40, Sch.3 (amending ss.130A-130D)',
    relatedSections1983: ['s.130A', 's.130B', 's.130C'],
    jurisdiction: 'england',
  },
  {
    id: 'imha-proactive',
    title: 'Proactive IMHA Contact',
    category: 'Patient Rights',
    mha1983: 'IMHA arranged on request or referral.',
    mha2025: 'Section 130B amended: advocacy providers must proactively visit qualifying compulsory patients to:\n\n• Determine whether patient has capacity to decide about IMHA support\n• Ascertain whether patient wants IMHA help\n• If patient lacks capacity, determine whether IMHA support would be in their best interests',
    practicalImpact: 'Automatic outreach - not dependent on referrals or requests.',
    status: 'not_yet_in_force',
    section2025: 's.40, Sch.3 (amending s.130B)',
    relatedSections1983: ['s.130B'],
    jurisdiction: 'england',
    crossReferences: [
      { act: 'Mental Capacity Act 2005', section: 's.3', description: 'Inability to make decisions' },
    ],
  },

  // After-care
  {
    id: 'aftercare-notice',
    title: 'Written Notice to End After-care',
    category: 'Patient Rights',
    mha1983: 'After-care duty under s.117 continues until both bodies agree it is no longer needed. No specific process required.',
    mha2025: 'Section 117 amended: before ending s.117 after-care, the responsible bodies must give the person written notice explaining:\n\n• That they propose to end the after-care\n• The reasons for ending it\n• How the person can challenge the decision',
    practicalImpact: 'More transparent process for ending after-care. Patient can challenge.',
    status: 'not_yet_in_force',
    section2025: 's.46 (amending s.117)',
    relatedSections1983: ['s.117'],
    jurisdiction: 'both',
    crossReferences: [
      { act: 'Care Act 2014', section: 's.39', description: 'Ordinary residence disputes' },
    ],
  },

  // Human Rights Act
  {
    id: 'hra-private-providers',
    title: 'Human Rights Act - Private Providers',
    category: 'Other',
    mha1983: 'Private providers not automatically subject to HRA when delivering MHA-related services.',
    mha2025: 'Section 51 provides that registered care providers are exercising public functions (and so subject to HRA) when providing:\n\n• After-care services under s.117\n• Assessment or treatment for detained patients where arranged by NHS',
    practicalImpact: 'Private providers can be challenged under HRA for MHA-related services.',
    status: 'not_yet_in_force',
    section2025: 's.51',
    relatedSections1983: [],
    jurisdiction: 'both',
    crossReferences: [
      { act: 'Human Rights Act 1998', section: 's.6', description: 'Acts of public authorities' },
    ],
  },

  // Places of Safety
  {
    id: 'places-of-safety',
    title: 'Police Stations Prohibited as Places of Safety',
    category: 'Other',
    mha1983: 'Policing and Crime Act 2017 prohibited police stations as places of safety for under-18s. For adults, police stations can currently only be used in exceptional circumstances (Code of Practice guidance).',
    mha2025: 'Section 48 amends s.135 and s.136: police stations will be prohibited as places of safety in all circumstances. This removes the exceptional circumstances provision for adults.',
    practicalImpact: 'Health-based places of safety must be available for all. No exceptions for adults.',
    status: 'not_yet_in_force',
    section2025: 's.48 (amending ss.135, 136)',
    relatedSections1983: ['s.135', 's.136'],
    jurisdiction: 'both',
  },

  // Responsible Clinician Nomination
  {
    id: 'rc-nomination',
    title: 'Responsible Clinician Nomination',
    category: 'Other',
    mha1983: 'Responsible clinician described as the approved clinician with overall responsibility for the patient\'s case.',
    mha2025: 'Section 10 amends the definition: RC is now "nominated by the managers of the relevant hospital" to have overall responsibility for the patient\'s case. Formal nomination process required.',
    practicalImpact: 'Hospital managers must formally nominate RCs. Creates clearer accountability.',
    status: 'not_yet_in_force',
    section2025: 's.10 (amending s.34)',
    relatedSections1983: ['s.34'],
    jurisdiction: 'both',
  },

  // Remote Assessment
  {
    id: 'remote-assessment',
    title: 'Remote Assessment Provisions',
    category: 'Other',
    mha1983: 'No statutory provision for remote assessments. In-person examinations required.',
    mha2025: 'Section 19 allows certain interviews and examinations to be conducted remotely via "live audio link" or "live video link" for treatment decision purposes. Does not apply to assessments for detention.',
    practicalImpact: 'Enables remote consultations for certain treatment decisions. Does not apply to initial detention assessments.',
    status: 'not_yet_in_force',
    section2025: 's.19',
    relatedSections1983: [],
    jurisdiction: 'both',
  },

  // Wales-specific - Code of Practice
  {
    id: 'wales-code',
    title: 'Welsh Ministers Code of Practice',
    category: 'Code of Practice',
    mha1983: 'Code of Practice provisions applied to England and Wales similarly.',
    mha2025: 'Section 2 amends s.118 for Wales: Welsh Ministers have specific powers for the Welsh Code of Practice. Codes must be laid before Senedd Cymru with 40-day resolution period.',
    practicalImpact: 'Wales may develop different guidance. Check which Code applies.',
    status: 'not_yet_in_force',
    section2025: 's.2 (amending s.118)',
    relatedSections1983: ['s.118'],
    jurisdiction: 'wales',
  },

  // Advance Choice Documents
  {
    id: 'advance-choice',
    title: 'Advance Choice Documents',
    category: 'Patient Rights',
    mha1983: 'No statutory provision for advance choice documents under MHA (advance decisions existed under MCA only).',
    mha2025: 'Section 44 creates new duty: ICBs (England) and Local Health Boards (Wales) must promote awareness of advance choice documents to patients within 12 months of discharge from detention.\n\nAdvance choice documents allow patients to record preferences about future treatment while they have capacity.',
    practicalImpact: 'Proactive support for advance planning. Not legally binding but must be considered in treatment decisions.',
    status: 'not_yet_in_force',
    section2025: 's.44',
    relatedSections1983: [],
    jurisdiction: 'both',
    crossReferences: [
      { act: 'Mental Capacity Act 2005', section: 's.24-26', description: 'Advance decisions to refuse treatment' },
    ],
  },

  // Treatment Decision-Making
  {
    id: 'treatment-decisions',
    title: 'Clinical Checklist for Treatment Decisions',
    category: 'Patient Rights',
    mha1983: 'No statutory checklist for treatment decisions - professional discretion guided by Code of Practice only.',
    mha2025: 'Section 11 inserts new s.56A requiring approved clinicians making treatment decisions to:\n\n• Identify and evaluate alternative treatments available\n• Take steps to assist patient participation in decision-making\n• Consider patient\'s past and present wishes, feelings, beliefs and values\n• Consult nominated person, IMHA, and any interested carers\n• Not rely on assumptions based on age, appearance, condition or behaviour',
    practicalImpact: 'Statutory duty on clinicians. SOAD must certify compliance. Strengthens patient voice in treatment.',
    status: 'not_yet_in_force',
    section2025: 's.11 (inserting s.56A)',
    relatedSections1983: [],
    jurisdiction: 'both',
  },

  // Conflicting Treatment Decisions
  {
    id: 'treatment-conflicts',
    title: 'Treatment Against Patient Wishes',
    category: 'Patient Rights',
    mha1983: 'Treatment could proceed under s.63 despite patient refusal, subject to s.58 SOAD requirements after 3 months.',
    mha2025: 'Section 13 inserts new s.57A creating framework where patient refuses or has valid advance decision:\n\n• Treatment can only proceed with "compelling reason"\n• Compelling reason exists only if alternatives also conflict with wishes OR no alternatives available\n• Requires SOAD certification\n• SOAD must consult nurse and one other professional involved in care',
    practicalImpact: 'Higher threshold for overriding patient wishes. More safeguards when proceeding against refusal.',
    status: 'not_yet_in_force',
    section2025: 's.13 (inserting s.57A)',
    relatedSections1983: ['s.63'],
    jurisdiction: 'both',
  },

  // SOAD Period Change
  {
    id: 'soad-period',
    title: 'SOAD Certificate Period Reduced',
    category: 'Patient Rights',
    mha1983: 'SOAD certificate required for medication after 3 months if patient does not consent.',
    mha2025: 'Section 58 of 1983 Act amended: SOAD certificate now required after 2 months (reduced from 3 months) for non-consenting patients.',
    practicalImpact: 'Earlier independent oversight of medication. More frequent SOAD involvement.',
    status: 'not_yet_in_force',
    section2025: 'ss.11-17 (amending s.58)',
    relatedSections1983: ['s.58'],
    jurisdiction: 'both',
  },

  // Urgent ECT
  {
    id: 'urgent-ect',
    title: 'Urgent ECT Framework',
    category: 'Patient Rights',
    mha1983: 'Emergency ECT provisions under s.62(1A)-(1C) allowed life-saving ECT without full safeguards.',
    mha2025: 'Section 18 inserts new ss.62ZA-62ZC creating framework for urgent ECT:\n\n• Life-saving ECT or ECT to prevent serious deterioration requires SOAD certificate\n• SOAD must consult nurse and nominated person where practicable\n• In exceptional circumstances, approved clinician may issue interim certificate\n• CQC/HIW must be notified of interim certifications\n• Regulator must report on use of interim certificates annually',
    practicalImpact: 'More oversight of urgent ECT. Interim certificates must be reported. Annual regulatory reporting.',
    status: 'not_yet_in_force',
    section2025: 's.18 (inserting ss.62ZA-62ZC)',
    relatedSections1983: ['s.62'],
    jurisdiction: 'both',
  },

  // Guardianship
  {
    id: 'guardianship',
    title: 'Guardianship Grounds',
    category: 'Detention',
    mha1983: 'Guardianship available if patient has mental disorder warranting reception into guardianship and it is necessary for welfare or protection of others.',
    mha2025: 'Section 7 amends guardianship to cover:\n\n• Psychiatric disorder, OR\n• Autism or learning disability which has serious behavioural consequences\n\nThe "serious harm" test does NOT apply to guardianship. The welfare/protection of others test is retained.',
    practicalImpact: 'Guardianship now uses "psychiatric disorder" or autism/LD with serious behavioural consequences. Does not require the serious harm threshold that applies to detention.',
    status: 'not_yet_in_force',
    section2025: 's.7 (amending s.7)',
    relatedSections1983: ['s.7'],
    jurisdiction: 'both',
  },

  // Hospital Transfers
  {
    id: 'hospital-transfers',
    title: 'Hospital Transfer Consultation',
    category: 'Other',
    mha1983: 'Transfers between hospitals regulated under s.19 but no specific consultation requirement.',
    mha2025: 'Section 19 of 1983 Act amended: nominated person must be consulted before hospital transfers where practicable.',
    practicalImpact: 'Nominated person has say in transfer decisions.',
    status: 'not_yet_in_force',
    section2025: 's.21 (amending s.19)',
    relatedSections1983: ['s.19'],
    jurisdiction: 'both',
  },

  // Part 3 - Relevant Disorder
  {
    id: 'part3-relevant-disorder',
    title: 'Part 3: "Relevant Disorder" for Criminal Proceedings',
    category: 'Other',
    mha1983: 'Court orders (s.35, s.37, s.47) required "mental disorder".',
    mha2025: 'Sections 7-11 amend Part 3 to use "relevant disorder" which includes:\n\n• Psychiatric disorder, OR\n• Autism or learning disability where there is a risk of serious harm\n\nThis means autism/LD can still ground Part 3 detention where there is serious harm risk.',
    practicalImpact: 'Different rules for Part 3 vs Part 2. Autism/LD patients in criminal system treated differently.',
    status: 'not_yet_in_force',
    section2025: 'ss.7-11 (amending Part 3)',
    relatedSections1983: ['s.35', 's.37', 's.47'],
    jurisdiction: 'both',
  },

  // Conditional Discharge - Deprivation of Liberty
  {
    id: 'conditional-discharge-dol',
    title: 'Conditional Discharge with Deprivation of Liberty',
    category: 'Other',
    mha1983: 'Following Supreme Court ruling in Secretary of State for Justice v MM [2018], gap in law meant conditionally discharged patients could not lawfully be subject to conditions amounting to deprivation of liberty.',
    mha2025: 'Section 35 amends ss.42 and 73: either the Secretary of State or the tribunal can now order supervised discharge of restricted patients with conditions that may amount to deprivation of liberty, addressing the "MM gap".',
    practicalImpact: 'Enables step-down from hospital to supervised community placements for restricted patients.',
    status: 'coming_soon',
    implementationDate: '18 February 2026',
    section2025: 's.35 (amending ss.42, 73)',
    relatedSections1983: ['s.42', 's.73'],
    jurisdiction: 'both',
  },
];

export const CATEGORIES = [
  'Code of Practice',
  'Detention',
  'Autism & Learning Disability',
  'Nominated Person',
  'Community Treatment Orders',
  'Tribunals',
  'Patient Rights',
  'Other',
];

export function getChangesByCategory(category: string): MHAChange[] {
  return MHA_CHANGES.filter(change => change.category === category);
}

export function getChangeById(id: string): MHAChange | undefined {
  return MHA_CHANGES.find(change => change.id === id);
}

export function getChangesByJurisdiction(jurisdiction: Jurisdiction): MHAChange[] {
  return MHA_CHANGES.filter(change =>
    change.jurisdiction === jurisdiction || change.jurisdiction === 'both'
  );
}

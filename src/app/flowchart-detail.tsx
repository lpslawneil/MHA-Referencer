import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import * as Haptics from 'expo-haptics';
import Animated, { FadeIn, FadeInDown } from 'react-native-reanimated';
import {
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Circle,
  ArrowRight,
} from 'lucide-react-native';
import { GlassCard } from '@/components/GlassCard';
import { COLORS } from '@/lib/colors';

interface FlowchartStep {
  id: number;
  title: string;
  description: string;
  details?: string[];
  isDecision?: boolean;
  yesPath?: string;
  noPath?: string;
}

interface FlowchartData {
  id: string;
  title: string;
  description: string;
  steps: FlowchartStep[];
}

const FLOWCHART_DATA: Record<string, FlowchartData> = {
  'admission-s2': {
    id: 'admission-s2',
    title: 'Section 2 Admission',
    description: 'Assessment admission process when the amendments come into force',
    steps: [
      {
        id: 1,
        title: 'Application Initiated',
        description: 'An Approved Mental Health Professional (AMHP) or nominated person initiates the application.',
        details: [
          'AMHP is the usual applicant',
          'Must have seen patient within 14 days',
          'Nominated person could also apply but this is rare',
        ],
      },
      {
        id: 2,
        title: 'Medical Recommendations',
        description: 'Two medical recommendations are required from registered medical practitioners.',
        details: [
          'One must be Section 12 approved',
          'One should have previous acquaintance with the patient (e.g., GP)',
          'Both must examine patient within 5 clear days of each other',
        ],
      },
      {
        id: 3,
        title: 'Serious Harm Test (NEW)',
        description: 'Under the 2025 Act, the "serious harm" test must be satisfied.',
        details: [
          'Risk of serious harm to the health or safety of the patient or of another person unless the patient is detained',
          'Given the nature, degree and likelihood of the harm, the patient ought to be so detained',
          'Raises threshold of risk and includes likelihood to nature and degree',
        ],
      },
      {
        id: 4,
        title: 'Mental Disorder',
        description: 'Patient must have a mental disorder warranting detention.',
        details: [
          'Must be of a nature or degree requiring detention for assessment (or assessment followed by treatment)',
          'No change',
        ],
      },
      {
        id: 5,
        title: 'Informing Nominated Person',
        description: 'The nominated person must be informed of the application and their powers.',
        details: [
          'Replaces informing "nearest relative"',
          'Informing required unless impracticable (no change)',
          'Views must be taken into account (no change)',
        ],
      },
      {
        id: 6,
        title: 'Admission Completed',
        description: 'Patient is admitted to hospital for up to 28 days for assessment/followed by treatment.',
        details: [
          'Maximum 28 days duration (no change)',
          'Cannot be renewed (unlike section 3) (no change)',
          'Patient can apply to Tribunal once within 21 days of admission (rather than 14 days)',
          'A care and treatment plan must be prepared (new)',
        ],
      },
    ],
  },
  'admission-s3': {
    id: 'admission-s3',
    title: 'Section 3 Admission',
    description: 'Treatment admission process when the amendments come into force',
    steps: [
      {
        id: 1,
        title: 'Application Initiated',
        description: 'An AMHP or nominated person initiates the application for treatment.',
        details: [
          'AMHP is the usual applicant (no change)',
          'Must have seen patient within 14 days (no change)',
        ],
      },
      {
        id: 2,
        title: 'Medical Recommendations',
        description: 'Two medical recommendations required.',
        details: [
          'One must be Section 12 approved (no change)',
          'Both examine within 5 clear days of each other (no change)',
        ],
      },
      {
        id: 3,
        title: 'Psychiatric Disorder Requirement (NEW)',
        description: 'Patient must have a psychiatric disorder (instead of \'mental disorder\').',
        details: [
          'Learning disability alone no longer qualifies (in future)',
          'Autism alone no longer qualifies (in future)',
          'Must be of nature or degree requiring treatment in hospital (no change)',
        ],
      },
      {
        id: 4,
        title: 'Serious Harm Test (NEW)',
        description: 'The new serious harm threshold must be met.',
        details: [
          'Risk of serious harm may be caused to the health or safety of the patient or of another person unless the patient receives medical treatment',
          'Given the nature, degree and likelihood of the harm, it is necessary for the patient to receive medical treatment',
          'Raises threshold of risk and includes likelihood to nature and degree',
        ],
      },
      {
        id: 5,
        title: 'Therapeutic Benefit (NEW)',
        description: 'Appropriate medical treatment must have a realistic prospect of providing therapeutic benefit.',
        details: [
          'Treatment be appropriate and available',
          'Must have a realistic prospect of alleviating, or preventing the worsening of, the disorder or one or more of its symptoms or manifestations',
          'Changes \'therapeutic purpose\' test to \'therapeutic prospect\' test in the definition of appropriate medical treatment',
        ],
      },
      {
        id: 6,
        title: 'Nominated Person Consultation (NEW)',
        description: 'The nominated person must be consulted.',
        details: [
          'AMHP must consult unless not reasonably practicable or would involve unreasonable delay (no change)',
          'Nominated person can object to admission for treatment',
          'AMHP can nevertheless make the application if the patient would be likely to act in a manner dangerous to themselves or others (new)',
          'AMHP will no longer need to apply to County Court to displace the nominated person in these circumstances',
        ],
      },
      {
        id: 7,
        title: 'Admission Completed',
        description: 'Patient admitted for up to 3 months initially.',
        details: [
          'A care and treatment plan must be prepared (new)',
          'Initial period reduced from 6 to 3 months (new)',
          'Can be renewed for 3 months, then 6-monthly (new)',
          'Patient can apply to Tribunal in each period (more regular)',
        ],
      },
    ],
  },
  'nominated-person': {
    id: 'nominated-person',
    title: 'Nominated Person Appointment',
    description: 'How the nominated person is chosen or assigned when the amendments come into force',
    steps: [
      {
        id: 1,
        title: 'Patient Capacity Check',
        description: 'Assess whether the patient has capacity to nominate.',
        details: [
          'Use Mental Capacity Act 2005 principles for 16+ year olds, or competence for under 16s',
          'Capacity/competence is decision-specific',
          'May fluctuate over time',
          'Health/care professional or IMHA must have no reason to think patient lacks capacity/competence',
          'Health/care professional or IMHA must have no reason to think nominated person lacks capacity/competence, is exercising fraud/undue pressure or is unsuitable to act',
        ],
      },
      {
        id: 2,
        title: 'Patient Has Capacity',
        description: 'If patient has capacity, they can nominate their chosen person.',
        details: [
          'Nominated person must be 16+ (or 18+ if patient under 16)',
          'Nominated person must agree',
          'Nomination must be in writing, signed by patient and witnessed by health/care professional or IMHA',
          'Can be anyone unless disqualified by court order terminating previous appointment',
        ],
      },
      {
        id: 3,
        title: 'Patient Lacks Capacity',
        description: 'If patient lacks capacity, the default rules apply.',
        details: [
          'Previous nomination may still stand',
          'Or default hierarchy applies',
          'Or court can appoint',
        ],
      },
      {
        id: 4,
        title: 'Default Hierarchy',
        description: 'The default nominated person hierarchy if no nomination exists.',
        details: [
          'Health and welfare LPA/deputy',
          'Local authority with parental responsibility',
          'Otherwise, AMHP must take into account patient\'s past and present wishes and feelings so far as reasonably ascertainable',
        ],
      },
      {
        id: 5,
        title: 'Record the Nomination',
        description: 'The nomination must be properly recorded.',
        details: [
          'Written record required',
          'Nominated person must confirm acceptance',
          'Patient should receive copy',
        ],
      },
      {
        id: 6,
        title: 'Changing Nominated Person',
        description: 'The nominated person can be changed.',
        details: [
          'Patient can change at any time if they have capacity/competence',
          'Nominated person can resign',
          'Court can displace if appropriate',
        ],
      },
      {
        id: 7,
        title: 'Nominated Person Rights',
        description: 'The nominated person has important rights.',
        details: [
          'Right to information',
          'Right to be consulted',
          'Right to apply for discharge',
          'Right to apply to Tribunal',
        ],
      },
    ],
  },
  'cto': {
    id: 'cto',
    title: 'Community Treatment Orders',
    description: 'Making, varying and revoking CTOs when the amendments come into force',
    steps: [
      {
        id: 1,
        title: 'Eligibility Check',
        description: 'Patient must meet criteria for CTO.',
        details: [
          'Must be detained under Section 3 or unrestricted Part 3',
          'Treatment can be provided in community',
          'Appropriate treatment is available',
        ],
      },
      {
        id: 2,
        title: 'Serious Harm Test (NEW)',
        description: 'The CTO must be necessary to prevent serious harm.',
        details: [
          'Without CTO there would be serious harm risk',
          'To patient\'s health or safety',
          'Or to protection of others',
        ],
      },
      {
        id: 3,
        title: 'Clinician Agreement',
        description: 'The responsible clinician and community clinician (if different) must agree a CTO is appropriate.',
        details: [
          'RC makes the CTO',
          'Must be satisfied criteria are met',
          'Must consult team',
          'Must get the agreement of the community clinician if different to the RC (NEW)',
        ],
      },
      {
        id: 4,
        title: 'AMHP Agreement',
        description: 'An AMHP must agree the CTO is appropriate.',
        details: [
          'Provides independent check',
          'Must agree in writing',
          'Must state criteria are met',
        ],
      },
      {
        id: 5,
        title: 'Conditions Set',
        description: 'Mandatory and discretionary conditions are set.',
        details: [
          'Mandatory: make self available for examination by RC for renewal',
          'Mandatory: make self available for examination by SOAD if required',
          'Discretionary: residence, treatment compliance, etc.',
          'If RC is not the community clinician, must consult with them before varying or suspending conditions unless this would involve unreasonable delay (NEW)',
        ],
      },
      {
        id: 6,
        title: 'Nominated Person Consulted (NEW)',
        description: 'The nominated person must be consulted.',
        details: [
          'Views must be sought unless it is not reasonably practicable or would involve unreasonable delay',
          'Can object to CTO (NEW)',
          'RC can still grant CTO if patient should be discharged and without a CTO patient would be likely to act in a dangerous manner (NEW)',
        ],
      },
      {
        id: 7,
        title: 'CTO Made',
        description: 'The CTO is formally made and patient discharged subject to the recall power.',
        details: [
          'Patient leaves hospital',
          'Subject to conditions',
          'Can be recalled if mandatory conditions breached or recall criteria met',
        ],
      },
      {
        id: 8,
        title: 'Duration & Renewal',
        description: 'CTO lasts 6 months initially, then renewable.',
        details: [
          'First renewal: further 6 months',
          'Subsequent renewals: 12 months',
          'Patient can apply to Tribunal',
        ],
      },
      {
        id: 9,
        title: 'Recall & Revocation',
        description: 'CTO can be recalled and, if criteria met, revoked.',
        details: [
          'Recall: up to 72 hours in hospital',
          'RC makes decision; if RC is not community clinician, must consult before recall/revocation unless this would involve unreasonable delay (NEW)',
          'AMHP required for revocation',
          'Revocation: patient becomes subject to previous detention section again',
        ],
      },
    ],
  },
  'treatment-consent': {
    id: 'treatment-consent',
    title: 'Treatment & Consent',
    description: 'Part 4 treatment rules and SOAD requirements when the amendments come into force (NEW)',
    steps: [
      {
        id: 1,
        title: 'Identify Treatment Type',
        description: 'Determine what category the treatment falls into.',
        details: [
          'Section 57: Requires consent + SOAD (e.g., psychosurgery)',
          'Section 58: Requires consent or SOAD after 2 months (instead of 3 months)',
          'Section 58A: ECT - special rules',
          'Section 63: Other treatment for the relevant disorder',
        ],
      },
      {
        id: 2,
        title: 'Check Patient Capacity',
        description: 'Assess whether patient has capacity to consent.',
        details: [
          'Use Mental Capacity Act principles',
          'Capacity is treatment-specific',
          'Document assessment',
        ],
      },
      {
        id: 3,
        title: 'Patient Has Capacity & Consents',
        description: 'If patient has capacity and consents, treatment can proceed.',
        details: [
          'Consent must be valid',
          'Must be informed',
          'Document consent',
        ],
      },
      {
        id: 4,
        title: 'Patient Refuses or Lacks Capacity',
        description: 'Different rules apply depending on treatment type.',
        details: [
          'Section 57 treatments cannot proceed without consent and SOAD',
          'Section 58: need SOAD certificate',
          'ECT: special rules for incapacitous patients',
        ],
      },
      {
        id: 5,
        title: 'Clinical Checklist (NEW)',
        description: 'Approved clinician must follow the checklist in s.56A which involves:',
        details: [
          'Identifying alternatives available',
          'Encourage patient participation',
          'Not make unjustified assumptions',
          'Consider past/present wishes, feelings, beliefs and values',
          'Views of relevant others',
        ],
      },
      {
        id: 6,
        title: 'SOAD Referral Request',
        description: 'Second Opinion Appointed Doctor if required to assess and consult.',
        details: [
          'SOAD is independent psychiatrist',
          'Must interview patient (in person or remotely), consult with other professionals',
          'Must certify treatment is appropriate and AC\'s complied with s.56A clinical checklist (NEW)',
        ],
      },
      {
        id: 7,
        title: 'Treatment Proceeds',
        description: 'Treatment can proceed in accordance with certificate.',
        details: [
          'Must follow certificate terms',
          'Review at intervals',
          'New certificate needed for changes',
        ],
      },
    ],
  },
  'tribunal': {
    id: 'tribunal',
    title: 'Tribunal Applications',
    description: 'Application periods and automatic referrals for Part 2 patients when the amendments come into force',
    steps: [
      {
        id: 1,
        title: 'Patient Right to Apply',
        description: 'Detained patients have the right to apply to the Tribunal.',
        details: [
          'Section 2: once during 28-day period (can apply within 21-days not 14)',
          'Section 3: once in first 3 months, second 3 months, next 6 months, then annually (NEW)',
          'CTO patients: once in first 6 months, next 6 months then annually',
        ],
      },
      {
        id: 2,
        title: 'Nominated Person Right to Apply',
        description: 'The nominated person can apply to the Tribunal when their powers are blocked.',
        details: [
          'If nominated person\'s order for discharge is barred by the RC under s.25',
          'If nominated person\'s objection to S3/guardianship/CTO is overridden by AMHP certification',
          'Barring period reduced from 6 months to 3 months (NEW)',
        ],
      },
      {
        id: 3,
        title: 'Automatic Referrals (NEW)',
        description: 'Hospital managers must refer if patient doesn\'t apply.',
        details: [
          'Section 3: referral if no application in first 3 months',
          'Subsequent referral in next 3-12 months then annually',
          'New automatic referral periods under 2025 Act',
        ],
      },
      {
        id: 4,
        title: 'Application Made',
        description: 'Application submitted to Tribunal.',
        details: [
          'Can be made by patient',
          'Or by nominated person (when their powers are blocked)',
          'Or automatic referral by hospital managers',
        ],
      },
      {
        id: 5,
        title: 'Reports Prepared',
        description: 'Hospital prepares reports for Tribunal.',
        details: [
          'Social circumstances report',
          'Medical report from RC',
          'Nursing report',
        ],
      },
      {
        id: 6,
        title: 'Tribunal Hearing',
        description: 'Tribunal panel hears the case.',
        details: [
          'Three-person panel',
          'Judge, medical member, lay member',
          'Patient can attend with representative',
        ],
      },
      {
        id: 7,
        title: 'Tribunal Decision',
        description: 'Tribunal decides whether to discharge.',
        details: [
          'Must discharge if criteria not met',
          'Can make recommendations as to CTO/conditions, leave, transfer, s.117 after-care (NEW)',
          'Can defer discharge',
        ],
      },
    ],
  },
  'autism-ld': {
    id: 'autism-ld',
    title: 'Autism & Learning Disability',
    description: 'When detention is and isn\'t permitted when the amendments come into force',
    steps: [
      {
        id: 1,
        title: 'Identify Condition',
        description: 'Determine if patient has autism and/or learning disability.',
        details: [
          'Learning disability as defined in MHA',
          'Autism spectrum conditions',
          'May have both conditions',
        ],
      },
      {
        id: 2,
        title: 'Section 2 Assessment',
        description: 'Section 2 can still be used for assessment.',
        details: [
          'Autism/LD can still be basis for Section 2',
          'For assessment of any mental disorder',
          '28-day maximum',
        ],
      },
      {
        id: 3,
        title: 'Section 3 Exclusion (NEW)',
        description: 'Autism/LD alone cannot justify Section 3.',
        details: [
          'Cannot detain under Section 3 for autism alone',
          'Cannot detain under Section 3 for learning disability alone',
          'Must have co-occurring psychiatric disorder',
          'Phased implementation over several years',
        ],
      },
      {
        id: 4,
        title: 'Co-occurring Disorder',
        description: 'Section 3 possible if there is a co-occurring psychiatric disorder.',
        details: [
          'Must have separate psychiatric condition',
          'Detention must be for that condition',
          'Not just behavioural manifestation of autism/LD',
        ],
      },
      {
        id: 5,
        title: 'Care & Treatment Reviews',
        description: 'Enhanced oversight for people with autism/LD.',
        details: [
          'Regular CTRs required',
          'Focus on discharge planning',
          'Community alternatives explored',
          'ICB oversight responsibilities',
        ],
      },
    ],
  },
  'part3': {
    id: 'part3',
    title: 'Part 3 Patients',
    description: 'Patients involved in criminal proceedings when the amendments come into force',
    steps: [
      {
        id: 1,
        title: 'Court Order Made',
        description: 'Court makes order under Part 3.',
        details: [
          'Section 37: Hospital Order',
          'Section 41: Restriction Order (with S37)',
          'Section 45A: Hospital Direction',
          'Section 47/48: Transfer from prison',
        ],
      },
      {
        id: 2,
        title: 'Restricted vs Unrestricted',
        description: 'Determine if patient is restricted.',
        details: [
          'Section 41 patients are restricted',
          'Section 37 alone is unrestricted',
          'Restricted patients need Ministry of Justice consent for leave/transfer',
        ],
      },
      {
        id: 3,
        title: 'Treatment Provisions',
        description: 'Part 4 treatment rules apply.',
        details: [
          'Same consent to treatment rules',
          'SOAD requirements apply',
          'Some differences for restricted patients',
        ],
      },
      {
        id: 4,
        title: 'Tribunal Rights',
        description: 'Part 3 patients can apply to Tribunal.',
        details: [
          'Unrestricted: can apply in second 6 months then annually',
          'Restricted: can apply in second 6 months then annually',
          'For restricted patients tribunal order supervised discharge with conditions amounting to a deprivation of liberty (NEW)',
        ],
      },
      {
        id: 5,
        title: 'Leave of Absence',
        description: 'Different rules for restricted patients.',
        details: [
          'Unrestricted: RC can grant leave',
          'Restricted: need Secretary of State consent',
          'Conditions can be attached',
        ],
      },
      {
        id: 6,
        title: 'Discharge Process',
        description: 'Discharge differs for restricted patients.',
        details: [
          'Unrestricted: RC or Tribunal can discharge',
          'Restricted: only Secretary of State or Tribunal',
          'Restricted: conditional discharge possible, involving supervised discharge with conditions amounting to a deprivation of liberty (NEW)',
          'Restricted: can be recalled if criteria met',
        ],
      },
    ],
  },
};

export default function FlowchartDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);

  const flowchart = FLOWCHART_DATA[id ?? ''];

  if (!flowchart) {
    return (
      <View className="flex-1 bg-black items-center justify-center">
        <Text className="text-white">Flowchart not found</Text>
      </View>
    );
  }

  const step = flowchart.steps[currentStep];
  const isFirst = currentStep === 0;
  const isLast = currentStep === flowchart.steps.length - 1;

  const goNext = () => {
    if (!isLast) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setCurrentStep(currentStep + 1);
    }
  };

  const goPrev = () => {
    if (!isFirst) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <View className="flex-1 bg-black">
      <Stack.Screen
        options={{
          title: flowchart.title,
          headerStyle: { backgroundColor: '#000' },
          headerTintColor: '#fff',
        }}
      />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          {flowchart.steps.map((_, index) => (
            <View key={index} className="flex-row items-center">
              <Pressable
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setCurrentStep(index);
                }}
              >
                <View
                  style={[
                    styles.progressDot,
                    index === currentStep && styles.progressDotActive,
                    index < currentStep && styles.progressDotComplete,
                  ]}
                >
                  {index < currentStep ? (
                    <CheckCircle2 size={14} color="#000" />
                  ) : index === currentStep ? (
                    <Circle size={14} color="#000" />
                  ) : null}
                </View>
              </Pressable>
              {index < flowchart.steps.length - 1 && (
                <View
                  style={[
                    styles.progressLine,
                    index < currentStep && styles.progressLineComplete,
                  ]}
                />
              )}
            </View>
          ))}
        </View>

        {/* Step Counter */}
        <Text style={styles.stepCounter}>
          Step {currentStep + 1} of {flowchart.steps.length}
        </Text>

        {/* Current Step Card */}
        <Animated.View entering={FadeInDown.duration(300)} key={currentStep}>
          <GlassCard highlighted>
            <View style={{ padding: 20 }}>
              <Text className="text-white font-bold text-xl mb-3">{step.title}</Text>
              <Text style={{ color: COLORS.silver, fontSize: 15, lineHeight: 22, marginBottom: 16 }}>
                {step.description}
              </Text>

              {step.details && step.details.length > 0 && (
                <View style={styles.detailsContainer}>
                  <Text style={styles.detailsHeader}>KEY POINTS</Text>
                  {step.details.map((detail, idx) => (
                    <Animated.View
                      key={idx}
                      entering={FadeIn.delay(100 * idx).duration(200)}
                      className="flex-row mb-3"
                    >
                      <View style={styles.bulletPoint} />
                      <Text style={styles.detailText}>{detail}</Text>
                    </Animated.View>
                  ))}
                </View>
              )}
            </View>
          </GlassCard>
        </Animated.View>

        {/* Next Step Preview */}
        {!isLast && (
          <View style={styles.nextPreview}>
            <ArrowRight size={16} color={COLORS.silverDark} />
            <Text style={styles.nextPreviewText}>
              Next: {flowchart.steps[currentStep + 1].title}
            </Text>
          </View>
        )}
      </ScrollView>

      {/* Navigation Footer */}
      <View style={styles.footer}>
        <Pressable
          onPress={goPrev}
          style={[styles.navButton, isFirst && styles.navButtonDisabled]}
          disabled={isFirst}
        >
          <ChevronLeft size={20} color={isFirst ? COLORS.silverDark : COLORS.gold} />
          <Text style={[styles.navButtonText, isFirst && styles.navButtonTextDisabled]}>
            Previous
          </Text>
        </Pressable>

        <Pressable
          onPress={goNext}
          style={[styles.navButton, styles.navButtonPrimary, isLast && styles.navButtonDisabled]}
          disabled={isLast}
        >
          <Text style={[styles.navButtonText, styles.navButtonTextPrimary, isLast && styles.navButtonTextDisabled]}>
            {isLast ? 'Complete' : 'Next'}
          </Text>
          {!isLast && <ChevronRight size={20} color={isLast ? COLORS.silverDark : '#000'} />}
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  progressContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
    flexWrap: 'wrap',
  },
  progressDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressDotActive: {
    backgroundColor: COLORS.gold,
  },
  progressDotComplete: {
    backgroundColor: COLORS.gold,
  },
  progressLine: {
    width: 16,
    height: 2,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  progressLineComplete: {
    backgroundColor: COLORS.gold,
  },
  stepCounter: {
    color: COLORS.silver,
    fontSize: 13,
    textAlign: 'center',
    marginBottom: 20,
  },
  detailsContainer: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    paddingTop: 16,
  },
  detailsHeader: {
    color: COLORS.silverDark,
    fontSize: 11,
    fontWeight: '600',
    marginBottom: 12,
    letterSpacing: 0.5,
  },
  bulletPoint: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.gold,
    marginTop: 6,
    marginRight: 12,
  },
  detailText: {
    color: COLORS.silver,
    fontSize: 14,
    lineHeight: 20,
    flex: 1,
  },
  nextPreview: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
  },
  nextPreviewText: {
    color: COLORS.silverDark,
    fontSize: 13,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    padding: 16,
    paddingBottom: 32,
    backgroundColor: 'rgba(0, 0, 0, 0.95)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
    gap: 12,
  },
  navButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 14,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    gap: 6,
  },
  navButtonPrimary: {
    backgroundColor: COLORS.gold,
    borderColor: COLORS.gold,
  },
  navButtonDisabled: {
    opacity: 0.5,
  },
  navButtonText: {
    color: COLORS.gold,
    fontSize: 15,
    fontWeight: '600',
  },
  navButtonTextPrimary: {
    color: '#000',
  },
  navButtonTextDisabled: {
    color: COLORS.silverDark,
  },
});

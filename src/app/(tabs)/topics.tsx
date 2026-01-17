import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import {
  Users,
  Brain,
  FileCheck,
  Scale,
  Clock,
  Building2,
  Heart,
  Gavel,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { GlassCard } from '@/components/GlassCard';
import { Disclaimer } from '@/components/Disclaimer';
import { COLORS } from '@/lib/colors';

interface LegalSection {
  title: string;
  content: string;
  section2025?: string;
}

interface Topic {
  id: string;
  title: string;
  subtitle: string;
  icon: LucideIcon;
  description: string;
  keyPoints: string[];
  legalSections?: LegalSection[];
  currentLaw?: string;
  newLaw?: string;
}

const TOPICS: Topic[] = [
  {
    id: 'nominated-person',
    title: 'Nominated Person',
    subtitle: 'Replaces Nearest Relative',
    icon: Users,
    description: 'The nominated person replaces the nearest relative system under ss.26-30 MHA 1983, giving patients autonomy over who represents their interests.',
    currentLaw: 'Under the MHA 1983, the nearest relative is determined by a statutory hierarchy (s.26). The patient has no choice. The nearest relative can object to S3/guardianship (s.11(4)), apply for discharge (s.23), and apply to the county court to displace the nearest relative (s.29).',
    newLaw: 'The MHA 2025 (s.24 and Schedule 2) abolishes ss.26-30 and replaces the nearest relative with a nominated person. The detailed rules are in Schedule A1 to the 1983 Act (inserted by Schedule 2).',
    keyPoints: [
      'Patient can appoint any individual aged 16+ (Schedule A1, Part 1)',
      'Appointment must be in writing, witnessed by a health/care professional or IMHA (para 3)',
      'Nominated person must sign agreeing to act (para 3(1)(c))',
      'If patient lacks capacity, AMHP may appoint (Schedule A1, Part 2)',
      'AMHP must appoint LPA donee/deputy if willing (para 9)',
      'County court can terminate appointments (new s.30B)',
      'Same functions as former nearest relative (discharge, objection rights)',
    ],
    legalSections: [
      {
        title: 'Patient Appointment (Schedule A1, Part 1)',
        content: 'A patient may appoint an individual aged 16+ as nominated person. The appointment must be in writing, signed by the patient in the presence of a health/care professional or IMHA who acts as witness. The nominated person must sign agreeing to act, and the witness must confirm no concerns about capacity, fraud or undue pressure.',
        section2025: 'Sch.2 (inserting Sch.A1, paras 1-6)',
      },
      {
        title: 'AMHP Appointment (Schedule A1, Part 2)',
        content: 'Where a patient lacks capacity/competence to appoint and has no nominated person, an AMHP may appoint one. For patients 18+, the AMHP must appoint an LPA donee or Court of Protection deputy if one exists and is willing. Otherwise, the AMHP must consider the patient\'s past and present wishes.',
        section2025: 'Sch.2 (inserting Sch.A1, paras 7-17)',
      },
      {
        title: 'County Court Powers (s.30B)',
        content: 'The county court may terminate a nominated person\'s appointment on application by the patient, AMHP, or carer. Grounds include: unreasonable objection to S3/guardianship/CTO; improper exercise of discharge power; the patient\'s conduct inconsistent with the appointment continuing; lack of capacity; or unsuitability.',
        section2025: 's.24 (inserting new s.30B)',
      },
      {
        title: 'Functions of Nominated Person',
        content: 'The nominated person has the same functions as the former nearest relative: making applications for admission (s.4, s.11), applying for discharge (s.23), being consulted about applications (s.11(3)), and receiving information. Schedule 2, Part 2 amends the 1983 Act to substitute "nominated person" for "nearest relative" throughout.',
        section2025: 'Sch.2, Part 2',
      },
    ],
  },
  {
    id: 'autism-ld',
    title: 'Autism & Learning Disability',
    subtitle: 'New Protections',
    icon: Brain,
    description: 'The MHA 2025 reforms the application of the Act to autism and learning disability, preventing long-term detention solely on these grounds and introducing statutory Care and Treatment Reviews.',
    currentLaw: 'Under the MHA 1983 s.1(2A)-(2B), learning disability can only ground S3/guardianship if associated with "abnormally aggressive or seriously irresponsible conduct". However, autism has no such limitation and falls under mental disorder generally. S2 (assessment) applies to all mental disorders.',
    newLaw: 'Section 3 of the MHA 2025 amends s.1 of the 1983 Act. Schedule 1 prevents S3 and CTOs being based on autism or learning disability alone. Guardianship has different criteria. Section 4 inserts new Part 8A (ss.125A-125G) creating statutory Care and Treatment Reviews.',
    keyPoints: [
      'S3 and CTOs require "psychiatric disorder" - cannot be based solely on autism or LD',
      'Guardianship: can be based on (i) psychiatric disorder, (ii) autism, OR (iii) LD with serious behavioural consequences',
      '"Psychiatric disorder" = mental disorder other than autism or LD (new definition)',
      '"Learning disability" = arrested/incomplete development with significant impairment of intelligence',
      '"Autism" = lifelong developmental disorder affecting perception/communication/interaction',
      'S2 (assessment) unchanged - applies to all mental disorders',
      'Statutory CTRs: within 14 days of detention (children), 28 days (adults), then annually',
      'ICB risk registers for those at risk of detention (new s.125D)',
    ],
    legalSections: [
      {
        title: 'New Definitions (s.3)',
        content: 'Section 3 inserts definitions into s.1(2) of the 1983 Act: "autism" means a lifelong developmental disorder affecting perception, communication and interaction; "learning disability" means arrested or incomplete development of the mind with significant impairment of intelligence; "psychiatric disorder" means mental disorder other than autism or learning disability.',
        section2025: 's.3(2)(a)',
      },
      {
        title: 'S3 and CTOs: Psychiatric Disorder Required',
        content: 'Schedule 1 amends ss.3 and 17A so that S3 detention and CTOs require the patient to be suffering from "psychiatric disorder" (not just mental disorder). This means S3 and CTOs cannot be based solely on autism or learning disability - there must be a co-occurring psychiatric disorder.',
        section2025: 'Sch.1, paras 2 & 4',
      },
      {
        title: 'Guardianship: Different Criteria',
        content: 'For guardianship (s.7), the criteria are broader. Schedule 1, para 3 amends s.7(2)(a) so that the patient must be suffering from: (i) psychiatric disorder, (ii) autism, OR (iii) learning disability which has serious behavioural consequences. Unlike S3/CTOs, guardianship remains available for autism or LD with serious behavioural consequences.',
        section2025: 'Sch.1, para 3',
      },
      {
        title: 'Care and Treatment Reviews (CTRs)',
        content: 'New s.125A requires CTRs for children/young people with autism or LD detained in hospital: first CTR within 14 days of detention, then annually. New s.125B applies to adults: first CTR within 28 days of detention, then annually. CTRs identify needs and make recommendations about discharge and preventing readmission.',
        section2025: 's.4 (inserting new ss.125A-125C)',
      },
      {
        title: 'Risk Registers',
        content: 'New s.125D requires ICBs to maintain registers of people with autism or LD who have risk factors for detention under Part 2. This supports community care planning to prevent unnecessary admissions. ICBs must have regard to the register when commissioning services (s.125E).',
        section2025: 's.4 (inserting new ss.125D-125E)',
      },
      {
        title: 'S2 Assessment Unchanged',
        content: 'Section 2 (admission for assessment up to 28 days) continues to apply to all mental disorders including autism and learning disability. The reforms target long-term detention under S3, not short-term assessment.',
        section2025: 'N/A - S2 unchanged',
      },
    ],
  },
  {
    id: 'detention-grounds',
    title: 'Detention Grounds',
    subtitle: 'New "Serious Harm" Test',
    icon: AlertTriangle,
    description: 'The grounds for detention have been strengthened with a new "serious harm" threshold.',
    keyPoints: [
      'S2: Must show serious harm may be caused unless detained',
      'S3: Must show treatment cannot be provided without detention',
      'Must consider nature, degree, and likelihood of harm',
      'Higher threshold than previous criteria',
      'Applies to CTOs too',
    ],
  },
  {
    id: 'detention-periods',
    title: 'Detention Periods',
    subtitle: 'Shorter Initial Periods',
    icon: Clock,
    description: 'Initial detention and renewal periods under Section 3 have been reduced.',
    keyPoints: [
      'Initial S3: 3 months (was 6)',
      'First renewal: 3 months (was 6)',
      'Second renewal: 6 months',
      'Subsequent: 12 months',
      'More frequent reviews required',
    ],
  },
  {
    id: 'statutory-principles',
    title: 'Statutory Principles',
    subtitle: 'Four Core Principles',
    icon: Scale,
    description: 'The Code of Practice must now include four mandatory statutory principles.',
    keyPoints: [
      'Choice and autonomy',
      'Least restriction',
      'Therapeutic benefit',
      'Person as an individual',
      'Must have regard in all decisions',
    ],
  },
  {
    id: 'ctos',
    title: 'Community Treatment Orders',
    subtitle: 'New Requirements',
    icon: Building2,
    description: 'CTOs now require consultation with a community clinician and stricter conditions.',
    keyPoints: [
      'New community clinician role',
      'Must be consulted on CTO decisions',
      'Conditions must be "necessary" (not just appropriate)',
      'Serious harm test applies',
      'Psychiatric disorder only (not autism/LD alone)',
    ],
  },
  {
    id: 'tribunals',
    title: 'Tribunals',
    subtitle: 'Enhanced Access',
    icon: Gavel,
    description: 'Tribunal application periods have been extended and automatic referrals increased.',
    keyPoints: [
      'S2 application: 21 days (was 14)',
      'S3 application: 3 months (was 6)',
      'More frequent automatic referrals',
      'Annual referral if no tribunal in 12 months',
      'Tribunal can recommend condition review',
    ],
  },
  {
    id: 'care-plans',
    title: 'Care & Treatment Plans',
    subtitle: 'Statutory Requirement',
    icon: FileCheck,
    description: 'Care and treatment plans are now a statutory requirement, not just Code of Practice guidance.',
    keyPoints: [
      'Must include patient\'s views',
      'Clinical justification required',
      'Therapeutic aims documented',
      'Carer involvement considered',
      'Must be given to patient',
    ],
  },
  {
    id: 'imha',
    title: 'IMHA & Patient Rights',
    subtitle: 'Extended Advocacy',
    icon: Heart,
    description: 'Independent Mental Health Advocates now available to informal patients, with proactive outreach.',
    keyPoints: [
      'Extended to informal patients',
      'Proactive contact required',
      'Help with complaints and involvement',
      'Capacity assessment by advocate',
      'Best interests consideration if lacks capacity',
    ],
  },
];

interface TopicCardProps {
  topic: Topic;
  onPress: () => void;
}

function TopicCard({ topic, onPress }: TopicCardProps) {
  const Icon = topic.icon;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <GlassCard
      onPress={handlePress}
      accessibilityLabel={`${topic.title} - ${topic.subtitle}`}
      accessibilityHint="Tap to view topic details"
    >
      <View style={{ padding: 16 }}>
        <View className="flex-row items-start">
          <View style={styles.iconContainer}>
            <Icon size={22} color={COLORS.gold} />
          </View>
          <View className="flex-1">
            <Text className="text-white font-semibold text-base mb-1">{topic.title}</Text>
            <Text style={{ color: COLORS.gold, fontSize: 12, marginBottom: 8 }}>{topic.subtitle}</Text>
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }} numberOfLines={2}>
              {topic.description}
            </Text>
          </View>
          <ChevronRight size={18} color={COLORS.silver} style={{ marginLeft: 8 }} />
        </View>
      </View>
    </GlassCard>
  );
}

export default function TopicsScreen() {
  const router = useRouter();

  const handleTopicPress = (topic: Topic) => {
    router.push({
      pathname: '/topic-detail',
      params: { id: topic.id },
    });
  };

  return (
    <View className="flex-1 bg-black">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Intro */}
        <Text style={{ color: COLORS.silver, fontSize: 14, lineHeight: 20, marginBottom: 24 }}>
          Explore key topics affected by the Mental Health Act 2025. Each topic shows what's changing and the practical impact.
        </Text>

        {/* Topic Cards */}
        <View style={{ gap: 12 }}>
          {TOPICS.map(topic => (
            <TopicCard key={topic.id} topic={topic} onPress={() => handleTopicPress(topic)} />
          ))}
        </View>

        {/* Disclaimer */}
        <View style={{ marginTop: 24 }}>
          <Disclaimer />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    backgroundColor: 'rgba(168, 150, 115, 0.15)',
    borderRadius: 10,
    padding: 10,
    marginRight: 12,
  },
});

export { TOPICS };

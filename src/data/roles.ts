import type { LucideIcon } from 'lucide-react-native';
import {
  UserCheck,
  Stethoscope,
  Heart,
  Building2,
  Scale,
  Users,
  Briefcase,
  Home,
} from 'lucide-react-native';

export interface Role {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
  relevantChangeIds: string[];
  relevantTopicIds: string[];
}

export const ROLES: Role[] = [
  {
    id: 'amhp',
    title: 'Approved Mental Health Professional',
    shortTitle: 'AMHP',
    description: 'Social workers, nurses, OTs, or psychologists approved to assess and make applications for compulsory admission.',
    icon: UserCheck,
    relevantChangeIds: [
      'detention-grounds-s2',
      'detention-grounds-s3',
      'detention-periods',
      'autism-ld-s3',
      'nominated-person',
      'nominated-person-objection',
      'principles',
    ],
    relevantTopicIds: [
      'detention-grounds',
      'detention-periods',
      'nominated-person',
      'autism-ld',
      'statutory-principles',
    ],
  },
  {
    id: 'rc',
    title: 'Responsible Clinician',
    shortTitle: 'RC',
    description: 'The approved clinician with overall responsibility for a patient\'s care and treatment.',
    icon: Stethoscope,
    relevantChangeIds: [
      'detention-grounds-s3',
      'detention-periods',
      'autism-ld-s3',
      'autism-ld-reviews',
      'cto-grounds',
      'cto-community-clinician',
      'cto-conditions',
      'nominated-person-discharge',
      'care-treatment-plans',
      'principles',
    ],
    relevantTopicIds: [
      'detention-grounds',
      'detention-periods',
      'ctos',
      'autism-ld',
      'care-plans',
      'statutory-principles',
    ],
  },
  {
    id: 'nurse',
    title: 'Mental Health Nurse',
    shortTitle: 'MH Nurse',
    description: 'Registered nurses working in mental health settings with holding powers and treatment responsibilities.',
    icon: Heart,
    relevantChangeIds: [
      'detention-grounds-s2',
      'detention-grounds-s3',
      'detention-periods',
      'care-treatment-plans',
      'imha-informal',
      'imha-proactive',
      'principles',
    ],
    relevantTopicIds: [
      'detention-grounds',
      'detention-periods',
      'care-plans',
      'imha',
      'statutory-principles',
    ],
  },
  {
    id: 'hospital-manager',
    title: 'Hospital Manager',
    shortTitle: 'Manager',
    description: 'Responsible for detention reviews, information duties, and ensuring compliance with the Act.',
    icon: Building2,
    relevantChangeIds: [
      'detention-periods',
      'tribunal-auto-referral',
      'nominated-person',
      'imha-informal',
      'care-treatment-plans',
      'hra-private-providers',
      'principles',
    ],
    relevantTopicIds: [
      'detention-periods',
      'tribunals',
      'nominated-person',
      'imha',
      'care-plans',
    ],
  },
  {
    id: 'tribunal',
    title: 'Tribunal Member',
    shortTitle: 'Tribunal',
    description: 'Judges, medical members, and specialist lay members who review detention and can order discharge.',
    icon: Scale,
    relevantChangeIds: [
      'detention-grounds-s2',
      'detention-grounds-s3',
      'detention-periods',
      'autism-ld-s3',
      'cto-grounds',
      'tribunal-s2-period',
      'tribunal-s3-period',
      'tribunal-auto-referral',
      'principles',
    ],
    relevantTopicIds: [
      'detention-grounds',
      'detention-periods',
      'tribunals',
      'autism-ld',
      'ctos',
    ],
  },
  {
    id: 'imha',
    title: 'Independent Mental Health Advocate',
    shortTitle: 'IMHA',
    description: 'Advocates who help patients understand their rights and navigate the mental health system.',
    icon: Users,
    relevantChangeIds: [
      'imha-informal',
      'imha-proactive',
      'nominated-person',
      'tribunal-s2-period',
      'tribunal-s3-period',
      'care-treatment-plans',
      'principles',
    ],
    relevantTopicIds: [
      'imha',
      'nominated-person',
      'tribunals',
      'care-plans',
      'statutory-principles',
    ],
  },
  {
    id: 'social-worker',
    title: 'Social Worker',
    shortTitle: 'SW',
    description: 'Social workers involved in mental health care, after-care planning, and safeguarding.',
    icon: Briefcase,
    relevantChangeIds: [
      'detention-grounds-s2',
      'detention-grounds-s3',
      'autism-ld-s3',
      'autism-ld-reviews',
      'autism-ld-registers',
      'nominated-person',
      'care-treatment-plans',
      'principles',
    ],
    relevantTopicIds: [
      'detention-grounds',
      'autism-ld',
      'nominated-person',
      'care-plans',
      'statutory-principles',
    ],
  },
  {
    id: 'family',
    title: 'Family Member or Carer',
    shortTitle: 'Family/Carer',
    description: 'Family members, carers, and loved ones supporting someone with mental health needs.',
    icon: Home,
    relevantChangeIds: [
      'nominated-person',
      'nominated-person-objection',
      'nominated-person-discharge',
      'tribunal-s2-period',
      'tribunal-s3-period',
      'imha-informal',
      'care-treatment-plans',
      'principles',
    ],
    relevantTopicIds: [
      'nominated-person',
      'tribunals',
      'imha',
      'care-plans',
      'statutory-principles',
    ],
  },
];

export function getRoleById(id: string): Role | undefined {
  return ROLES.find(role => role.id === id);
}

export function getChangeIdsForRole(roleId: string): string[] {
  const role = getRoleById(roleId);
  return role?.relevantChangeIds ?? [];
}

export function getTopicIdsForRole(roleId: string): string[] {
  const role = getRoleById(roleId);
  return role?.relevantTopicIds ?? [];
}

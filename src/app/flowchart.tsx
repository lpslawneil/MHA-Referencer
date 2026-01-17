import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import {
  UserPlus,
  ClipboardCheck,
  Building2,
  Pill,
  Scale,
  Brain,
  ShieldAlert,
  ChevronRight,
} from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { GlassCard } from '@/components/GlassCard';
import { COLORS } from '@/lib/colors';

interface FlowchartItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  steps: number;
  imageUrl: string;
}

const FLOWCHARTS: FlowchartItem[] = [
  {
    id: 'admission-s2',
    title: 'Section 2 Admission',
    description: 'Assessment admission process when the amendments come into force',
    icon: ClipboardCheck,
    steps: 6,
    imageUrl: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=400&q=80',
  },
  {
    id: 'admission-s3',
    title: 'Section 3 Admission',
    description: 'Treatment admission process when the amendments come into force',
    icon: Building2,
    steps: 7,
    imageUrl: 'https://images.unsplash.com/photo-1538108149393-fbbd81895907?w=400&q=80',
  },
  {
    id: 'nominated-person',
    title: 'Nominated Person Appointment',
    description: 'How the nominated person is chosen or assigned when the amendments come into force',
    icon: UserPlus,
    steps: 7,
    imageUrl: 'https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?w=400&q=80',
  },
  {
    id: 'cto',
    title: 'Community Treatment Orders',
    description: 'Making, varying, and revoking CTOs when the amendments come into force',
    icon: Building2,
    steps: 9,
    imageUrl: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&q=80',
  },
  {
    id: 'treatment-consent',
    title: 'Treatment & Consent',
    description: 'Part 4 treatment rules and SOAD requirements when the amendments come into force',
    icon: Pill,
    steps: 7,
    imageUrl: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&q=80',
  },
  {
    id: 'tribunal',
    title: 'Tribunal Applications',
    description: 'Application periods and automatic referrals for Part 2 patients',
    icon: Scale,
    steps: 7,
    imageUrl: 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?w=400&q=80',
  },
  {
    id: 'autism-ld',
    title: 'Autism & Learning Disability',
    description: 'When detention is and isn\'t permitted when the amendments come into force',
    icon: Brain,
    steps: 5,
    imageUrl: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&q=80',
  },
  {
    id: 'part3',
    title: 'Part 3 Patients',
    description: 'Patients involved in criminal proceedings when the amendments come into force',
    icon: ShieldAlert,
    steps: 6,
    imageUrl: 'https://images.unsplash.com/photo-1589578527966-fdac0f44566c?w=400&q=80',
  },
];

interface FlowchartCardProps {
  item: FlowchartItem;
  onPress: () => void;
}

function FlowchartCard({ item, onPress }: FlowchartCardProps) {
  const Icon = item.icon;

  return (
    <GlassCard
      onPress={onPress}
      accessibilityLabel={`${item.title} flowchart`}
      accessibilityHint="Tap to view flowchart"
    >
      <View style={styles.cardContainer}>
        <Image source={{ uri: item.imageUrl }} style={styles.cardImage} resizeMode="cover" />
        <View style={styles.cardImageOverlay} />
        <View style={styles.cardContent}>
          <View style={styles.iconBadge}>
            <Icon size={18} color={COLORS.gold} />
          </View>
          <View className="flex-1">
            <Text className="text-white font-semibold text-base mb-1">{item.title}</Text>
            <Text style={{ color: COLORS.silver, fontSize: 12 }} numberOfLines={2}>
              {item.description}
            </Text>
            <View className="flex-row items-center mt-2">
              <View style={styles.stepsBadge}>
                <Text style={{ color: COLORS.gold, fontSize: 10, fontWeight: '600' }}>
                  {item.steps} steps
                </Text>
              </View>
            </View>
          </View>
          <ChevronRight size={20} color={COLORS.silver} />
        </View>
      </View>
    </GlassCard>
  );
}

export default function FlowchartScreen() {
  const router = useRouter();

  const handleFlowchartPress = (item: FlowchartItem) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({ pathname: '/flowchart-detail', params: { id: item.id } });
  };

  return (
    <View className="flex-1 bg-black">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.headerImage}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80' }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          <View style={styles.headerContent}>
            <Text className="text-white font-bold text-xl mb-1">Interactive Flowcharts</Text>
            <Text style={{ color: COLORS.silver, fontSize: 13 }}>
              Visual guides for key MHA processes
            </Text>
          </View>
        </View>

        {/* Info */}
        <Text style={{ color: COLORS.silver, fontSize: 14, lineHeight: 20, marginBottom: 20 }}>
          Step-by-step visual guides showing how key processes work under the amended Act.
          Each flowchart compares the old and new procedures.
        </Text>

        {/* Flowchart Grid */}
        <View style={{ gap: 12 }}>
          {FLOWCHARTS.map((item) => (
            <FlowchartCard
              key={item.id}
              item={item}
              onPress={() => handleFlowchartPress(item)}
            />
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: 140,
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  headerContent: {
    position: 'absolute',
    bottom: 16,
    left: 16,
    right: 16,
  },
  cardContainer: {
    overflow: 'hidden',
  },
  cardImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.15,
  },
  cardImageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
  },
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconBadge: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
    borderRadius: 10,
    padding: 10,
    marginRight: 14,
  },
  stepsBadge: {
    backgroundColor: 'rgba(168, 150, 115, 0.15)',
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
});

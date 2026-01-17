import React, { useState, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Image } from 'react-native';
import { Calendar, Clock, CheckCircle2, AlertCircle, ChevronDown } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, { useAnimatedStyle, withTiming, useSharedValue } from 'react-native-reanimated';
import { GlassCard, GlassAccordion } from '@/components/GlassCard';
import { COLORS } from '@/lib/colors';

type TimelineStatus = 'in_force' | 'coming_soon' | 'not_yet_in_force';

interface TimelineEvent {
  id: string;
  title: string;
  description: string;
  date: string;
  dateLabel: string;
  status: TimelineStatus;
  sections: string[];
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'royal-assent',
    title: 'Royal Assent',
    description: 'The Mental Health Act 2025 received Royal Assent, becoming law.',
    date: '2025-12-18',
    dateLabel: '18 December 2025',
    status: 'in_force',
    sections: ['General provisions'],
  },
  {
    id: 'conditional-discharge',
    title: 'Conditional Discharge Provision',
    description: 'A specific new form of conditional discharge comes into force. This addresses a legal gap identified by the Supreme Court but will likely apply only to a small number of restricted patients.',
    date: '2026-02-01',
    dateLabel: 'February 2026',
    status: 'coming_soon',
    sections: ['Conditional discharge provisions'],
  },
  {
    id: 'code-consultation',
    title: 'Code of Practice Consultation',
    description: 'The government is expected to launch a formal consultation on the new Code of Practice. This Code is essential as it provides the practical instructions for professionals on how to interpret the new laws.',
    date: '2026-10-01',
    dateLabel: 'Late 2026/2027 (estimated)',
    status: 'not_yet_in_force',
    sections: ['Code of Practice consultation', 'Secondary legislation drafting', 'Workforce training materials'],
  },
  {
    id: 'code-publication',
    title: 'Code of Practice Publication',
    description: 'Publication of the finalized Code of Practice (roughly 12 months after the consultation begins).',
    date: '2028-01-01',
    dateLabel: '2027-2028 (estimated)',
    status: 'not_yet_in_force',
    sections: ['Finalized Code of Practice'],
  },
  {
    id: 'prisoner-transfer',
    title: '28-Day Prisoner Transfer Limit',
    description: 'The new 28-day statutory time limit for transferring prisoners with severe mental health needs to hospital is expected to come into effect (approx. 18-24 months post-Royal Assent).',
    date: '2027-06-01',
    dateLabel: 'Mid-to-Late 2027',
    status: 'not_yet_in_force',
    sections: ['28-day transfer time limit', 'Prison to hospital transfers'],
  },
  {
    id: 'major-reforms',
    title: 'First Phase of Major Reforms',
    description: 'The first phase of major reforms is projected to begin. This will likely include the new, stricter detention criteria (e.g., detention only being allowed if there is a "serious risk of harm" and a clear therapeutic benefit).',
    date: '2028-01-01',
    dateLabel: '2028',
    status: 'not_yet_in_force',
    sections: ['New detention criteria', 'Serious risk of harm test', 'Therapeutic benefit requirement'],
  },
  {
    id: 'gradual-rollout',
    title: 'Gradual Rollout of Complex Changes',
    description: 'Complex changes, particularly those requiring significant new community services or workforce expansion (such as the removal of learning disabilities and autism as grounds for long-term detention under Section 3), will be phased in as resources allow.',
    date: '2030-01-01',
    dateLabel: '2028-2035',
    status: 'not_yet_in_force',
    sections: ['Learning disability/autism exclusion from s.3', 'Community service expansion', 'Workforce development'],
  },
  {
    id: 'full-implementation',
    title: 'Full Implementation',
    description: 'The government estimates it may take up to 10 years for every provision of the Act to be fully operational.',
    date: '2035-01-01',
    dateLabel: 'Up to 2035',
    status: 'not_yet_in_force',
    sections: ['All provisions fully operational'],
  },
];

type FilterOption = 'all' | 'in_force' | 'coming_soon' | 'not_yet_in_force';

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'all', label: 'All' },
  { value: 'in_force', label: 'In Force' },
  { value: 'coming_soon', label: 'Coming Soon' },
  { value: 'not_yet_in_force', label: 'Not Yet' },
];

interface TimelineCardProps {
  event: TimelineEvent;
  isFirst: boolean;
  isLast: boolean;
}

function TimelineCard({ event, isFirst, isLast }: TimelineCardProps) {
  const [expanded, setExpanded] = useState(false);
  const rotation = useSharedValue(0);

  const toggleExpand = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    rotation.value = withTiming(expanded ? 0 : 180, { duration: 200 });
    setExpanded(!expanded);
  };

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  const statusConfig = {
    in_force: { color: COLORS.gold, icon: CheckCircle2, label: 'In Force' },
    coming_soon: { color: COLORS.silver, icon: Clock, label: 'Coming Soon' },
    not_yet_in_force: { color: COLORS.silverDark, icon: AlertCircle, label: 'Not Yet In Force' },
  };

  const config = statusConfig[event.status];
  const StatusIcon = config.icon;

  return (
    <View className="flex-row">
      {/* Timeline Line */}
      <View style={styles.timelineTrack}>
        {!isFirst && <View style={[styles.lineSegment, styles.lineTop]} />}
        <View style={[styles.timelineDot, { backgroundColor: config.color }]}>
          <StatusIcon size={12} color="#000" />
        </View>
        {!isLast && <View style={[styles.lineSegment, styles.lineBottom]} />}
      </View>

      {/* Card */}
      <View className="flex-1 pb-4">
        <GlassAccordion
          onPress={toggleExpand}
          expanded={expanded}
          level="child"
          accessibilityLabel={`${event.title} - ${config.label}`}
        >
          <View style={{ padding: 16 }}>
            <View className="flex-row items-start justify-between mb-2">
              <View className="flex-1">
                <Text className="text-white font-semibold text-base">{event.title}</Text>
                <View className="flex-row items-center mt-1">
                  <Calendar size={12} color={config.color} />
                  <Text style={{ color: config.color, fontSize: 12, marginLeft: 6, fontWeight: '600' }}>
                    {event.dateLabel}
                  </Text>
                </View>
              </View>
              <Animated.View style={chevronStyle}>
                <ChevronDown size={18} color={COLORS.silver} />
              </Animated.View>
            </View>

            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }}>
              {event.description}
            </Text>

            {expanded && (
              <View style={styles.sectionsContainer}>
                <Text style={{ color: COLORS.silverDark, fontSize: 11, fontWeight: '600', marginBottom: 8 }}>
                  AFFECTED PROVISIONS
                </Text>
                {event.sections.map((section, idx) => (
                  <View key={idx} className="flex-row items-center mb-2">
                    <View style={[styles.sectionDot, { backgroundColor: config.color }]} />
                    <Text style={{ color: COLORS.silver, fontSize: 12 }}>{section}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        </GlassAccordion>
      </View>
    </View>
  );
}

export default function TimelineScreen() {
  const [filter, setFilter] = useState<FilterOption>('all');

  const filteredEvents = useMemo(() => {
    if (filter === 'all') return TIMELINE_EVENTS;
    return TIMELINE_EVENTS.filter((e) => e.status === filter);
  }, [filter]);

  return (
    <View className="flex-1 bg-black">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header Image */}
        <View style={styles.headerImage}>
          <Image
            source={{ uri: 'https://images.unsplash.com/photo-1506784983877-45594efa4cbe?w=800&q=80' }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          <View style={styles.headerContent}>
            <Text className="text-white font-bold text-xl mb-1">Implementation Timeline</Text>
            <Text style={{ color: COLORS.silver, fontSize: 13 }}>
              When provisions come into force
            </Text>
          </View>
        </View>

        {/* Info Banner */}
        <GlassCard highlighted>
          <View style={{ padding: 14 }}>
            <View className="flex-row items-center mb-2">
              <AlertCircle size={16} color={COLORS.gold} />
              <Text style={{ color: COLORS.gold, fontWeight: '600', fontSize: 13, marginLeft: 8 }}>
                Phased Implementation
              </Text>
            </View>
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18, marginBottom: 12 }}>
              The Act is not yet fully in force. The government has confirmed a "phased implementation" plan that will take place over several years to ensure services can safely adapt.
            </Text>
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18, marginBottom: 12 }}>
              Implementation is expected to be gradual, with full changes rolling out over an estimated 8 to 10 years.
            </Text>
            <Text style={{ color: COLORS.silverDark, fontSize: 11, fontWeight: '600', marginBottom: 6 }}>
              WHY THE DELAY?
            </Text>
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }}>
              The government and health leaders have stressed that "switching on" the new laws immediately would be unsafe without preparation. The delay allows time for recruitment and training of responsible clinicians and advocates, service development to expand community-based support, and funding subject to future Spending Review decisions.
            </Text>
          </View>
        </GlassCard>

        {/* Filter Pills */}
        <View style={styles.filterContainer}>
          {FILTER_OPTIONS.map((option) => (
            <Pressable
              key={option.value}
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                setFilter(option.value);
              }}
              style={[
                styles.filterPill,
                filter === option.value && styles.filterPillActive,
              ]}
              accessibilityLabel={option.label}
              accessibilityState={{ selected: filter === option.value }}
            >
              <Text
                style={[
                  styles.filterPillText,
                  filter === option.value && styles.filterPillTextActive,
                ]}
              >
                {option.label}
              </Text>
            </Pressable>
          ))}
        </View>

        {/* Timeline */}
        <View style={{ marginTop: 8 }}>
          {filteredEvents.map((event, index) => (
            <TimelineCard
              key={event.id}
              event={event}
              isFirst={index === 0}
              isLast={index === filteredEvents.length - 1}
            />
          ))}
        </View>

        {filteredEvents.length === 0 && (
          <View style={styles.emptyState}>
            <Text style={{ color: COLORS.silverDark, fontSize: 14, textAlign: 'center' }}>
              No provisions match this filter.
            </Text>
          </View>
        )}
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
  filterContainer: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 16,
    marginBottom: 8,
  },
  filterPill: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  filterPillActive: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
    borderColor: COLORS.gold,
  },
  filterPillText: {
    fontSize: 12,
    fontWeight: '500',
    color: COLORS.silverDark,
  },
  filterPillTextActive: {
    color: COLORS.gold,
  },
  timelineTrack: {
    width: 40,
    alignItems: 'center',
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  lineSegment: {
    width: 2,
    backgroundColor: COLORS.silverDark,
    position: 'absolute',
    left: 19,
  },
  lineTop: {
    top: 0,
    height: 12,
  },
  lineBottom: {
    top: 24,
    bottom: 0,
  },
  sectionsContainer: {
    marginTop: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  sectionDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 10,
  },
  emptyState: {
    paddingVertical: 40,
  },
});

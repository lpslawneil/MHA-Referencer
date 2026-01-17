import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { FileText, ChevronDown, FolderOpen, Folder, Bookmark, AlertCircle, Check, Clock } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import { GlassAccordion, GlassCard } from '@/components/GlassCard';
import { Disclaimer } from '@/components/Disclaimer';
import { COLORS } from '@/lib/colors';
import { MHA_SECTIONS, MHA_PARTS, type MHASection, type ImplementationStatus } from '@/data/mha-sections';
import { useBookmarksStore } from '@/lib/state/bookmarks-store';

type StatusFilter = 'all' | ImplementationStatus;

const STATUS_CONFIG: Record<ImplementationStatus, { label: string; shortLabel: string; color: string; bg: string }> = {
  in_force: { label: 'In Force', shortLabel: 'In Force', color: '#22C55E', bg: 'rgba(34, 197, 94, 0.15)' },
  coming_soon: { label: 'Coming Soon', shortLabel: 'Soon', color: '#F59E0B', bg: 'rgba(245, 158, 11, 0.15)' },
  not_yet_in_force: { label: 'Not Yet In Force', shortLabel: 'Awaiting', color: '#94A3B8', bg: 'rgba(148, 163, 184, 0.15)' },
};

function StatusBadge({ status }: { status: ImplementationStatus }) {
  const config = STATUS_CONFIG[status];
  return (
    <View style={[styles.statusBadge, { backgroundColor: config.bg }]}>
      <Text style={{ color: config.color, fontSize: 8, fontWeight: '600' }}>{config.shortLabel}</Text>
    </View>
  );
}

interface SectionCardProps {
  section: MHASection;
  expanded: boolean;
  onToggle: () => void;
}

function SectionCard({ section, expanded, onToggle }: SectionCardProps) {
  const addBookmark = useBookmarksStore((s) => s.addBookmark);
  const removeBookmark = useBookmarksStore((s) => s.removeBookmark);
  const isBookmarked = useBookmarksStore((s) => s.isBookmarked(section.id, 'section'));

  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle();
  };

  const handleBookmark = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isBookmarked) {
      removeBookmark(section.id, 'section');
    } else {
      addBookmark({ id: section.id, type: 'section', title: `s.${section.section} - ${section.title}` });
    }
  };

  return (
    <GlassAccordion
      onPress={handleToggle}
      expanded={expanded}
      level="child"
      accessibilityLabel={`Section ${section.section}: ${section.title}${section.amended2025 ? ' - Amended by 2025 Act' : ''}`}
      accessibilityHint={expanded ? 'Tap to collapse' : 'Tap to expand details'}
    >
      <View style={{ padding: 14, paddingLeft: 20 }}>
        <View className="flex-row items-start justify-between">
          <View className="flex-1 mr-2">
            <View className="flex-row items-center mb-1 flex-wrap">
              <Text style={{ color: COLORS.gold, fontWeight: '700', fontSize: 14, marginRight: 8 }}>
                s.{section.section}
              </Text>
              {section.amended2025 && (
                <>
                  <View style={styles.amendedBadge}>
                    <Text style={{ color: COLORS.gold, fontSize: 9, fontWeight: '600' }}>AMENDED</Text>
                  </View>
                  {section.status && <StatusBadge status={section.status} />}
                </>
              )}
            </View>
            <Text className="text-white text-sm">{section.title}</Text>
          </View>
          <ChevronDown
            size={18}
            color={COLORS.silver}
            style={{ transform: [{ rotate: expanded ? '180deg' : '0deg' }] }}
          />
        </View>

        {expanded && (
          <View style={styles.expandedContent}>
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18, marginBottom: 12 }}>
              {section.summary}
            </Text>

            {section.amended2025 && section.amendmentSummary && (
              <View style={styles.amendmentContainer}>
                <Text style={{ color: COLORS.gold, fontSize: 11, fontWeight: '600', marginBottom: 4 }}>
                  2025 Amendment
                </Text>
                <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }}>
                  {section.amendmentSummary}
                </Text>
              </View>
            )}

            {/* Bookmark Button */}
            <Pressable
              onPress={handleBookmark}
              style={styles.bookmarkButton}
              accessibilityLabel={isBookmarked ? 'Remove bookmark' : 'Add bookmark'}
            >
              <Bookmark
                size={16}
                color={isBookmarked ? COLORS.gold : COLORS.silverDark}
                fill={isBookmarked ? COLORS.gold : 'transparent'}
              />
              <Text style={{ color: isBookmarked ? COLORS.gold : COLORS.silverDark, fontSize: 12, marginLeft: 6 }}>
                {isBookmarked ? 'Bookmarked' : 'Bookmark'}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </GlassAccordion>
  );
}

interface PartSectionProps {
  part: string;
  title: string;
  sections: MHASection[];
  expandedId: string | null;
  onToggle: (id: string) => void;
  highlightedSectionId?: string | null;
}

function PartSection({ part, title, sections, expandedId, onToggle, highlightedSectionId }: PartSectionProps) {
  const hasHighlightedSection = highlightedSectionId ? sections.some(s => s.id === highlightedSectionId) : false;
  const [collapsed, setCollapsed] = useState(!hasHighlightedSection);
  const amendedCount = sections.filter(s => s.amended2025).length;
  const rotation = useSharedValue(hasHighlightedSection ? 180 : 0);

  useEffect(() => {
    if (hasHighlightedSection) {
      setCollapsed(false);
      rotation.value = 180;
    }
  }, [hasHighlightedSection]);

  const toggleCollapse = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    rotation.value = withTiming(collapsed ? 180 : 0, { duration: 200 });
    setCollapsed(!collapsed);
  };

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  if (sections.length === 0) return null;

  return (
    <View className="mb-6">
      <GlassAccordion
        onPress={toggleCollapse}
        expanded={!collapsed}
        level="parent"
        style={{ marginHorizontal: 16, marginBottom: 12 }}
        accessibilityLabel={`Part ${part}: ${title} - ${sections.length} sections, ${amendedCount} amended`}
        accessibilityHint={collapsed ? 'Tap to expand' : 'Tap to collapse'}
      >
        <View style={{ padding: 16, paddingLeft: 20 }} className="flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            {collapsed ? (
              <Folder size={20} color={COLORS.silver} style={{ marginRight: 12 }} />
            ) : (
              <FolderOpen size={20} color={COLORS.gold} style={{ marginRight: 12 }} />
            )}
            <View className="flex-1">
              <Text className="text-white font-bold text-base">Part {part}</Text>
              <Text style={{ color: COLORS.silverDark, fontSize: 12, marginTop: 2 }}>{title}</Text>
            </View>
          </View>
          <View className="flex-row items-center">
            {amendedCount > 0 && (
              <View style={styles.amendedCountBadge}>
                <Text style={{ color: COLORS.gold, fontSize: 10, fontWeight: '600' }}>
                  {amendedCount} amended
                </Text>
              </View>
            )}
            <Animated.View style={chevronStyle}>
              <ChevronDown size={18} color={COLORS.silver} />
            </Animated.View>
          </View>
        </View>
      </GlassAccordion>

      {!collapsed && (
        <View className="px-4 ml-2" style={{ gap: 8 }}>
          {sections.map(section => (
            <SectionCard
              key={section.id}
              section={section}
              expanded={expandedId === section.id}
              onToggle={() => onToggle(section.id)}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export default function SectionsScreen() {
  const { highlightId } = useLocalSearchParams<{ highlightId?: string }>();
  const [expandedId, setExpandedId] = useState<string | null>(highlightId ?? null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');

  useEffect(() => {
    if (highlightId) {
      setExpandedId(highlightId);
    }
  }, [highlightId]);

  const handleToggle = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExpandedId(expandedId === id ? null : id);
  };

  const handleFilterChange = (filter: StatusFilter) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setStatusFilter(filter);
  };

  // Filter sections based on status
  const filteredSections = useMemo(() => {
    if (statusFilter === 'all') return MHA_SECTIONS;
    return MHA_SECTIONS.filter(s => s.amended2025 && s.status === statusFilter);
  }, [statusFilter]);

  // Count amended sections by status
  const statusCounts = useMemo(() => {
    const amended = MHA_SECTIONS.filter(s => s.amended2025);
    return {
      in_force: amended.filter(s => s.status === 'in_force').length,
      coming_soon: amended.filter(s => s.status === 'coming_soon').length,
      not_yet_in_force: amended.filter(s => s.status === 'not_yet_in_force').length,
    };
  }, []);

  return (
    <View className="flex-1 bg-black">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Implementation Warning */}
        <View className="px-4 pt-4">
          <GlassCard>
            <View style={{ padding: 12, backgroundColor: 'rgba(239, 68, 68, 0.08)', borderRadius: 12 }}>
              <View className="flex-row items-center mb-1">
                <AlertCircle size={14} color="#EF4444" />
                <Text style={{ color: '#EF4444', fontWeight: '700', fontSize: 12, marginLeft: 6 }}>
                  MHA 2025 Amendments
                </Text>
              </View>
              <Text style={{ color: COLORS.silver, fontSize: 11, lineHeight: 15 }}>
                Sections marked "AMENDED" show future changes. Filter by status to see what's in force vs awaiting commencement.
              </Text>
            </View>
          </GlassCard>
        </View>

        {/* Status Filter */}
        <View className="px-4 py-3">
          <View className="flex-row flex-wrap" style={{ gap: 8 }}>
            <Pressable
              onPress={() => handleFilterChange('all')}
              style={[
                styles.filterChip,
                statusFilter === 'all' && styles.filterChipActive,
              ]}
            >
              <Text style={[styles.filterChipText, statusFilter === 'all' && styles.filterChipTextActive]}>
                All ({MHA_SECTIONS.length})
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleFilterChange('in_force')}
              style={[
                styles.filterChip,
                statusFilter === 'in_force' && { backgroundColor: STATUS_CONFIG.in_force.bg, borderColor: STATUS_CONFIG.in_force.color },
              ]}
            >
              <Check size={12} color={statusFilter === 'in_force' ? STATUS_CONFIG.in_force.color : COLORS.silverDark} />
              <Text style={[styles.filterChipText, statusFilter === 'in_force' && { color: STATUS_CONFIG.in_force.color }]}>
                In Force ({statusCounts.in_force})
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleFilterChange('coming_soon')}
              style={[
                styles.filterChip,
                statusFilter === 'coming_soon' && { backgroundColor: STATUS_CONFIG.coming_soon.bg, borderColor: STATUS_CONFIG.coming_soon.color },
              ]}
            >
              <Clock size={12} color={statusFilter === 'coming_soon' ? STATUS_CONFIG.coming_soon.color : COLORS.silverDark} />
              <Text style={[styles.filterChipText, statusFilter === 'coming_soon' && { color: STATUS_CONFIG.coming_soon.color }]}>
                Coming Soon ({statusCounts.coming_soon})
              </Text>
            </Pressable>
            <Pressable
              onPress={() => handleFilterChange('not_yet_in_force')}
              style={[
                styles.filterChip,
                statusFilter === 'not_yet_in_force' && { backgroundColor: STATUS_CONFIG.not_yet_in_force.bg, borderColor: STATUS_CONFIG.not_yet_in_force.color },
              ]}
            >
              <AlertCircle size={12} color={statusFilter === 'not_yet_in_force' ? STATUS_CONFIG.not_yet_in_force.color : COLORS.silverDark} />
              <Text style={[styles.filterChipText, statusFilter === 'not_yet_in_force' && { color: STATUS_CONFIG.not_yet_in_force.color }]}>
                Awaiting ({statusCounts.not_yet_in_force})
              </Text>
            </Pressable>
          </View>
        </View>

        {MHA_PARTS.map(({ part, title }) => {
          const partSections = filteredSections.filter(s => s.part === part);
          if (partSections.length === 0) return null;
          return (
            <PartSection
              key={part}
              part={part}
              title={title}
              sections={partSections}
              expandedId={expandedId}
              onToggle={handleToggle}
              highlightedSectionId={highlightId}
            />
          );
        })}

        {/* Disclaimer */}
        <View className="px-4 mt-4">
          <Disclaimer />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  statusBadge: {
    borderRadius: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
    marginLeft: 6,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  filterChipActive: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
    borderColor: COLORS.gold,
  },
  filterChipText: {
    color: COLORS.silverDark,
    fontSize: 11,
    fontWeight: '500',
  },
  filterChipTextActive: {
    color: COLORS.gold,
  },
  amendedBadge: {
    backgroundColor: '#A8967320',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  amendedCountBadge: {
    backgroundColor: '#A8967320',
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    marginRight: 8,
  },
  amendmentContainer: {
    backgroundColor: 'rgba(168, 150, 115, 0.08)',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
  },
  expandedContent: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  bookmarkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    paddingVertical: 10,
    marginTop: 12,
  },
});

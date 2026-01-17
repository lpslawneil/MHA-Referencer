import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { Stack, useLocalSearchParams } from 'expo-router';
import { ArrowRight, ChevronDown, FolderOpen, Folder, Filter, X, Bookmark } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  withTiming,
  useSharedValue,
} from 'react-native-reanimated';
import { GlassCard, GlassAccordion } from '@/components/GlassCard';
import { Disclaimer } from '@/components/Disclaimer';
import { COLORS } from '@/lib/colors';
import { MHA_CHANGES, CATEGORIES, type MHAChange, type ImplementationStatus } from '@/data/mha-changes';
import { useRoleFilterStore } from '@/lib/state/role-filter-store';
import { useBookmarksStore } from '@/lib/state/bookmarks-store';
import { ROLES } from '@/data/roles';

interface StatusFilterProps {
  status: ImplementationStatus;
  isSelected: boolean;
  onPress: () => void;
  count: number;
}

function StatusFilter({ status, isSelected, onPress, count }: StatusFilterProps) {
  const config = {
    in_force: { label: 'In Force', bg: '#A8967330', border: COLORS.gold, text: COLORS.gold },
    coming_soon: { label: 'Coming Soon', bg: '#C0C0C020', border: COLORS.silver, text: COLORS.silver },
    not_yet_in_force: { label: 'Not Yet In Force', bg: '#4A4A4A20', border: '#4A4A4A', text: COLORS.silverDark },
  };

  const c = config[status];

  return (
    <Pressable
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      style={[
        styles.statusFilter,
        {
          backgroundColor: isSelected ? c.bg : 'transparent',
          borderColor: isSelected ? c.border : 'rgba(255,255,255,0.2)',
        },
      ]}
      accessibilityLabel={`${c.label} filter - ${count} items`}
      accessibilityState={{ selected: isSelected }}
    >
      <Text style={{ color: isSelected ? c.text : COLORS.silverDark, fontSize: 10, fontWeight: '600' }}>
        {c.label}
      </Text>
      <Text style={{ color: isSelected ? c.text : COLORS.silverDark, fontSize: 10, marginLeft: 4 }}>
        ({count})
      </Text>
    </Pressable>
  );
}

interface StatusBadgeProps {
  status: ImplementationStatus;
}

function StatusBadge({ status }: StatusBadgeProps) {
  const config = {
    in_force: { label: 'In Force', bg: '#A8967330', border: COLORS.gold, text: COLORS.gold },
    coming_soon: { label: 'Coming Soon', bg: '#C0C0C020', border: COLORS.silver, text: COLORS.silver },
    not_yet_in_force: { label: 'Not Yet In Force', bg: '#4A4A4A20', border: '#4A4A4A', text: COLORS.silverDark },
  };

  const c = config[status];

  return (
    <View
      style={{
        backgroundColor: c.bg,
        borderColor: c.border,
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 8,
        paddingVertical: 3,
      }}
      accessibilityLabel={c.label}
    >
      <Text style={{ color: c.text, fontSize: 10, fontWeight: '600' }}>{c.label}</Text>
    </View>
  );
}

interface ChangeCardProps {
  change: MHAChange;
  isHighlighted?: boolean;
}

function ChangeCard({ change, isHighlighted = false }: ChangeCardProps) {
  const [expanded, setExpanded] = useState(isHighlighted);
  const rotation = useSharedValue(isHighlighted ? 180 : 0);
  const addBookmark = useBookmarksStore((s) => s.addBookmark);
  const removeBookmark = useBookmarksStore((s) => s.removeBookmark);
  const isBookmarked = useBookmarksStore((s) => s.isBookmarked(change.id, 'change'));

  useEffect(() => {
    if (isHighlighted) {
      setExpanded(true);
      rotation.value = 180;
    }
  }, [isHighlighted]);

  const toggleExpand = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    rotation.value = withTiming(expanded ? 0 : 180, { duration: 200 });
    setExpanded(!expanded);
  };

  const handleBookmark = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isBookmarked) {
      removeBookmark(change.id, 'change');
    } else {
      addBookmark({ id: change.id, type: 'change', title: change.title });
    }
  };

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  return (
    <GlassAccordion
      onPress={toggleExpand}
      expanded={expanded}
      level="child"
      accessibilityLabel={`${change.title} - ${change.status === 'in_force' ? 'In Force' : change.status === 'coming_soon' ? 'Coming Soon' : 'Not Yet In Force'}`}
      accessibilityHint={expanded ? 'Tap to collapse' : 'Tap to expand details'}
    >
      {/* Header */}
      <View style={{ padding: 16, paddingLeft: 20 }}>
        <View className="flex-row justify-between items-start mb-2">
          <Text className="text-white font-semibold text-base flex-1 mr-3">{change.title}</Text>
          <StatusBadge status={change.status} />
        </View>
        <View className="flex-row items-center justify-between">
          <Text style={{ color: COLORS.gold }} className="text-xs">{change.section2025}</Text>
          <Animated.View style={chevronStyle}>
            <ChevronDown size={18} color={COLORS.silver} />
          </Animated.View>
        </View>
      </View>

      {/* Expanded Content */}
      {expanded && (
        <View className="px-4 pb-4">
          {/* Comparison Section */}
          <View style={styles.comparisonContainer}>
            {/* 1983 Position */}
            <View className="mb-4">
              <View className="flex-row items-center mb-2">
                <View style={styles.label1983}>
                  <Text style={{ color: COLORS.silverDark, fontSize: 10, fontWeight: '600' }}>MHA 1983</Text>
                </View>
              </View>
              <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }}>{change.mha1983}</Text>
            </View>

            {/* Arrow */}
            <View className="items-center mb-4">
              <ArrowRight size={16} color={COLORS.gold} style={{ transform: [{ rotate: '90deg' }] }} />
            </View>

            {/* 2025 Amendment */}
            <View>
              <View className="flex-row items-center mb-2">
                <View style={styles.label2025}>
                  <Text style={{ color: COLORS.gold, fontSize: 10, fontWeight: '600' }}>MHA 2025</Text>
                </View>
              </View>
              <Text className="text-white" style={{ fontSize: 12, lineHeight: 18 }}>{change.mha2025}</Text>
            </View>
          </View>

          {/* Practical Impact */}
          <View style={styles.impactContainer}>
            <Text style={{ color: COLORS.gold, fontSize: 11, fontWeight: '600', marginBottom: 4 }}>
              Practical Impact
            </Text>
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }}>{change.practicalImpact}</Text>
          </View>

          {/* Related Sections */}
          {change.relatedSections1983.length > 0 && (
            <View className="mt-3">
              <Text style={{ color: COLORS.silverDark, fontSize: 12 }}>
                Related 1983 sections: {change.relatedSections1983.join(', ')}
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
    </GlassAccordion>
  );
}

interface CategorySectionProps {
  category: string;
  changes: MHAChange[];
  highlightedChangeId?: string | null;
}

function CategorySection({ category, changes, highlightedChangeId }: CategorySectionProps) {
  const hasHighlightedChange = highlightedChangeId ? changes.some(c => c.id === highlightedChangeId) : false;
  const [expanded, setExpanded] = useState(hasHighlightedChange);
  const rotation = useSharedValue(hasHighlightedChange ? 180 : 0);

  useEffect(() => {
    if (hasHighlightedChange) {
      setExpanded(true);
      rotation.value = 180;
    }
  }, [hasHighlightedChange]);

  const toggleExpand = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    rotation.value = withTiming(expanded ? 0 : 180, { duration: 200 });
    setExpanded(!expanded);
  };

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${rotation.value}deg` }],
  }));

  if (changes.length === 0) return null;

  return (
    <View className="mb-6">
      <GlassAccordion
        onPress={toggleExpand}
        expanded={expanded}
        level="parent"
        style={{ marginHorizontal: 16, marginBottom: 12 }}
        accessibilityLabel={`${category} category with ${changes.length} changes`}
        accessibilityHint={expanded ? 'Tap to collapse' : 'Tap to expand'}
      >
        <View style={{ padding: 16, paddingLeft: 20 }} className="flex-row items-center justify-between">
          <View className="flex-row items-center flex-1">
            {expanded ? (
              <FolderOpen size={20} color={COLORS.gold} style={{ marginRight: 12 }} />
            ) : (
              <Folder size={20} color={COLORS.silver} style={{ marginRight: 12 }} />
            )}
            <Text className="text-white font-bold text-base">{category}</Text>
          </View>
          <View className="flex-row items-center">
            <Text style={{ color: COLORS.silverDark }} className="text-sm mr-2">{changes.length}</Text>
            <Animated.View style={chevronStyle}>
              <ChevronDown size={18} color={COLORS.silver} />
            </Animated.View>
          </View>
        </View>
      </GlassAccordion>

      {expanded && (
        <View className="px-4 ml-2" style={{ gap: 12 }}>
          {changes.map(change => (
            <ChangeCard
              key={change.id}
              change={change}
              isHighlighted={highlightedChangeId === change.id}
            />
          ))}
        </View>
      )}
    </View>
  );
}

export default function ChangesStandaloneScreen() {
  const { highlightId } = useLocalSearchParams<{ highlightId?: string }>();
  const selectedRoleId = useRoleFilterStore((s) => s.selectedRoleId);
  const setSelectedRole = useRoleFilterStore((s) => s.setSelectedRole);
  const [statusFilter, setStatusFilter] = useState<ImplementationStatus | null>(null);

  const selectedRole = ROLES.find((r) => r.id === selectedRoleId);

  // Count changes by status (before filtering)
  const statusCounts = useMemo(() => {
    const baseChanges = selectedRole
      ? MHA_CHANGES.filter((c) => selectedRole.relevantChangeIds.includes(c.id))
      : MHA_CHANGES;
    return {
      in_force: baseChanges.filter((c) => c.status === 'in_force').length,
      coming_soon: baseChanges.filter((c) => c.status === 'coming_soon').length,
      not_yet_in_force: baseChanges.filter((c) => c.status === 'not_yet_in_force').length,
    };
  }, [selectedRole]);

  // Filter changes by role and status
  const filteredChanges = useMemo(() => {
    let changes = MHA_CHANGES;
    if (selectedRole) {
      changes = changes.filter((c) => selectedRole.relevantChangeIds.includes(c.id));
    }
    if (statusFilter) {
      changes = changes.filter((c) => c.status === statusFilter);
    }
    return changes;
  }, [selectedRole, statusFilter]);

  // Memoize the category grouping to avoid recalculation on every render
  const changesByCategory = useMemo(() => {
    return CATEGORIES.map(category => ({
      category,
      changes: filteredChanges.filter(c => c.category === category),
    })).filter(({ changes }) => changes.length > 0);
  }, [filteredChanges]);

  const handleClearFilter = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedRole(null);
    setStatusFilter(null);
  };

  const handleStatusFilterPress = (status: ImplementationStatus) => {
    setStatusFilter(statusFilter === status ? null : status);
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: "What's Changing",
          headerStyle: { backgroundColor: COLORS.black },
          headerTintColor: '#FFFFFF',
          headerShadowVisible: false,
          headerBackTitle: 'Back',
        }}
      />
      <View className="flex-1 bg-black">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingTop: 16, paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Role Filter Banner */}
          {selectedRole && (
            <View className="px-4 mb-4">
              <View style={styles.filterBanner}>
                <View className="flex-row items-center flex-1">
                  <Filter size={14} color={COLORS.gold} />
                  <Text style={{ color: COLORS.gold, fontSize: 12, fontWeight: '600', marginLeft: 8 }}>
                    Filtered for {selectedRole.shortTitle}
                  </Text>
                  <Text style={{ color: COLORS.silverDark, fontSize: 12, marginLeft: 8 }}>
                    ({filteredChanges.length} of {MHA_CHANGES.length})
                  </Text>
                </View>
                <Pressable
                  onPress={handleClearFilter}
                  style={styles.clearFilterBtn}
                  accessibilityLabel="Clear filter"
                >
                  <X size={14} color={COLORS.silver} />
                </Pressable>
              </View>
            </View>
          )}

          {/* Intro Banner */}
          <View className="px-4 mb-6">
            <GlassCard>
              <View style={{ padding: 16 }}>
                <Text className="text-white font-semibold text-sm mb-2">
                  Mental Health Act 2025 Amendments
                </Text>
                <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }}>
                  The MHA 2025 amends the Mental Health Act 1983. Each change shows the current law, what will change, and when it comes into force. Tap any card to see the full comparison.
                </Text>
              </View>
            </GlassCard>
          </View>

          {/* Status Filters */}
          <View className="px-4 mb-6">
            <Text style={{ color: COLORS.silverDark, fontSize: 11, marginBottom: 8 }}>Filter by status:</Text>
            <View className="flex-row flex-wrap" style={{ gap: 8 }}>
              <StatusFilter
                status="in_force"
                isSelected={statusFilter === 'in_force'}
                onPress={() => handleStatusFilterPress('in_force')}
                count={statusCounts.in_force}
              />
              <StatusFilter
                status="coming_soon"
                isSelected={statusFilter === 'coming_soon'}
                onPress={() => handleStatusFilterPress('coming_soon')}
                count={statusCounts.coming_soon}
              />
              <StatusFilter
                status="not_yet_in_force"
                isSelected={statusFilter === 'not_yet_in_force'}
                onPress={() => handleStatusFilterPress('not_yet_in_force')}
                count={statusCounts.not_yet_in_force}
              />
            </View>
          </View>

          {/* Changes by Category */}
          {changesByCategory.map(({ category, changes }) => (
            <CategorySection
              key={category}
              category={category}
              changes={changes}
              highlightedChangeId={highlightId}
            />
          ))}

          {/* Disclaimer */}
          <View className="px-4 mt-2">
            <Disclaimer />
          </View>
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  comparisonContainer: {
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    borderRadius: 8,
    padding: 12,
    marginBottom: 12,
  },
  label1983: {
    backgroundColor: '#4A4A4A30',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  label2025: {
    backgroundColor: '#A8967320',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  impactContainer: {
    backgroundColor: 'rgba(168, 150, 115, 0.08)',
    borderRadius: 8,
    padding: 12,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.gold,
  },
  filterBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(168, 150, 115, 0.1)',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: 'rgba(168, 150, 115, 0.3)',
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  clearFilterBtn: {
    padding: 6,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 6,
  },
  statusFilter: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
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

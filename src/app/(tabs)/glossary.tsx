import React, { useState, useMemo, useEffect } from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Bookmark, AlertCircle } from 'lucide-react-native';
import { GlassAccordion, GlassCard } from '@/components/GlassCard';
import { Disclaimer } from '@/components/Disclaimer';
import { COLORS } from '@/lib/colors';
import { GLOSSARY_TERMS, type GlossaryTerm } from '@/data/glossary';
import { useBookmarksStore } from '@/lib/state/bookmarks-store';

interface SourceBadgeProps {
  source: GlossaryTerm['source'];
}

function SourceBadge({ source }: SourceBadgeProps) {
  const config = {
    mha1983: { label: '1983', bg: '#4A4A4A30', text: COLORS.silverDark },
    mha2025: { label: '2025', bg: '#A8967320', text: COLORS.gold },
    both: { label: 'Both', bg: '#C0C0C020', text: COLORS.silver },
  };

  const c = config[source];

  return (
    <View
      style={{
        backgroundColor: c.bg,
        borderRadius: 4,
        paddingHorizontal: 6,
        paddingVertical: 2,
      }}
      accessibilityLabel={`Source: ${c.label}`}
    >
      <Text style={{ color: c.text, fontSize: 9, fontWeight: '600' }}>{c.label}</Text>
    </View>
  );
}

interface TermCardProps {
  term: GlossaryTerm;
  expanded: boolean;
  onToggle: () => void;
}

function TermCard({ term, expanded, onToggle }: TermCardProps) {
  const addBookmark = useBookmarksStore((s) => s.addBookmark);
  const removeBookmark = useBookmarksStore((s) => s.removeBookmark);
  const isBookmarked = useBookmarksStore((s) => s.isBookmarked(term.id, 'term'));

  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onToggle();
  };

  const handleBookmark = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isBookmarked) {
      removeBookmark(term.id, 'term');
    } else {
      addBookmark({ id: term.id, type: 'term', title: term.term });
    }
  };

  return (
    <GlassAccordion
      onPress={handleToggle}
      expanded={expanded}
      level="child"
      accessibilityLabel={`${term.term} - ${term.source === 'mha2025' ? 'New in 2025' : term.source === 'both' ? 'In both Acts' : 'MHA 1983'}`}
      accessibilityHint={expanded ? 'Tap to collapse' : 'Tap to expand definition'}
    >
      <View style={{ padding: 14, paddingLeft: 18 }}>
        <View className="flex-row items-start justify-between">
          <View className="flex-1 mr-2">
            <Text className="text-white font-semibold text-sm mb-1">{term.term}</Text>
            {!expanded && (
              <Text style={{ color: COLORS.silver, fontSize: 12 }} numberOfLines={2}>
                {term.definition}
              </Text>
            )}
          </View>
          <SourceBadge source={term.source} />
        </View>

        {expanded && (
          <View className="mt-3">
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }}>{term.definition}</Text>
            {term.relatedSections && term.relatedSections.length > 0 && (
              <View style={styles.relatedSection}>
                <Text style={{ color: COLORS.silverDark, fontSize: 12 }}>
                  Related: {term.relatedSections.join(', ')}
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

export default function GlossaryScreen() {
  const { highlightId } = useLocalSearchParams<{ highlightId?: string }>();
  const [expandedId, setExpandedId] = useState<string | null>(highlightId ?? null);

  useEffect(() => {
    if (highlightId) {
      setExpandedId(highlightId);
    }
  }, [highlightId]);

  // Group terms by first letter and sort alphabetically
  const groupedTerms = useMemo(() => {
    const groups: Record<string, GlossaryTerm[]> = {};

    GLOSSARY_TERMS.forEach(term => {
      const firstLetter = term.term[0].toUpperCase();
      if (!groups[firstLetter]) {
        groups[firstLetter] = [];
      }
      groups[firstLetter].push(term);
    });

    // Sort terms within each group alphabetically
    Object.values(groups).forEach(terms => {
      terms.sort((a, b) => a.term.localeCompare(b.term));
    });

    return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b));
  }, []);

  const handleToggle = (id: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <View className="flex-1 bg-black">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 16, paddingTop: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Implementation Warning */}
        <GlassCard>
          <View style={{ padding: 12, backgroundColor: 'rgba(239, 68, 68, 0.08)', borderRadius: 12 }}>
            <View className="flex-row items-center mb-1">
              <AlertCircle size={14} color="#EF4444" />
              <Text style={{ color: '#EF4444', fontWeight: '700', fontSize: 12, marginLeft: 6 }}>
                MHA 2025 Not Yet In Force
              </Text>
            </View>
            <Text style={{ color: COLORS.silver, fontSize: 11, lineHeight: 15 }}>
              Terms marked "2025" are from the MHA 2025 which is awaiting commencement. Current law remains the MHA 1983.
            </Text>
          </View>
        </GlassCard>

        {/* Legend */}
        <View style={styles.legendContainer}>
          <View style={styles.legendRow}>
            <View style={[styles.legendBadge, { backgroundColor: '#A8967320' }]}>
              <Text style={{ color: COLORS.gold, fontSize: 9, fontWeight: '600' }}>2025</Text>
            </View>
            <Text style={{ color: COLORS.gold, fontSize: 11 }}>MHA 2025 (not yet in force)</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.legendBadge, { backgroundColor: '#4A4A4A30' }]}>
              <Text style={{ color: COLORS.silverDark, fontSize: 9, fontWeight: '600' }}>1983</Text>
            </View>
            <Text style={styles.legendText}>MHA 1983 (being repealed)</Text>
          </View>
          <View style={styles.legendRow}>
            <View style={[styles.legendBadge, { backgroundColor: '#C0C0C020' }]}>
              <Text style={{ color: COLORS.silver, fontSize: 9, fontWeight: '600' }}>Both</Text>
            </View>
            <Text style={styles.legendText}>In both Acts</Text>
          </View>
        </View>

        {groupedTerms.map(([letter, terms]) => (
          <View key={letter} className="mb-4">
            <Text
              style={{ color: COLORS.gold, fontSize: 18, fontWeight: '700', marginBottom: 12 }}
            >
              {letter}
            </Text>
            <View style={{ gap: 8 }}>
              {terms.map(term => (
                <TermCard
                  key={term.id}
                  term={term}
                  expanded={expandedId === term.id}
                  onToggle={() => handleToggle(term.id)}
                />
              ))}
            </View>
          </View>
        ))}

        {/* Disclaimer */}
        <View className="mt-4">
          <Disclaimer />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  relatedSection: {
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255, 255, 255, 0.1)',
  },
  legendContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 16,
    marginBottom: 20,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255, 255, 255, 0.1)',
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  legendBadge: {
    borderRadius: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
  },
  legendText: {
    color: COLORS.silver,
    fontSize: 11,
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

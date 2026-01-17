import React, { useState, useMemo } from 'react';
import { View, Text, TextInput, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { Search, X, FileText, RefreshCw, BookOpen, Lightbulb } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { GlassCard } from '@/components/GlassCard';
import { COLORS } from '@/lib/colors';
import { MHA_SECTIONS } from '@/data/mha-sections';
import { MHA_CHANGES } from '@/data/mha-changes';
import { GLOSSARY_TERMS } from '@/data/glossary';
import { TOPICS } from './(tabs)/topics';

type ResultType = 'section' | 'change' | 'glossary' | 'topic';

interface SearchResult {
  id: string;
  type: ResultType;
  title: string;
  subtitle: string;
  matchText?: string;
}

export default function SearchScreen() {
  const router = useRouter();
  const [query, setQuery] = useState('');

  const results = useMemo<SearchResult[]>(() => {
    if (!query.trim() || query.length < 2) return [];

    const lowerQuery = query.toLowerCase();
    const results: SearchResult[] = [];

    // Search sections
    MHA_SECTIONS.forEach(section => {
      if (
        section.section.toLowerCase().includes(lowerQuery) ||
        section.title.toLowerCase().includes(lowerQuery) ||
        section.summary.toLowerCase().includes(lowerQuery)
      ) {
        results.push({
          id: section.id,
          type: 'section',
          title: `s.${section.section} - ${section.title}`,
          subtitle: section.amended2025 ? 'Amended by MHA 2025' : 'MHA 1983',
          matchText: section.summary.substring(0, 80) + '...',
        });
      }
    });

    // Search changes
    MHA_CHANGES.forEach(change => {
      if (
        change.title.toLowerCase().includes(lowerQuery) ||
        change.mha1983.toLowerCase().includes(lowerQuery) ||
        change.mha2025.toLowerCase().includes(lowerQuery)
      ) {
        results.push({
          id: change.id,
          type: 'change',
          title: change.title,
          subtitle: change.section2025,
          matchText: change.practicalImpact.substring(0, 80) + '...',
        });
      }
    });

    // Search glossary
    GLOSSARY_TERMS.forEach(term => {
      if (
        term.term.toLowerCase().includes(lowerQuery) ||
        term.definition.toLowerCase().includes(lowerQuery)
      ) {
        results.push({
          id: term.id,
          type: 'glossary',
          title: term.term,
          subtitle: term.source === 'mha2025' ? 'New in 2025' : term.source === 'both' ? 'Both Acts' : 'MHA 1983',
          matchText: term.definition.substring(0, 80) + '...',
        });
      }
    });

    // Search topics
    TOPICS.forEach(topic => {
      if (
        topic.title.toLowerCase().includes(lowerQuery) ||
        topic.description.toLowerCase().includes(lowerQuery) ||
        topic.keyPoints.some(p => p.toLowerCase().includes(lowerQuery))
      ) {
        results.push({
          id: topic.id,
          type: 'topic',
          title: topic.title,
          subtitle: topic.subtitle,
          matchText: topic.description.substring(0, 80) + '...',
        });
      }
    });

    return results.slice(0, 20); // Limit to 20 results
  }, [query]);

  const handleResultPress = (result: SearchResult) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    switch (result.type) {
      case 'section':
        router.push('/(tabs)/sections');
        break;
      case 'change':
        router.push('/(tabs)/changes');
        break;
      case 'glossary':
        router.push('/(tabs)/glossary');
        break;
      case 'topic':
        router.push({
          pathname: '/topic-detail',
          params: { id: result.id },
        });
        break;
    }
  };

  const getIcon = (type: ResultType) => {
    switch (type) {
      case 'section':
        return <FileText size={18} color={COLORS.gold} />;
      case 'change':
        return <RefreshCw size={18} color={COLORS.gold} />;
      case 'glossary':
        return <BookOpen size={18} color={COLORS.gold} />;
      case 'topic':
        return <Lightbulb size={18} color={COLORS.gold} />;
    }
  };

  const getTypeLabel = (type: ResultType) => {
    switch (type) {
      case 'section':
        return 'Section';
      case 'change':
        return 'Change';
      case 'glossary':
        return 'Definition';
      case 'topic':
        return 'Topic';
    }
  };

  return (
    <>
      <Stack.Screen
        options={{
          title: 'Search',
          headerStyle: { backgroundColor: COLORS.black },
          headerTintColor: '#FFFFFF',
          headerShadowVisible: false,
        }}
      />
      <View style={styles.container}>
        {/* Search Input */}
        <View style={styles.searchContainer}>
          <GlassCard>
            <View style={styles.searchContent}>
              <Search size={20} color={COLORS.silver} />
              <TextInput
                value={query}
                onChangeText={setQuery}
                placeholder="Search sections, changes, definitions..."
                placeholderTextColor={COLORS.silverDark}
                style={styles.input}
                autoFocus
                autoCapitalize="none"
                autoCorrect={false}
                accessibilityLabel="Search input"
                accessibilityHint="Type to search across all content"
              />
              {query.length > 0 && (
                <Pressable
                  onPress={() => setQuery('')}
                  accessibilityLabel="Clear search"
                  accessibilityRole="button"
                >
                  <X size={20} color={COLORS.silver} />
                </Pressable>
              )}
            </View>
          </GlassCard>
        </View>

        {/* Results */}
        <ScrollView
          style={styles.results}
          contentContainerStyle={styles.resultsContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {query.length < 2 ? (
            <View style={styles.emptyState}>
              <Search size={40} color={COLORS.silverDark} />
              <Text style={styles.emptyText}>
                Enter at least 2 characters to search
              </Text>
            </View>
          ) : results.length === 0 ? (
            <View style={styles.emptyState}>
              <Text style={styles.emptyText}>
                No results found for "{query}"
              </Text>
            </View>
          ) : (
            <>
              <Text style={styles.resultCount}>
                {results.length} result{results.length !== 1 ? 's' : ''}
              </Text>
              <View style={styles.resultsList}>
                {results.map(result => (
                  <GlassCard
                    key={`${result.type}-${result.id}`}
                    onPress={() => handleResultPress(result)}
                    accessibilityLabel={`${getTypeLabel(result.type)}: ${result.title}`}
                    accessibilityHint="Tap to view details"
                  >
                    <View style={styles.resultItem}>
                      <View style={styles.resultIcon}>
                        {getIcon(result.type)}
                      </View>
                      <View style={styles.resultContent}>
                        <View style={styles.resultHeader}>
                          <Text style={styles.resultTitle} numberOfLines={1}>
                            {result.title}
                          </Text>
                          <View style={styles.typeBadge}>
                            <Text style={styles.typeBadgeText}>
                              {getTypeLabel(result.type)}
                            </Text>
                          </View>
                        </View>
                        <Text style={styles.resultSubtitle}>{result.subtitle}</Text>
                        {result.matchText && (
                          <Text style={styles.resultMatch} numberOfLines={2}>
                            {result.matchText}
                          </Text>
                        )}
                      </View>
                    </View>
                  </GlassCard>
                ))}
              </View>
            </>
          )}
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.black,
  },
  searchContainer: {
    padding: 16,
  },
  searchContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    gap: 12,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 16,
  },
  results: {
    flex: 1,
  },
  resultsContent: {
    padding: 16,
    paddingTop: 0,
  },
  resultCount: {
    color: COLORS.silverDark,
    fontSize: 12,
    marginBottom: 12,
  },
  resultsList: {
    gap: 10,
  },
  resultItem: {
    flexDirection: 'row',
    padding: 14,
    gap: 12,
  },
  resultIcon: {
    width: 36,
    height: 36,
    borderRadius: 8,
    backgroundColor: 'rgba(168, 150, 115, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  resultContent: {
    flex: 1,
  },
  resultHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 2,
  },
  resultTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  typeBadge: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 4,
  },
  typeBadgeText: {
    color: COLORS.gold,
    fontSize: 10,
    fontWeight: '600',
  },
  resultSubtitle: {
    color: COLORS.silverDark,
    fontSize: 12,
    marginBottom: 4,
  },
  resultMatch: {
    color: COLORS.silver,
    fontSize: 12,
    lineHeight: 16,
  },
  emptyState: {
    alignItems: 'center',
    paddingTop: 60,
  },
  emptyText: {
    color: COLORS.silverDark,
    fontSize: 14,
    marginTop: 12,
    textAlign: 'center',
  },
});

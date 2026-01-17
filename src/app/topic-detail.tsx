import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, Stack, useRouter } from 'expo-router';
import { Check, AlertCircle, ChevronRight, Bookmark, ArrowRight, Scale } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { GlassCard } from '@/components/GlassCard';
import { Disclaimer } from '@/components/Disclaimer';
import { COLORS } from '@/lib/colors';
import { TOPICS } from './(tabs)/topics';
import { MHA_CHANGES } from '@/data/mha-changes';
import { useBookmarksStore } from '@/lib/state/bookmarks-store';

export default function TopicDetailScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const topic = id ? TOPICS.find(t => t.id === id) : undefined;
  const addBookmark = useBookmarksStore((s) => s.addBookmark);
  const removeBookmark = useBookmarksStore((s) => s.removeBookmark);
  const isBookmarked = useBookmarksStore((s) => id ? s.isBookmarked(id, 'topic') : false);

  const handleBookmark = () => {
    if (!id || !topic) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    if (isBookmarked) {
      removeBookmark(id, 'topic');
    } else {
      addBookmark({ id, type: 'topic', title: topic.title });
    }
  };

  if (!topic) {
    return (
      <>
        <Stack.Screen
          options={{
            title: 'Topic Not Found',
            headerStyle: { backgroundColor: COLORS.black },
            headerTintColor: '#FFFFFF',
            headerShadowVisible: false,
          }}
        />
        <View className="flex-1 bg-black items-center justify-center">
          <AlertCircle size={48} color={COLORS.silverDark} />
          <Text style={{ color: COLORS.silver, fontSize: 16, marginTop: 16 }}>Topic not found</Text>
        </View>
      </>
    );
  }

  // Get related changes for this topic
  const categoryMap: Record<string, string> = {
    'nominated-person': 'Nominated Person',
    'autism-ld': 'Autism & Learning Disability',
    'detention-grounds': 'Detention',
    'detention-periods': 'Detention',
    'statutory-principles': 'Code of Practice',
    'ctos': 'Community Treatment Orders',
    'tribunals': 'Tribunals',
    'care-plans': 'Patient Rights',
    'imha': 'Patient Rights',
  };

  const relatedCategory = categoryMap[id ?? ''];
  const relatedChanges = MHA_CHANGES.filter(c => c.category === relatedCategory);

  const Icon = topic.icon;

  return (
    <>
      <Stack.Screen
        options={{
          title: topic.title,
          headerStyle: { backgroundColor: COLORS.black },
          headerTintColor: '#FFFFFF',
          headerShadowVisible: false,
        }}
      />
      <View className="flex-1 bg-black">
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header Card */}
          <GlassCard highlighted>
            <View style={{ padding: 20 }}>
              <View className="flex-row items-center mb-4">
                <View style={styles.iconContainer}>
                  <Icon size={28} color={COLORS.gold} />
                </View>
                <View className="flex-1">
                  <Text className="text-white font-bold text-xl">{topic.title}</Text>
                  <Text style={{ color: COLORS.gold, fontSize: 14 }}>{topic.subtitle}</Text>
                </View>
              </View>
              <Text style={{ color: COLORS.silver, fontSize: 14, lineHeight: 22 }}>
                {topic.description}
              </Text>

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
          </GlassCard>

          {/* Implementation Status - AT THE TOP */}
          <View className="mb-5 mt-4">
            <GlassCard>
              <View style={{ padding: 14, backgroundColor: 'rgba(239, 68, 68, 0.08)', borderRadius: 12 }}>
                <View className="flex-row items-center mb-2">
                  <AlertCircle size={16} color="#EF4444" />
                  <Text style={{ color: '#EF4444', fontWeight: '700', fontSize: 13, marginLeft: 8 }}>
                    Not Yet In Force
                  </Text>
                </View>
                <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 17 }}>
                  These provisions are awaiting commencement orders under s.56 MHA 2025. Check legislation.gov.uk for current status.
                </Text>
              </View>
            </GlassCard>
          </View>

          {/* Key Points */}
          <View className="mb-6 mt-5">
            <Text className="text-white font-semibold text-lg mb-4">Key Points</Text>
            <GlassCard>
              <View style={{ padding: 16, gap: 12 }}>
                {topic.keyPoints.map((point, index) => (
                  <View
                    key={index}
                    className="flex-row items-start"
                    accessibilityLabel={point}
                  >
                    <View style={styles.checkContainer}>
                      <Check size={12} color={COLORS.gold} />
                    </View>
                    <Text style={{ color: COLORS.silver, fontSize: 14, lineHeight: 20, flex: 1 }}>
                      {point}
                    </Text>
                  </View>
                ))}
              </View>
            </GlassCard>
          </View>

          {/* Current Law vs New Law Comparison */}
          {(topic.currentLaw || topic.newLaw) && (
            <View className="mb-6">
              <Text className="text-white font-semibold text-lg mb-4">Legal Comparison</Text>
              <GlassCard>
                <View style={{ padding: 16 }}>
                  {topic.currentLaw && (
                    <View className="mb-4">
                      <View style={styles.lawLabel1983}>
                        <Text style={{ color: COLORS.silverDark, fontSize: 11, fontWeight: '600' }}>MHA 1983</Text>
                      </View>
                      <Text style={{ color: COLORS.silver, fontSize: 13, lineHeight: 20, marginTop: 8 }}>
                        {topic.currentLaw}
                      </Text>
                    </View>
                  )}

                  {topic.currentLaw && topic.newLaw && (
                    <View className="items-center my-3">
                      <ArrowRight size={16} color={COLORS.gold} style={{ transform: [{ rotate: '90deg' }] }} />
                    </View>
                  )}

                  {topic.newLaw && (
                    <View>
                      <View style={styles.lawLabel2025}>
                        <Text style={{ color: COLORS.gold, fontSize: 11, fontWeight: '600' }}>MHA 2025</Text>
                      </View>
                      <Text style={{ color: COLORS.silver, fontSize: 13, lineHeight: 20, marginTop: 8 }}>
                        {topic.newLaw}
                      </Text>
                    </View>
                  )}
                </View>
              </GlassCard>
            </View>
          )}

          {/* Detailed Legal Sections */}
          {topic.legalSections && topic.legalSections.length > 0 && (
            <View className="mb-6">
              <Text className="text-white font-semibold text-lg mb-4">Legal Detail</Text>
              <View style={{ gap: 12 }}>
                {topic.legalSections.map((section, index) => (
                  <GlassCard key={index}>
                    <View style={{ padding: 16 }}>
                      <View className="flex-row items-start justify-between mb-2">
                        <Text className="text-white font-semibold text-sm flex-1">{section.title}</Text>
                        {section.section2025 && (
                          <View style={styles.sectionBadge}>
                            <Text style={{ color: COLORS.gold, fontSize: 10, fontWeight: '600' }}>
                              {section.section2025}
                            </Text>
                          </View>
                        )}
                      </View>
                      <Text style={{ color: COLORS.silver, fontSize: 13, lineHeight: 20 }}>
                        {section.content}
                      </Text>
                    </View>
                  </GlassCard>
                ))}
              </View>
            </View>
          )}

          {/* Related Changes */}
          {relatedChanges.length > 0 && (
            <View className="mb-6">
              <Text className="text-white font-semibold text-lg mb-4">Related Changes</Text>
              <View style={{ gap: 10 }}>
                {relatedChanges.map(change => (
                  <GlassCard
                    key={change.id}
                    onPress={() => {
                      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                      router.push({
                        pathname: '/(tabs)/changes',
                        params: { highlightId: change.id },
                      });
                    }}
                    accessibilityLabel={`${change.title} - ${change.section2025}`}
                    accessibilityHint="Tap to view this change in detail"
                  >
                    <View style={{ padding: 14, flexDirection: 'row', alignItems: 'center' }}>
                      <View style={{ flex: 1 }}>
                        <Text className="text-white font-semibold text-sm mb-1">{change.title}</Text>
                        <Text style={{ color: COLORS.gold, fontSize: 12 }}>{change.section2025}</Text>
                      </View>
                      <ChevronRight size={18} color={COLORS.silver} />
                    </View>
                  </GlassCard>
                ))}
              </View>
            </View>
          )}

          {/* Disclaimer */}
          <Disclaimer />
        </ScrollView>
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  iconContainer: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
    borderRadius: 12,
    padding: 12,
    marginRight: 14,
  },
  checkContainer: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
    borderRadius: 10,
    padding: 4,
    marginRight: 12,
    marginTop: 2,
  },
  bookmarkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    paddingVertical: 10,
    marginTop: 16,
  },
  lawLabel1983: {
    backgroundColor: '#4A4A4A30',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  lawLabel2025: {
    backgroundColor: '#A8967320',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 4,
    alignSelf: 'flex-start',
  },
  sectionBadge: {
    backgroundColor: '#A8967320',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
    marginLeft: 8,
  },
});

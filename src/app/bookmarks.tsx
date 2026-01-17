import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { Bookmark, Trash2, ChevronRight, RefreshCw, FileText, Book, FolderOpen } from 'lucide-react-native';
import { GlassCard } from '@/components/GlassCard';
import { COLORS } from '@/lib/colors';
import { useBookmarksStore, type Bookmark as BookmarkType } from '@/lib/state/bookmarks-store';

const TYPE_CONFIG = {
  change: { icon: RefreshCw, label: 'Change', route: '/(tabs)/changes' },
  topic: { icon: FolderOpen, label: 'Topic', route: '/topic-detail' },
  section: { icon: FileText, label: 'Section', route: '/(tabs)/sections' },
  term: { icon: Book, label: 'Term', route: '/(tabs)/glossary' },
};

interface BookmarkCardProps {
  bookmark: BookmarkType;
  onRemove: () => void;
  onPress: () => void;
}

function BookmarkCard({ bookmark, onRemove, onPress }: BookmarkCardProps) {
  const config = TYPE_CONFIG[bookmark.type];
  const Icon = config.icon;

  const handleRemove = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onRemove();
  };

  return (
    <GlassCard
      onPress={onPress}
      accessibilityLabel={`${bookmark.title} - ${config.label}`}
      accessibilityHint="Tap to view, swipe to remove"
    >
      <View style={styles.cardContent}>
        <View style={styles.iconContainer}>
          <Icon size={18} color={COLORS.gold} />
        </View>
        <View className="flex-1">
          <Text className="text-white font-semibold text-sm mb-1">{bookmark.title}</Text>
          <Text style={{ color: COLORS.silverDark, fontSize: 11 }}>
            {config.label} • Saved {formatDate(bookmark.createdAt)}
          </Text>
        </View>
        <Pressable
          onPress={handleRemove}
          style={styles.removeButton}
          accessibilityLabel="Remove bookmark"
        >
          <Trash2 size={16} color={COLORS.silverDark} />
        </Pressable>
        <ChevronRight size={18} color={COLORS.silver} style={{ marginLeft: 8 }} />
      </View>
    </GlassCard>
  );
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return 'today';
  if (diffDays === 1) return 'yesterday';
  if (diffDays < 7) return `${diffDays} days ago`;
  return date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
}

export default function BookmarksScreen() {
  const router = useRouter();
  const bookmarks = useBookmarksStore((s) => s.bookmarks);
  const removeBookmark = useBookmarksStore((s) => s.removeBookmark);
  const clearAllBookmarks = useBookmarksStore((s) => s.clearAllBookmarks);

  const handleBookmarkPress = (bookmark: BookmarkType) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    switch (bookmark.type) {
      case 'topic':
        router.push({ pathname: '/topic-detail', params: { id: bookmark.id } });
        break;
      case 'change':
        router.push({ pathname: '/(tabs)/changes', params: { highlightId: bookmark.id } });
        break;
      case 'section':
        router.push({ pathname: '/(tabs)/sections', params: { highlightId: bookmark.id } });
        break;
      case 'term':
        router.push({ pathname: '/(tabs)/glossary', params: { highlightId: bookmark.id } });
        break;
    }
  };

  const handleClearAll = () => {
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
    clearAllBookmarks();
  };

  const sortedBookmarks = [...bookmarks].sort((a, b) => b.createdAt - a.createdAt);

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
            source={{ uri: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&q=80' }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          <View style={styles.headerContent}>
            <Text className="text-white font-bold text-xl mb-1">Bookmarks</Text>
            <Text style={{ color: COLORS.silver, fontSize: 13 }}>
              {bookmarks.length} saved item{bookmarks.length !== 1 ? 's' : ''}
            </Text>
          </View>
        </View>

        {bookmarks.length === 0 ? (
          <View style={styles.emptyState}>
            <View style={styles.emptyIcon}>
              <Bookmark size={40} color={COLORS.silverDark} />
            </View>
            <Text className="text-white font-semibold text-lg mb-2">No bookmarks yet</Text>
            <Text style={{ color: COLORS.silver, fontSize: 14, textAlign: 'center', lineHeight: 20 }}>
              Tap the bookmark icon on any change, topic, or term to save it here for quick access.
            </Text>
          </View>
        ) : (
          <>
            {/* Clear All Button */}
            <View className="flex-row justify-end mb-4">
              <Pressable
                onPress={handleClearAll}
                style={styles.clearAllButton}
                accessibilityLabel="Clear all bookmarks"
              >
                <Trash2 size={14} color={COLORS.silverDark} />
                <Text style={{ color: COLORS.silverDark, fontSize: 12, marginLeft: 6 }}>
                  Clear all
                </Text>
              </Pressable>
            </View>

            {/* Bookmark List */}
            <View style={{ gap: 12 }}>
              {sortedBookmarks.map((bookmark) => (
                <BookmarkCard
                  key={`${bookmark.type}-${bookmark.id}`}
                  bookmark={bookmark}
                  onRemove={() => removeBookmark(bookmark.id, bookmark.type)}
                  onPress={() => handleBookmarkPress(bookmark)}
                />
              ))}
            </View>
          </>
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
    marginBottom: 20,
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
  cardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  iconContainer: {
    backgroundColor: 'rgba(168, 150, 115, 0.15)',
    borderRadius: 8,
    padding: 10,
    marginRight: 12,
  },
  removeButton: {
    padding: 8,
    marginLeft: 8,
  },
  clearAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 60,
    paddingHorizontal: 40,
  },
  emptyIcon: {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: 24,
    padding: 20,
    marginBottom: 20,
  },
});

import React from 'react';
import { View, Text, ScrollView, StyleSheet, Image } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import {
  Calendar,
  Bookmark,
  GitBranch,
  ExternalLink,
  ChevronRight,
} from 'lucide-react-native';
import { GlassCard } from '@/components/GlassCard';
import { COLORS } from '@/lib/colors';

interface ToolCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  onPress: () => void;
}

function ToolCard({ title, description, icon, onPress }: ToolCardProps) {
  return (
    <GlassCard
      onPress={() => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        onPress();
      }}
      accessibilityLabel={title}
    >
      <View style={styles.toolCard}>
        <View style={styles.toolIcon}>{icon}</View>
        <View style={styles.toolContent}>
          <Text className="text-white font-semibold text-base">{title}</Text>
          <Text style={{ color: COLORS.silver, fontSize: 13, marginTop: 4 }}>
            {description}
          </Text>
        </View>
        <ChevronRight size={18} color={COLORS.silver} />
      </View>
    </GlassCard>
  );
}

export default function ToolsScreen() {
  const router = useRouter();

  return (
    <View className="flex-1 bg-black">
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 32 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={{ gap: 12 }}>
          <ToolCard
            title="Implementation Timeline"
            description="When provisions come into force - phased rollout over 8-10 years"
            icon={<Calendar size={22} color={COLORS.gold} />}
            onPress={() => router.push('/timeline')}
          />

          <ToolCard
            title="Interactive Flowcharts"
            description="Visual guides for key processes and decision-making"
            icon={<GitBranch size={22} color={COLORS.gold} />}
            onPress={() => router.push('/flowchart')}
          />

          <ToolCard
            title="Bookmarks"
            description="Your saved sections, topics, and references"
            icon={<Bookmark size={22} color={COLORS.gold} />}
            onPress={() => router.push('/bookmarks')}
          />

          <ToolCard
            title="Training Courses"
            description="MCA/MHA/DOL training via Eventbrite"
            icon={
              <Image
                source={require('../../../public/neil-chambers.jpeg')}
                style={styles.profileIcon}
              />
            }
            onPress={() => router.push('/courses')}
          />

          <ToolCard
            title="External Links"
            description="Official resources, legislation, and guidance"
            icon={<ExternalLink size={22} color={COLORS.gold} />}
            onPress={() => router.push('/external-links')}
          />
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  toolIcon: {
    backgroundColor: 'rgba(168, 150, 115, 0.15)',
    borderRadius: 12,
    padding: 12,
    marginRight: 14,
  },
  toolContent: {
    flex: 1,
  },
  profileIcon: {
    width: 22,
    height: 22,
    borderRadius: 11,
  },
});

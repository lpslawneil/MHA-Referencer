import React from 'react';
import { View, Text, ScrollView, StyleSheet, Linking, Image, Pressable } from 'react-native';
import * as Haptics from 'expo-haptics';
import {
  ExternalLink,
  FileText,
  Scale,
  BookOpen,
  Building,
  Globe,
  ChevronRight,
} from 'lucide-react-native';
import type { LucideIcon } from 'lucide-react-native';
import { GlassCard } from '@/components/GlassCard';
import { COLORS } from '@/lib/colors';

interface ExternalLinkItem {
  id: string;
  title: string;
  description: string;
  url: string;
  icon: LucideIcon;
  category: string;
}

const EXTERNAL_LINKS: ExternalLinkItem[] = [
  // Legislation
  {
    id: 'mha-2025',
    title: 'Mental Health Act 2025',
    description: 'Full text of the 2025 Act on legislation.gov.uk',
    url: 'https://www.legislation.gov.uk/ukpga/2025/33/contents/enacted',
    icon: FileText,
    category: 'Legislation',
  },
  {
    id: 'mha-1983',
    title: 'Mental Health Act 1983 (as amended)',
    description: 'Current version of the 1983 Act with all amendments',
    url: 'https://www.legislation.gov.uk/ukpga/1983/20/contents',
    icon: FileText,
    category: 'Legislation',
  },
  {
    id: 'mca-2005',
    title: 'Mental Capacity Act 2005',
    description: 'Cross-referenced legislation on capacity and decision-making',
    url: 'https://www.legislation.gov.uk/ukpga/2005/9/contents',
    icon: FileText,
    category: 'Legislation',
  },
  {
    id: 'care-act',
    title: 'Care Act 2014',
    description: 'After-care and ordinary residence provisions',
    url: 'https://www.legislation.gov.uk/ukpga/2014/23/contents/enacted',
    icon: FileText,
    category: 'Legislation',
  },
  {
    id: 'sswb-wales',
    title: 'Social Services and Well-being (Wales) Act 2014',
    description: 'Welsh equivalent of the Care Act - social care framework for Wales',
    url: 'https://www.legislation.gov.uk/anaw/2014/4/contents',
    icon: FileText,
    category: 'Legislation',
  },
  {
    id: 'hra-1998',
    title: 'Human Rights Act 1998',
    description: 'Convention rights in domestic law',
    url: 'https://www.legislation.gov.uk/ukpga/1998/42/contents',
    icon: Scale,
    category: 'Legislation',
  },
  // Guidance
  {
    id: 'code-of-practice',
    title: 'Code of Practice (England)',
    description: 'Current statutory guidance for the MHA',
    url: 'https://www.gov.uk/government/publications/code-of-practice-mental-health-act-1983',
    icon: BookOpen,
    category: 'Guidance',
  },
  {
    id: 'wales-code',
    title: 'Code of Practice (Wales)',
    description: 'Welsh Ministers\' Code of Practice',
    url: 'https://www.gov.wales/mental-health-act-1983-code-practice',
    icon: BookOpen,
    category: 'Guidance',
  },
  {
    id: 'reference-guide',
    title: 'MHA 1983 Reference Guide',
    description: 'Detailed reference guide to the Mental Health Act 1983',
    url: 'https://www.gov.uk/government/publications/mental-health-act-1983-reference-guide',
    icon: BookOpen,
    category: 'Guidance',
  },
  // Organizations
  {
    id: 'cqc',
    title: 'Care Quality Commission',
    description: 'Mental Health Act monitoring reports',
    url: 'https://www.cqc.org.uk/publications/monitoring-mental-health-act',
    icon: Building,
    category: 'Organizations',
  },
  {
    id: 'mhla',
    title: 'Mental Health Lawyers Association',
    description: 'Professional body for MHA practitioners',
    url: 'https://www.mhla.co.uk/',
    icon: Scale,
    category: 'Organizations',
  },
  // Case Law
  {
    id: 'bailii',
    title: 'BAILII',
    description: 'Free case law database for UK courts',
    url: 'https://www.bailii.org/',
    icon: Globe,
    category: 'Case Law',
  },
];

const CATEGORIES = ['Legislation', 'Guidance', 'Organizations', 'Case Law'];

interface LinkCardProps {
  item: ExternalLinkItem;
}

function LinkCard({ item }: LinkCardProps) {
  const Icon = item.icon;

  const handlePress = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      await Linking.openURL(item.url);
    } catch (error) {
      console.error('Failed to open URL:', error);
    }
  };

  return (
    <GlassCard
      onPress={handlePress}
      accessibilityLabel={`${item.title} - opens external link`}
      accessibilityHint="Tap to open in browser"
    >
      <View style={styles.linkCard}>
        <View style={styles.iconContainer}>
          <Icon size={18} color={COLORS.gold} />
        </View>
        <View className="flex-1">
          <Text className="text-white font-semibold text-sm">{item.title}</Text>
          <Text style={{ color: COLORS.silver, fontSize: 12, marginTop: 2 }} numberOfLines={2}>
            {item.description}
          </Text>
        </View>
        <ExternalLink size={16} color={COLORS.silverDark} />
      </View>
    </GlassCard>
  );
}

export default function ExternalLinksScreen() {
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
            source={{ uri: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80' }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          <View style={styles.headerContent}>
            <Text className="text-white font-bold text-xl mb-1">External Links</Text>
            <Text style={{ color: COLORS.silver, fontSize: 13 }}>
              Official resources and legislation
            </Text>
          </View>
        </View>

        {/* Info */}
        <GlassCard>
          <View style={{ padding: 14 }}>
            <View className="flex-row items-center mb-2">
              <ExternalLink size={16} color={COLORS.gold} />
              <Text style={{ color: COLORS.gold, fontWeight: '600', fontSize: 13, marginLeft: 8 }}>
                External Resources
              </Text>
            </View>
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }}>
              Links open in your browser. Always verify information against the official legislation.
            </Text>
          </View>
        </GlassCard>

        {/* Links by Category */}
        {CATEGORIES.map((category) => {
          const categoryLinks = EXTERNAL_LINKS.filter((l) => l.category === category);
          if (categoryLinks.length === 0) return null;

          return (
            <View key={category} style={{ marginTop: 24 }}>
              <Text className="text-white font-semibold text-base mb-3">{category}</Text>
              <View style={{ gap: 10 }}>
                {categoryLinks.map((link) => (
                  <LinkCard key={link.id} item={link} />
                ))}
              </View>
            </View>
          );
        })}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    height: 120,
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
  linkCard: {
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
});

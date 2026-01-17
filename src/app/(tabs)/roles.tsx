import React from 'react';
import { View, Text, ScrollView, StyleSheet, Pressable, Image } from 'react-native';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { ChevronRight, Check, X } from 'lucide-react-native';
import { GlassCard } from '@/components/GlassCard';
import { Disclaimer } from '@/components/Disclaimer';
import { COLORS } from '@/lib/colors';
import { ROLES, type Role } from '@/data/roles';
import { useRoleFilterStore } from '@/lib/state/role-filter-store';

interface RoleCardProps {
  role: Role;
  isSelected: boolean;
  onPress: () => void;
}

function RoleCard({ role, isSelected, onPress }: RoleCardProps) {
  const Icon = role.icon;

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    onPress();
  };

  return (
    <GlassCard
      onPress={handlePress}
      highlighted={isSelected}
      accessibilityLabel={`${role.title}${isSelected ? ' - Selected' : ''}`}
      accessibilityHint="Tap to select this role for filtering"
    >
      <View style={{ padding: 16 }}>
        <View className="flex-row items-start">
          <View style={[styles.iconContainer, isSelected && styles.iconContainerSelected]}>
            <Icon size={24} color={isSelected ? COLORS.gold : COLORS.silver} />
          </View>
          <View className="flex-1">
            <View className="flex-row items-center justify-between mb-1">
              <Text className="text-white font-semibold text-base flex-1">{role.title}</Text>
              {isSelected && (
                <View style={styles.selectedBadge}>
                  <Check size={14} color={COLORS.gold} />
                </View>
              )}
            </View>
            <Text style={{ color: COLORS.silver, fontSize: 12, lineHeight: 18 }} numberOfLines={2}>
              {role.description}
            </Text>
          </View>
        </View>
      </View>
    </GlassCard>
  );
}

export default function RolesScreen() {
  const router = useRouter();
  const selectedRoleId = useRoleFilterStore((s) => s.selectedRoleId);
  const setSelectedRole = useRoleFilterStore((s) => s.setSelectedRole);

  const handleRolePress = (role: Role) => {
    if (selectedRoleId === role.id) {
      // Deselect if already selected
      setSelectedRole(null);
    } else {
      setSelectedRole(role.id);
    }
  };

  const handleClearFilter = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedRole(null);
  };

  const selectedRole = ROLES.find((r) => r.id === selectedRoleId);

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
            source={{ uri: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=800&q=80' }}
            style={styles.image}
            resizeMode="cover"
          />
          <View style={styles.imageOverlay} />
          <View style={styles.headerContent}>
            <Text className="text-white font-bold text-xl mb-1">Filter by Role</Text>
            <Text style={{ color: COLORS.silver, fontSize: 13 }}>
              See changes relevant to your profession
            </Text>
          </View>
        </View>

        {/* Active Filter Banner */}
        {selectedRole && (
          <View style={styles.activeFilterBanner}>
            <View className="flex-row items-center flex-1">
              <View style={styles.activeIcon}>
                <selectedRole.icon size={16} color={COLORS.gold} />
              </View>
              <View className="flex-1">
                <Text style={{ color: COLORS.silverDark, fontSize: 10, textTransform: 'uppercase' }}>
                  Filtering as
                </Text>
                <Text className="text-white font-semibold text-sm">{selectedRole.shortTitle}</Text>
              </View>
            </View>
            <Pressable
              onPress={handleClearFilter}
              style={styles.clearButton}
              accessibilityLabel="Clear filter"
              accessibilityRole="button"
            >
              <X size={16} color={COLORS.silver} />
              <Text style={{ color: COLORS.silver, fontSize: 12, marginLeft: 4 }}>Clear</Text>
            </Pressable>
          </View>
        )}

        {/* Intro */}
        <Text style={{ color: COLORS.silver, fontSize: 14, lineHeight: 20, marginBottom: 20 }}>
          Select your role to see only the changes and topics most relevant to you.
        </Text>

        {/* Role Cards */}
        <View style={{ gap: 12 }}>
          {ROLES.map((role) => (
            <RoleCard
              key={role.id}
              role={role}
              isSelected={selectedRoleId === role.id}
              onPress={() => handleRolePress(role)}
            />
          ))}
        </View>

        {/* View Filtered Content */}
        {selectedRole && (
          <View style={{ marginTop: 24, gap: 12 }}>
            <GlassCard
              highlighted
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push('/(tabs)/changes');
              }}
              accessibilityLabel="View filtered changes"
            >
              <View style={styles.ctaCard}>
                <View className="flex-1">
                  <Text className="text-white font-semibold text-base">
                    View {selectedRole.relevantChangeIds.length} Relevant Changes
                  </Text>
                  <Text style={{ color: COLORS.silver, fontSize: 12, marginTop: 2 }}>
                    Filtered for {selectedRole.shortTitle}
                  </Text>
                </View>
                <ChevronRight size={20} color={COLORS.gold} />
              </View>
            </GlassCard>

            <GlassCard
              onPress={() => {
                Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                router.push('/(tabs)/topics');
              }}
              accessibilityLabel="View filtered topics"
            >
              <View style={styles.ctaCard}>
                <View className="flex-1">
                  <Text className="text-white font-semibold text-base">
                    View {selectedRole.relevantTopicIds.length} Relevant Topics
                  </Text>
                  <Text style={{ color: COLORS.silver, fontSize: 12, marginTop: 2 }}>
                    Key areas for {selectedRole.shortTitle}
                  </Text>
                </View>
                <ChevronRight size={20} color={COLORS.silver} />
              </View>
            </GlassCard>
          </View>
        )}

        {/* Disclaimer */}
        <View style={{ marginTop: 24 }}>
          <Disclaimer />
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
  iconContainer: {
    backgroundColor: 'rgba(192, 192, 192, 0.15)',
    borderRadius: 12,
    padding: 12,
    marginRight: 14,
  },
  iconContainerSelected: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
  },
  selectedBadge: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
    borderRadius: 12,
    padding: 4,
  },
  activeFilterBanner: {
    backgroundColor: 'rgba(168, 150, 115, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(168, 150, 115, 0.3)',
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  activeIcon: {
    backgroundColor: 'rgba(168, 150, 115, 0.2)',
    borderRadius: 8,
    padding: 8,
    marginRight: 12,
  },
  clearButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  ctaCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
});

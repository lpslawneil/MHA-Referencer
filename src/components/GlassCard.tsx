import React from 'react';
import { View, StyleSheet, ViewStyle, Pressable } from 'react-native';
import { BlurView } from 'expo-blur';
import { LinearGradient } from 'expo-linear-gradient';
import * as Haptics from 'expo-haptics';
import { COLORS } from '@/lib/colors';

interface GlassCardProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  highlighted?: boolean;
  intensity?: 'light' | 'medium' | 'strong';
  accessibilityLabel?: string;
  accessibilityHint?: string;
  accessibilityRole?: 'button' | 'link' | 'none';
}

export function GlassCard({
  children,
  style,
  onPress,
  highlighted = false,
  intensity = 'medium',
  accessibilityLabel,
  accessibilityHint,
  accessibilityRole = 'button',
}: GlassCardProps) {
  const blurIntensity = intensity === 'light' ? 15 : intensity === 'medium' ? 20 : 30;

  const handlePress = () => {
    if (onPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  const content = (
    <View style={[styles.container, highlighted && styles.highlighted, style]}>
      <BlurView
        intensity={blurIntensity}
        tint="dark"
        style={StyleSheet.absoluteFill}
        experimentalBlurMethod="dimezisBlurView"
      />
      <LinearGradient
        colors={highlighted ? [...COLORS.glass.gradientGold] : [...COLORS.glass.gradientDefault]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.topEdge, highlighted && styles.topEdgeHighlighted]} />
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityRole={accessibilityRole}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

interface GlassAccordionProps {
  children: React.ReactNode;
  style?: ViewStyle;
  onPress?: () => void;
  expanded?: boolean;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  /** Visual hierarchy level - 'parent' for main sections, 'child' for nested items */
  level?: 'parent' | 'child';
}

export function GlassAccordion({
  children,
  style,
  onPress,
  expanded = false,
  accessibilityLabel,
  accessibilityHint,
  level = 'parent',
}: GlassAccordionProps) {
  const handlePress = () => {
    if (onPress) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress();
    }
  };

  const isParent = level === 'parent';

  // Child items use simpler, more subtle styling
  const content = isParent ? (
    <View style={[styles.accordion, expanded && styles.accordionExpanded, style]}>
      <BlurView
        intensity={expanded ? 30 : 20}
        tint="dark"
        style={StyleSheet.absoluteFill}
        experimentalBlurMethod="dimezisBlurView"
      />
      <LinearGradient
        key={expanded ? 'gold' : 'default'}
        colors={expanded ? [...COLORS.glass.gradientGold] : [...COLORS.glass.gradientDefault]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View style={[styles.topEdge, expanded && styles.topEdgeHighlighted]} />
      {/* Left accent bar for parent items */}
      <View style={[styles.parentAccent, expanded && styles.parentAccentExpanded]} />
      {children}
    </View>
  ) : (
    <View style={[styles.childAccordion, expanded && styles.childAccordionExpanded, style]}>
      {/* Simpler styling for child items - no blur, subtle background */}
      <View style={[styles.childIndicator, expanded && styles.childIndicatorExpanded]} />
      {children}
    </View>
  );

  if (onPress) {
    return (
      <Pressable
        onPress={handlePress}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint={accessibilityHint}
        accessibilityRole="button"
        accessibilityState={{ expanded }}
      >
        {content}
      </Pressable>
    );
  }

  return content;
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.glass.background,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
  },
  highlighted: {
    borderColor: COLORS.glass.borderExpanded,
  },
  // Parent accordion - prominent with glass effect
  accordion: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: COLORS.glass.background,
    borderWidth: 1,
    borderColor: COLORS.glass.border,
  },
  accordionExpanded: {
    borderColor: COLORS.glass.borderExpanded,
  },
  topEdge: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: COLORS.glass.topEdge,
  },
  topEdgeHighlighted: {
    backgroundColor: COLORS.glass.topEdgeGold,
  },
  // Left accent bar for parent items
  parentAccent: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    width: 3,
    backgroundColor: COLORS.silverDark,
    opacity: 0.5,
  },
  parentAccentExpanded: {
    backgroundColor: COLORS.gold,
    opacity: 1,
  },
  // Child accordion - simpler, subtle styling
  childAccordion: {
    borderRadius: 8,
    overflow: 'hidden',
    backgroundColor: 'rgba(255, 255, 255, 0.03)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.05)',
    borderLeftWidth: 2,
    borderLeftColor: 'rgba(255, 255, 255, 0.1)',
  },
  childAccordionExpanded: {
    backgroundColor: 'rgba(168, 150, 115, 0.05)',
    borderLeftColor: COLORS.gold,
  },
  // Small dot indicator for child items
  childIndicator: {
    position: 'absolute',
    left: 8,
    top: 18,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: COLORS.silverDark,
  },
  childIndicatorExpanded: {
    backgroundColor: COLORS.gold,
  },
});

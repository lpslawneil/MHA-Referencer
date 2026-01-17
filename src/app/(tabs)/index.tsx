import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, Pressable, Image, StyleSheet, Linking } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { useVideoPlayer, VideoView } from 'expo-video';
import Animated, { useSharedValue, useAnimatedStyle, withTiming } from 'react-native-reanimated';
import {
  RefreshCw,
  FileText,
  Users,
  Brain,
  ClipboardList,
  Scale,
  ChevronRight,
  AlertCircle,
  Calendar,
  Bookmark,
  GitBranch,
  ExternalLink,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react-native';
import { GlassCard } from '@/components/GlassCard';
import { Disclaimer } from '@/components/Disclaimer';
import { COLORS } from '@/lib/colors';

interface QuickLinkCardProps {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  onPress: () => void;
  accessibilityLabel: string;
}

function QuickLinkCard({ title, subtitle, icon, onPress, accessibilityLabel }: QuickLinkCardProps) {
  return (
    <View className="flex-1 min-w-[45%]">
      <GlassCard
        onPress={onPress}
        accessibilityLabel={accessibilityLabel}
        accessibilityHint="Tap to view details"
      >
        <View style={{ padding: 16 }}>
          <View className="mb-3">{icon}</View>
          <Text className="text-white font-semibold text-base mb-1">{title}</Text>
          <Text style={{ color: COLORS.silver }} className="text-xs">{subtitle}</Text>
        </View>
      </GlassCard>
    </View>
  );
}

interface StatusBadgeProps {
  status: 'active' | 'coming' | 'pending';
  label: string;
}

function StatusBadge({ status, label }: StatusBadgeProps) {
  const colors = {
    active: { bg: '#A8967320', border: COLORS.gold, text: COLORS.gold },
    coming: { bg: '#C0C0C020', border: COLORS.silver, text: COLORS.silver },
    pending: { bg: '#4A4A4A20', border: '#4A4A4A', text: COLORS.silverDark },
  };

  const c = colors[status];

  return (
    <View
      style={{
        backgroundColor: c.bg,
        borderColor: c.border,
        borderWidth: 1,
        borderRadius: 6,
        paddingHorizontal: 10,
        paddingVertical: 4,
      }}
      accessibilityLabel={label}
    >
      <Text style={{ color: c.text, fontSize: 11, fontWeight: '600' }}>{label}</Text>
    </View>
  );
}

// Video source - use require for local assets
const videoSource = require('../../../public/app-intro.mp4');

export default function HomeScreen() {
  const router = useRouter();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const controlsOpacity = useSharedValue(1);

  const player = useVideoPlayer(videoSource, (player) => {
    player.loop = false;
    player.muted = false;
  });

  // Animate controls visibility based on playing state
  useEffect(() => {
    controlsOpacity.value = withTiming(isPlaying ? 0 : 1, { duration: 300 });
  }, [isPlaying]);

  const animatedControlsStyle = useAnimatedStyle(() => ({
    opacity: controlsOpacity.value,
    pointerEvents: controlsOpacity.value === 0 ? 'none' : 'auto',
  }));

  const togglePlayback = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    if (isPlaying) {
      player.pause();
    } else {
      player.play();
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    player.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  const handleTopicPress = (topicId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push({
      pathname: '/topic-detail',
      params: { id: topicId },
    });
  };

  return (
    <View className="flex-1 bg-black">
      <SafeAreaView className="flex-1" edges={['top']}>
        <ScrollView
          className="flex-1"
          contentContainerStyle={{ paddingBottom: 32 }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header with Logo */}
          <View className="flex-row items-start pt-4 pb-2 px-4">
            <Image
              source={require('../../../assets/logo.png')}
              style={{ width: 50, height: 50, marginRight: 12 }}
              resizeMode="contain"
              accessibilityLabel="LPS Law Logo"
              accessibilityRole="image"
            />
            <View className="flex-1">
              <Text className="text-white font-bold text-xl">Mental Health Act</Text>
              <Text className="text-white font-bold text-xl">1983-2025 Referencer</Text>
            </View>
          </View>

          {/* Introduction Video */}
          <View className="mx-4 mb-6">
            <Text className="text-white font-semibold text-lg mb-3">Introduction</Text>
            <GlassCard>
              <View style={{ padding: 12 }}>
                <Pressable onPress={togglePlayback} style={styles.videoContainer}>
                  <VideoView
                    player={player}
                    style={styles.video}
                    contentFit="contain"
                    nativeControls={false}
                  />
                  {/* Custom overlay controls - fade out when playing */}
                  <Animated.View style={[styles.videoOverlay, animatedControlsStyle]}>
                    <View style={styles.videoControls}>
                      <View
                        style={styles.controlButton}
                        accessibilityLabel={isPlaying ? 'Pause video' : 'Play video'}
                      >
                        <Play size={24} color="#FFFFFF" />
                      </View>
                      <Pressable
                        onPress={(e) => {
                          e.stopPropagation?.();
                          toggleMute();
                        }}
                        style={styles.controlButton}
                        accessibilityLabel={isMuted ? 'Unmute video' : 'Mute video'}
                      >
                        {isMuted ? (
                          <VolumeX size={20} color="#FFFFFF" />
                        ) : (
                          <Volume2 size={20} color="#FFFFFF" />
                        )}
                      </Pressable>
                    </View>
                  </Animated.View>
                </Pressable>
                <Animated.Text style={[{ color: COLORS.silver, fontSize: 12, marginTop: 10, textAlign: 'center' }, animatedControlsStyle]}>
                  Tap to play the introduction video
                </Animated.Text>
              </View>
            </GlassCard>
          </View>

          {/* Implementation Status Banner */}
          <View className="mx-4 mb-6">
            <GlassCard highlighted>
              <View style={{ padding: 16 }}>
                <View className="flex-row items-center mb-3">
                  <AlertCircle size={18} color={COLORS.gold} />
                  <Text style={{ color: COLORS.gold }} className="font-semibold text-sm ml-2">
                    Implementation Status
                  </Text>
                </View>
                <Text className="text-white text-xs leading-5 mb-3">
                  The Mental Health Act 2025 received Royal Assent on 18 December 2025 and will amend the MHA 1983. Most amendments will not come into force for some time because there will be a phased implementation over the next 8-10 years.
                </Text>
                <View className="flex-row flex-wrap" style={{ gap: 8 }}>
                  <StatusBadge status="active" label="Royal Assent: 18 Dec 2025" />
                  <StatusBadge status="coming" label="Next: Conditional Discharge (Feb 2026)" />
                </View>
              </View>
            </GlassCard>
          </View>

          {/* Quick Links Section */}
          <View className="px-4 mb-6">
            <Text className="text-white font-semibold text-lg mb-4">Quick Access</Text>
            <View className="flex-row flex-wrap" style={{ gap: 12 }}>
              <QuickLinkCard
                title="What's Changing"
                subtitle="1983 vs 2025 comparisons"
                icon={<RefreshCw size={24} color={COLORS.gold} />}
                onPress={() => router.push('/changes-standalone')}
                accessibilityLabel="What's Changing - View 1983 vs 2025 comparisons"
              />
              <QuickLinkCard
                title="Sections"
                subtitle="Browse the MHA 1983 sections"
                icon={<FileText size={24} color={COLORS.gold} />}
                onPress={() => router.push('/sections-standalone')}
                accessibilityLabel="Sections - Browse the MHA 1983 sections"
              />
              <QuickLinkCard
                title="Nominated Person"
                subtitle="Replaces nearest relative"
                icon={<Users size={24} color={COLORS.gold} />}
                onPress={() => handleTopicPress('nominated-person')}
                accessibilityLabel="Nominated Person - View topic details"
              />
              <QuickLinkCard
                title="Autism & LD"
                subtitle="S3 exclusion & CTRs"
                icon={<Brain size={24} color={COLORS.gold} />}
                onPress={() => handleTopicPress('autism-ld')}
                accessibilityLabel="Autism and Learning Disability - View topic details"
              />
            </View>
          </View>

          {/* Tools Section */}
          <View className="px-4 mb-6">
            <Text className="text-white font-semibold text-lg mb-4">Tools</Text>
            <View style={{ gap: 12 }}>
              <GlassCard
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push('/timeline');
                }}
                accessibilityLabel="Implementation Timeline"
              >
                <View style={styles.toolCard}>
                  <View style={styles.toolIcon}>
                    <Calendar size={20} color={COLORS.gold} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-semibold text-sm">Implementation Timeline</Text>
                    <Text style={{ color: COLORS.silver, fontSize: 12, marginTop: 2 }}>
                      When provisions come into force
                    </Text>
                  </View>
                  <ChevronRight size={18} color={COLORS.silver} />
                </View>
              </GlassCard>

              <GlassCard
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push('/flowchart');
                }}
                accessibilityLabel="Interactive Flowcharts"
              >
                <View style={styles.toolCard}>
                  <View style={styles.toolIcon}>
                    <GitBranch size={20} color={COLORS.gold} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-semibold text-sm">Interactive Flowcharts</Text>
                    <Text style={{ color: COLORS.silver, fontSize: 12, marginTop: 2 }}>
                      Visual guides for key processes
                    </Text>
                  </View>
                  <ChevronRight size={18} color={COLORS.silver} />
                </View>
              </GlassCard>

              <GlassCard
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push('/bookmarks');
                }}
                accessibilityLabel="Bookmarks"
              >
                <View style={styles.toolCard}>
                  <View style={styles.toolIcon}>
                    <Bookmark size={20} color={COLORS.gold} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-semibold text-sm">Bookmarks</Text>
                    <Text style={{ color: COLORS.silver, fontSize: 12, marginTop: 2 }}>
                      Your saved items
                    </Text>
                  </View>
                  <ChevronRight size={18} color={COLORS.silver} />
                </View>
              </GlassCard>

              <GlassCard
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  router.push('/external-links');
                }}
                accessibilityLabel="External Links"
              >
                <View style={styles.toolCard}>
                  <View style={styles.toolIcon}>
                    <ExternalLink size={20} color={COLORS.gold} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-white font-semibold text-sm">External Links</Text>
                    <Text style={{ color: COLORS.silver, fontSize: 12, marginTop: 2 }}>
                      Official resources and legislation
                    </Text>
                  </View>
                  <ChevronRight size={18} color={COLORS.silver} />
                </View>
              </GlassCard>
            </View>
          </View>

          {/* Principles Preview */}
          <View className="px-4 mb-6">
            <Text className="text-white font-semibold text-lg mb-4">Statutory Principles</Text>
            <GlassCard>
              <View style={{ padding: 16, gap: 12 }}>
                <PrincipleItem icon={<Scale size={16} color={COLORS.gold} />} title="Choice & Autonomy" />
                <PrincipleItem
                  icon={<ClipboardList size={16} color={COLORS.gold} />}
                  title="Least Restriction"
                />
                <PrincipleItem
                  icon={<ClipboardList size={16} color={COLORS.gold} />}
                  title="Therapeutic Benefit"
                />
                <PrincipleItem icon={<Users size={16} color={COLORS.gold} />} title="Person as Individual" />
              </View>
            </GlassCard>
          </View>

          {/* Author Section */}
          <View className="px-4 mb-6">
            <Text style={{ color: COLORS.silver, fontSize: 13, textAlign: 'center', marginBottom: 12 }}>
              Written by
            </Text>
            <GlassCard>
              <View style={{ padding: 16 }}>
                <View className="flex-row items-center mb-4">
                  <View style={styles.authorImageContainer}>
                    <Image
                      source={require('../../../assets/neil-chambers.jpeg')}
                      style={styles.authorImage}
                      accessibilityLabel="Neil Allen"
                    />
                  </View>
                  <View className="ml-4 flex-1">
                    <Text className="text-white font-bold text-lg">Neil Allen</Text>
                    <Text style={{ color: COLORS.silver, fontSize: 13 }}>Barrister, 39 Essex Chambers</Text>
                  </View>
                </View>
                <Pressable
                  onPress={() => {
                    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                    Linking.openURL('https://www.39essex.com');
                  }}
                  style={styles.websiteButton}
                  accessibilityLabel="Visit 39 Essex Chambers website"
                  accessibilityRole="link"
                >
                  <ExternalLink size={16} color={COLORS.gold} />
                  <Text style={{ color: COLORS.gold, fontSize: 14, marginLeft: 8 }}>www.39essex.com</Text>
                </Pressable>
              </View>
            </GlassCard>
          </View>

          {/* Disclaimer */}
          <View className="px-4 mb-6">
            <Disclaimer />
          </View>
        </ScrollView>
      </SafeAreaView>
    </View>
  );
}

interface ChangePreviewCardProps {
  title: string;
  description: string;
  status: 'active' | 'coming' | 'pending';
}

function ChangePreviewCard({ title, description, status }: ChangePreviewCardProps) {
  const statusLabels = {
    active: 'In Force',
    coming: 'Coming Soon',
    pending: 'Not Yet In Force',
  };

  return (
    <GlassCard accessibilityLabel={`${title} - ${statusLabels[status]}`}>
      <View style={{ padding: 14 }}>
        <View className="flex-row justify-between items-start mb-2">
          <Text className="text-white font-semibold text-sm flex-1 mr-2">{title}</Text>
          <StatusBadge status={status} label={statusLabels[status]} />
        </View>
        <Text style={{ color: COLORS.silver }} className="text-xs">{description}</Text>
      </View>
    </GlassCard>
  );
}

interface PrincipleItemProps {
  icon: React.ReactNode;
  title: string;
}

function PrincipleItem({ icon, title }: PrincipleItemProps) {
  return (
    <View className="flex-row items-center" accessibilityLabel={title}>
      {icon}
      <Text style={{ color: COLORS.silver }} className="ml-3 text-sm">{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  videoContainer: {
    width: '100%',
    aspectRatio: 16 / 9,
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#000000',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  videoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 12,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
  },
  videoControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 20,
  },
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(168, 150, 115, 0.6)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toolCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
  },
  toolIcon: {
    backgroundColor: 'rgba(168, 150, 115, 0.15)',
    borderRadius: 10,
    padding: 10,
    marginRight: 12,
  },
  authorImageContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: 'rgba(255, 255, 255, 0.1)',
  },
  authorImage: {
    width: 70,
    height: 140,
    marginTop: -5,
  },
  websiteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(168, 150, 115, 0.15)',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
});

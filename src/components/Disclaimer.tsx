import React from 'react';
import { View, Text } from 'react-native';
import { Info } from 'lucide-react-native';
import { GlassCard } from './GlassCard';
import { COLORS } from '@/lib/colors';

export function Disclaimer() {
  return (
    <GlassCard>
      <View style={{ padding: 16, flexDirection: 'row', alignItems: 'flex-start' }}>
        <Info size={18} color={COLORS.silver} style={{ marginRight: 12, marginTop: 2 }} />
        <Text style={{ color: COLORS.silver, fontSize: 13, lineHeight: 20, flex: 1 }}>
          This app provides legal information to help you understand the forthcoming changes. It is not legal advice and no liability is accepted for reliance upon it.
        </Text>
      </View>
    </GlassCard>
  );
}

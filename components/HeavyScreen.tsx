import { useIsFocused } from 'expo-router';
import type { ReactNode } from 'react';
import { ScrollView, Text } from 'react-native';

const PARAGRAPH =
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

const PARAGRAPHS = Array.from({ length: 400 }, (_, i) => `${i + 1}. ${PARAGRAPH}`);

export function HeavyScreen({ title, children }: { title: string; children?: ReactNode }) {
  const isFocused = useIsFocused();

  // Mount only while focused so every tab switch does a real render, like a data-heavy screen.
  if (!isFocused) return null;

  return (
    <ScrollView contentInsetAdjustmentBehavior="automatic" contentContainerStyle={{ padding: 16, gap: 12 }}>
      <Text style={{ fontSize: 28, fontWeight: '700' }}>{title}</Text>
      {children}
      {PARAGRAPHS.map((text) => (
        <Text key={text}>{text}</Text>
      ))}
    </ScrollView>
  );
}

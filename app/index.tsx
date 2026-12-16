import * as Haptics from 'expo-haptics';
import { Button } from 'react-native';

import { HeavyScreen } from '../components/HeavyScreen';

function hapticThenBlock() {
  void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  const end = Date.now() + 1000;
  while (Date.now() < end) {
    // Busy-wait to keep the JS thread occupied.
  }
}

export default function Home() {
  return (
    <HeavyScreen title="Home">
      <Button title="Haptic, then 1 s of JS work" onPress={hapticThenBlock} />
    </HeavyScreen>
  );
}

# expo-haptics 58: iOS haptic delayed until the JS thread is free

On iOS with expo-haptics 58, `Haptics.impactAsync` only fires after the JS thread finishes the work in the same turn. With expo-haptics 57.0.3 it fires immediately.

This app shows it two ways:

- **Tab bar.** The `NativeTabs` layout (`app/_layout.tsx`) calls `Haptics.impactAsync(Heavy)` from the `tabPress` screen listener. Each tab renders 400 paragraphs and mounts only while focused, so every switch does a real render.
- **Button.** The Home tab has a "Haptic, then 1 s of JS work" button that calls `Haptics.impactAsync(Heavy)` and then busy-waits 1000 ms on the JS thread. This is the deterministic version.

## Run it

Haptics need a physical iPhone; the simulator has none.

```sh
npm install
npx expo run:ios --device
```

## Expected vs actual

| | Expected (expo-haptics 57.0.3) | Actual (expo-haptics 58.0.8) |
| --- | --- | --- |
| Tap a tab | Haptic on the tap | Haptic after the new tab has rendered |
| Tap the button | Haptic on the tap | Haptic about 1 s after the tap |

## Compare with expo-haptics 57.0.3

```sh
npm install expo-haptics@57.0.3
npx expo run:ios --device
```

A rebuild is needed because expo-haptics is a native module.

## Versions

expo 58.1.4, expo-router 58.1.1, expo-haptics 58.0.8, react-native 0.88.2, react-native-screens 4.31.0.

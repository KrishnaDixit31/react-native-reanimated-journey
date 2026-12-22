# React Native Reanimated - Learning Journey

![Expo](https://img.shields.io/badge/Expo-SDK%2057-000020?logo=expo&logoColor=white)
![React Native](https://img.shields.io/badge/React%20Native-0.86.3-61DAFB?logo=react&logoColor=0B1F33)
![Reanimated](https://img.shields.io/badge/Reanimated-4.5.1-FF4154)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

> A hands-on learning repository for mastering **React Native Reanimated 4**, **Reanimated Worklets**, **Gestures**, **CSS transitions/animations**, and **frame-based game logic** using Expo Router.

This repository documents a complete learning journey—from the first shared value and spring animation to UI-thread reactions and a playable falling-obstacle game.

---

## Highlights

- 21 structured lectures covering fundamentals to advanced animation APIs
- Hands-on examples for shared values, animated styles, props, gestures, transitions, and keyframes
- JS Thread, UI Thread, and Worklet execution model explained with practical notes
- CSS-style animations and pseudo selectors demonstrated in React Native
- A complete **Polarity Rain Game** built using gestures, physics, collision detection, and frame callbacks
- Detailed Hinglish learning notes for revision and interview preparation
- Expo SDK 57 and Expo Router-based mobile-first setup

---

## What This Repository Covers

### Core Reanimated Concepts

- `useSharedValue`
- `useAnimatedStyle`
- `useAnimatedProps`
- `useAnimatedRef`
- `useDerivedValue`
- `createAnimatedComponent`
- `cancelAnimation`
- `withTiming`
- `withSpring`
- `withDecay`
- `withRepeat`
- `withSequence`
- `withDelay`
- `interpolate`
- `interpolateColor`
- `Extrapolation`
- `clamp`

### Advanced Animation Concepts

- UI Thread and JS Thread execution
- Worklets and scheduling work from the UI Thread
- Pan gestures and gesture lifecycle
- Frame-based animation with `useFrameCallback`
- Shared value observations with `useAnimatedReaction`
- Layout measurement with `measure`
- React Native bridging using `runOnJS` and `scheduleOnRN`
- Entering and exiting animations
- Keyframe animations
- CSS transition callbacks
- Animation play and pause states

### CSS-style Transitions

- `transitionProperty`
- `transitionDuration`
- `transitionDelay`
- `transitionTimingFunction`
- `transitionBehavior`
- Pseudo selectors such as `:hover`, `:active`, `:active-deepest`, `:focus`, and `:focus-within`
- Combining selectors and animating SVG components

---

## Project

### Polarity Rain Game

The final project is a mobile game that combines the concepts learned throughout the lectures.

**Player controls**

- Drag the player horizontally using a pan gesture
- Apply momentum and bounds using `withDecay`
- Pause, resume, and reset the game

**Game engine**

- Gravity and velocity-based obstacle movement
- Delta-time physics for consistent frame updates
- Real-time obstacle/player collision detection
- Layout measurement on the UI Thread
- Dynamic obstacle positions and score updates
- Continuous game loop powered by `useFrameCallback`

**Location**

- [src/projects/Polarity-Rain-Game/game.jsx](src/projects/Polarity-Rain-Game/game.jsx)
- [src/projects/Polarity-Rain-Game/obs.jsx](src/projects/Polarity-Rain-Game/obs.jsx)

---

## Lecture Index

| Lecture | Topic | Key Learning |
|---|---|---|
| [01](src/lectures/lec-1) | Shared Values and Basic Animation | `Animated.View`, `useSharedValue`, `withSpring` |
| [02](src/lectures/lec-2) | Styles and Animated Props | `useAnimatedStyle`, `useAnimatedProps`, `createAnimatedComponent` |
| [03](src/lectures/lec-3) | Timing and Spring Customization | Timing curves, easing, spring configuration |
| [04](src/lectures/lec-4) | Animation Modifiers | `withRepeat`, `withSequence`, `withDelay` |
| [05](src/lectures/lec-5) | Gesture Handling | Pan gestures, gesture lifecycle, `withDecay`, layout |
| [06](src/lectures/lec-6) | Threads and Worklets | JS/UI threads and worklet execution |
| [07](src/lectures/lec-7) | Transition Property | Property selection and transition targets |
| [08](src/lectures/lec-8) | Transition Duration | Timing single and multiple properties |
| [09](src/lectures/lec-9) | Transition Delay | Positive, negative, and staggered delays |
| [10](src/lectures/lec-10) | Timing Functions | Linear, cubic bezier, and stepped functions |
| [11](src/lectures/lec-11) | Transition Behavior | Continuous and discrete property behavior |
| [12](src/lectures/lec-12) | Pseudo Selectors and SVG | Hover, active, focus, combined selectors, SVG animation |
| [13](src/lectures/lec-13) | Transition Callbacks | Transition run, start, end, and cancel lifecycle |
| [14](src/lectures/lec-14) | CSS Animations | Key properties and repeating pulse animations |
| [15](src/lectures/lec-15) | Animation Play State | Running and paused CSS animations |
| [16](src/lectures/lec-16) | Core APIs and Animation Control | Reanimated hooks, refs, cancellation, text animation |
| [17](src/lectures/lec-17) | Entering and Exiting Presets | Fade, bounce, flip, slide, zoom, and modifiers |
| [18](src/lectures/lec-18) | Keyframe Animations | Entering/exiting keyframes and state control |
| [19](src/lectures/lec-19) | Interpolation | Numeric/color interpolation, clamping, extrapolation |
| [20](src/lectures/lec-20) | Animated Reaction and Measurement | `useAnimatedReaction`, `measure`, `runOnJS` |
| [21](src/lectures/lec-21) | Frame Callbacks | Frame timing, FPS-independent physics, UI-thread loops |

Every lecture directory contains a `notes.md` file with concepts, code examples, revision points, and common mistakes.

---

## Learning Journey

The repository follows a progressive learning path:

1. **Started with the basics** - Animated components and shared values
2. **Controlled visuals** - Animated styles, props, timing, and spring curves
3. **Added composition** - Repeat, sequence, and delay modifiers
4. **Introduced gestures** - Pan handling, lifecycle callbacks, decay, and layout
5. **Learned the runtime model** - JS Thread, UI Thread, worklets, and threading rules
6. **Explored CSS APIs** - Properties, durations, delays, timing functions, behavior, and selectors
7. **Managed animation lifecycle** - Callbacks, play state, entering, and exiting
8. **Moved to reactive animations** - Derived values, keyframes, interpolation, and reactions
9. **Built frame-based systems** - Frame callbacks, delta time, collision measurement, and physics
10. **Created a capstone project** - Combined gestures, worklets, frame loops, and state in the Polarity Rain Game

---

## Tech Stack

| Category | Technology |
|---|---|
| Framework | Expo SDK 57 |
| Navigation | Expo Router 57 |
| UI | React Native 0.86.3 |
| Animation | React Native Reanimated 4.5.1 |
| Threading | React Native Worklets 0.10.1 |
| Gestures | React Native Gesture Handler 2.32.0 |
| Graphics | React Native SVG 15.15.4 |
| Icons | Lucide React Native |
| Language | JavaScript and TypeScript |
| Platform support | Android, iOS, and Web |

---

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm
- Android Studio / Android Emulator or Xcode / iOS Simulator
- Expo Go or a compatible development build

### Installation

```bash
git clone https://github.com/KrishnaDixit31/react-native-reanimated-journey.git
cd react-native-reanimated-journey
npm ci
```

### Run the App

```bash
npm start
```

Platform-specific commands:

```bash
npm run android
npm run ios
npm run web
```

### Run a Specific Lecture

The active screen is configured in [src/app/index.tsx](src/app/index.tsx). Uncomment one lecture import/component and comment the currently active project to switch examples.

For example:

```tsx
import LectureOne from "../lectures/lec-1/index";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LectureOne />
    </SafeAreaView>
  );
}
```

For gesture-heavy examples, keep `GestureHandlerRootView` and platform requirements in mind when running outside the existing example screen.

---

## Project Structure

```text
src/
├── app/
│   ├── _layout.tsx
│   └── index.tsx
├── lectures/
│   ├── lec-1/  ... lec-21/
│   └── Each lecture contains examples and notes.md
└── projects/
    └── Polarity-Rain-Game/
        ├── game.jsx
        └── obs.jsx
assets/
├── images/
└── expo.icon/
app.json
package.json
package-lock.json
```

---

## Available Scripts

| Command | Description |
|---|---|
| `npm start` | Start the Expo development server |
| `npm run android` | Open on Android |
| `npm run ios` | Open on iOS |
| `npm run web` | Open in a web browser |
| `npm run lint` | Run Expo ESLint |

For native compatibility validation:

```bash
npx expo-doctor
npx tsc --noEmit
```

---

## Recommended Practice

- Modify one shared value and observe both styles and props
- Experiment with timing, spring, and decay configurations
- Combine `withRepeat`, `withSequence`, and `withDelay`
- Compare JS and UI thread behavior
- Add another obstacle or game state to the Polarity Rain project
- Replace a callback with a CSS transition and compare the lifecycle

---

## License

This project is licensed under the MIT License. See [LICENSE](LICENSE).

---

## Author

Built by [Krishna Dixit](https://github.com/KrishnaDixit31) as a structured, project-based React Native animation learning journey.

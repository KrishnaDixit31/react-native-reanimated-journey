# React Native Reanimated – Animation Play State

## 1. What is `animationPlayState`?

`animationPlayState` is a CSS animation property in Reanimated that controls whether an animation is running or paused.

It allows us to pause and resume an animation without removing its animation configuration.

## 2. Available Values

| Value     | Description                               |
| --------- | ----------------------------------------- |
| `running` | Animation plays normally.                 |
| `paused`  | Animation pauses at its current position. |

**Default value:** `running`

## 3. Basic Example

```jsx
import Animated from "react-native-reanimated";

const animation = {
  from: {
    transform: [{ translateX: 0 }],
  },
  to: {
    transform: [{ translateX: 200 }],
  },
};

function App() {
  return (
    <Animated.View
      style={{
        width: 100,
        height: 100,
        backgroundColor: "tomato",

        animationName: animation,
        animationDuration: "2s",
        animationPlayState: "paused",
      }}
    />
  );
}
```

**Explanation:**

- `running` → Animation starts and plays.
- `paused` → Animation remains paused.
- Changing from `paused` to `running` resumes the animation from its paused position.

## 4. Multiple Animations

When multiple animations are applied to the same component, we can control their play states separately using an array.

```jsx
animationName: [bounce, move],

animationPlayState: ["paused", "running"],
```

**Result:**

- First animation (`bounce`) → Paused.
- Second animation (`move`) → Running.

Each play-state value corresponds to its respective animation.

## 5. Important Points for Revision

- `animationPlayState` controls animation playback.
- Default value is `running`.
- `paused` freezes the animation at its current position.
- Changing back to `running` resumes playback.
- It does not remove or reset the animation.
- Multiple animations can have individual play states using an array.

**Note:** This property belongs to Reanimated's CSS Animations API. It is different from the `withTiming()` and `withSpring()` animation APIs.

---

## Quick Revision

```jsx
// Run animation
animationPlayState: "running"

// Pause animation
animationPlayState: "paused"

// Multiple animations
animationName: [bounce, move],
animationPlayState: ["paused", "running"]
```

**Remember:** `paused` does not reset the animation. It preserves its current playback position.

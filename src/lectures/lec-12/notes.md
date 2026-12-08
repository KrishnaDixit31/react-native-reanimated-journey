# React Native Reanimated – CSS Transitions: Pseudo Selectors

## 1. What are Pseudo Selectors?

Pseudo selectors allow us to change or animate a style property based on an interaction state:

- Hovered
- Pressed
- Focused

**Main benefit:**

- No React `useState` required.
- No `onPressIn` / `onPressOut` required.
- No React re-render when interaction state changes.
- Reanimated handles interaction detection and transitions natively, off the JavaScript thread.

### Basic Syntax

```jsx
import Animated from "react-native-reanimated";

<Animated.View
  style={{
    backgroundColor: {
      default: "#b58df1",
      ":hover": "#82cab2",
    },
    transitionDuration: 300,
  }}
/>;
```

**Understanding the syntax:**

- `default` → Normal/resting state.
- `:hover` → Value when hover state matches.
- `transitionDuration` → Animation duration in milliseconds.

---

## 2. How Pseudo Selectors Work

Reanimated automatically attaches matching native listeners to the component.

| Selector        | Listener            |
| --------------- | ------------------- |
| `:hover`        | Hover recognizer    |
| `:active`       | Press recognizer    |
| `:focus`        | Focus notifications |
| `:focus-within` | Focus notifications |

When the interaction state changes, Reanimated switches between the corresponding property values.

**Important:** Interaction changes do not trigger React re-renders.

### Transition Settings

Transition settings are always written at the top level of the style, NOT inside the pseudo-selector object.

```jsx
style={{
  backgroundColor: {
    default: "purple",
    ":hover": "red",
  },

  transitionDuration: 400,
  transitionDelay: 100,
  transitionTimingFunction: "ease-in-out",
}}
```

---

## 3. Understanding `default`

`default` represents the resting state of a property when none of the listed selectors match.

```jsx
backgroundColor: {
  default: "#b58df1",
  ":hover": "#fa7f7c",
}
```

- Normal state → Purple.
- Hover state → Pink.
- Hover cleared → Purple again.

**Important:** `default` is optional, but recommended for clarity.

If you omit it, the property can fall back to its own default value.

---

## 4. Available Pseudo Selectors

### A. `:hover`

Matches when a pointer (mouse, trackpad or stylus) is over an element.

```jsx
backgroundColor: {
  default: "purple",
  ":hover": "red",
}
```

**Platform behavior:**

- Desktop/Web → Mouse moves over the element.
- Android/iOS touch devices → A tap commits the hover state.
- A later touch somewhere else or a scroll clears the touch hover state.
- Stylus → Works like a normal pointer.

**Important:** `:hover` is supported on Android and iOS too. It is NOT desktop-only.

### B. `:active`

Matches while an element is being held down.

```jsx
transform: {
  default: [{ scale: 1 }],
  ":active": [{ scale: 0.9 }],
}
```

**Behavior:**

- Android → Finger presses and holds the element.
- iOS → Finger presses and holds the element.
- Web → Mouse button is held down.

When the press ends, the property returns to its default state.

**Use case:** Button press animations and touch feedback.

### C. `:active-deepest`

Works like `:active`, but only the innermost element under the finger matches.

```jsx
transform: {
  default: [{ scale: 1 }],
  ":active-deepest": [{ scale: 0.9 }],
}
```

**Difference:**

- `:active` → Press also activates ancestors that declare `:active`.
- `:active-deepest` → Only the innermost matching element responds.

Useful when a button is inside a clickable card and you want only the button to animate.

### D. `:focus`

Matches when the element itself has focus.

```jsx
borderColor: {
  default: "#333333",
  ":focus": "#b58df1",
}
```

Most common use case: `TextInput` while the user is typing.

**Platform differences:**

- iOS → Primarily a text input being edited.
- Android → Full focus system, including focusable Views and keyboard/D-pad navigation.
- Web → Browser focus behavior.

### E. `:focus-within`

Matches when the element itself OR any child inside it has focus.

```jsx
borderColor: {
  default: "#333333",
  ":focus-within": "#b58df1",
}
```

**Example:** A parent container can change its border color when its child `TextInput` receives focus.

---

## 5. Difference Between `:hover` and `:active`

| Feature  | `:hover`                   | `:active`           |
| -------- | -------------------------- | ------------------- |
| Meaning  | Element is hovered         | Element is pressed  |
| Desktop  | Mouse pointer over element | Mouse button held   |
| Android  | Tap commits hover          | Finger held down    |
| iOS      | Tap commits hover          | Finger held down    |
| Duration | Until hover is cleared     | While press is held |
| Best use | Hover highlights           | Press feedback      |

### Remember

- `:hover` → Interaction with an element.
- `:active` → Element is currently being pressed.

For consistent press feedback across different input types, prefer `:active`.

---

## 6. Combining Multiple Selectors

You can define multiple selectors for the same property.

```jsx
transform: {
  default: [{ scale: 1 }],
  ":hover": [{ scale: 1.1 }],
  ":active": [{ scale: 0.9 }],
}
```

Behavior:

- Normal → Scale 1.
- Hover → Scale 1.1.
- Press → Scale 0.9.

### Selector Priority

When multiple selectors match at the same time, the later selector in this priority list wins:

```text
:focus-within
      <
:focus
      <
:hover
      <
:active
      <
:active-deepest
```

**Highest priority:** `:active-deepest`

**Example:** If both `:hover` and `:active` match, `:active` wins.

### Different Properties Can Use Different Selectors

```jsx
<Animated.View
  style={{
    backgroundColor: {
      default: "purple",
      ":hover": "pink",
      ":active": "red",
    },

    transform: {
      default: [{ scale: 1 }],
      ":active": [{ scale: 0.95 }],
    },

    transitionDuration: 300,
  }}
/>
```

Here:

- Background responds to hover and active.
- Scale responds only to active.

---

## 7. Different Transition Durations Per Property

Use `transitionProperty` with `transitionDuration` to assign different durations to different properties.

```jsx
style={{
  backgroundColor: {
    default: "purple",
    ":hover": "pink",
  },

  transform: {
    default: [{ scale: 1 }],
    ":active": [{ scale: 0.95 }],
  },

  transitionProperty: [
    "backgroundColor",
    "transform",
  ],

  transitionDuration: [600, 100],
}}
```

- Background color transition → 600ms.
- Transform transition → 100ms.

This creates a slower color transition and a faster press animation.

---

## 8. Animating SVG Components

Pseudo selectors also work with `react-native-svg` components.

**Important difference:**

SVG properties such as `fill` and `r` are component props, not React Native style properties.

Therefore, use `animatedProps` instead of `style`.

```jsx
import Svg, { Circle } from "react-native-svg";
import Animated from "react-native-reanimated";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

<AnimatedCircle
  cx={50}
  cy={50}
  animatedProps={{
    fill: {
      default: "purple",
      ":hover": "red",
    },
    r: {
      default: 20,
      ":hover": 35,
    },
  }}
/>;
```

**Remember:**

- Normal React Native style properties → `style`.
- SVG component attributes → `animatedProps`.

When SVG shapes overlap, Reanimated hit-tests the front-most element. Only the topmost shape responds.

---

## 9. Important Remarks and Limitations

### A. Transition Duration Is Optional

Without transition settings, the pseudo value still applies, but changes immediately.

```jsx
backgroundColor: {
  default: "purple",
  ":hover": "red",
}
```

### B. StyleSheet Values Can Be Overridden

Consider:

```jsx
<Animated.View
  style={[
    {
      backgroundColor: "purple",
    },
    {
      backgroundColor: {
        ":hover": "red",
      },
    },
  ]}
/>
```

The earlier `backgroundColor: "purple"` is dropped when the pseudo object takes ownership of that property.

**Correct approach:**

```jsx
backgroundColor: {
  default: "purple",
  ":hover": "red",
}
```

Always provide the resting value inside `default` when using a pseudo object.

### C. Transition Settings Cannot Go Inside Pseudo Objects

Incorrect:

```jsx
backgroundColor: {
  default: "purple",
  ":hover": "red",
  transitionDuration: 400,
}
```

Correct:

```jsx
style={{
  backgroundColor: {
    default: "purple",
    ":hover": "red",
  },
  transitionDuration: 400,
}}
```

### D. Pseudo Selectors Have Priority

While a selector matches, its property value wins over regular transitions or re-rendered styles.

### E. iOS Opacity Limitation

iOS does not deliver input to a view whose opacity is 1% or less.

This can cause:

```jsx
opacity: {
  default: 0,
  ":active": 1,
}
```

The view may never receive the touch.

Use:

```jsx
opacity: {
  default: 0.02,
  ":active": 1,
}
```

The difference is practically invisible, but the view remains reachable.

Touch `:hover` is an exception to this limitation.

### F. Not Supported Inside `useAnimatedStyle`

Pseudo selectors are a CSS styles feature.

They do not work inside `useAnimatedStyle`.

Use shared values with `useAnimatedStyle` when you need that animation approach.

---

## 10. Supported Selectors by Platform

| Selector          | Android | iOS | Web |
| ----------------- | :-----: | :-: | :-: |
| `:hover`          |   ✅    | ✅  | ✅  |
| `:active`         |   ✅    | ✅  | ✅  |
| `:active-deepest` |   ✅    | ✅  | ✅  |
| `:focus`          |   ✅    | ✅  | ✅  |
| `:focus-within`   |   ✅    | ✅  | ✅  |
| `:focus-visible`  |   ❌    | ❌  | ✅  |
| `:disabled`       |   ❌    | ❌  | ✅  |
| `:enabled`        |   ❌    | ❌  | ✅  |
| `:checked`        |   ❌    | ❌  | ✅  |
| `:first-child`    |   ❌    | ❌  | ✅  |
| `:last-child`     |   ❌    | ❌  | ✅  |
| `:only-child`     |   ❌    | ❌  | ✅  |
| `:required`       |   ❌    | ❌  | ✅  |
| `:valid`          |   ❌    | ❌  | ✅  |
| `:invalid`        |   ❌    | ❌  | ✅  |

**Important:** Android and iOS ignore web-only selectors and show a warning in development builds.

---

### What We Observed in hover.jsx

1. `:active` works correctly.
2. `:hover` does not change the box color after tapping.
3. Even the minimal `:hover` example stays purple.
4. Package versions are installed and deduplicated correctly.

### Current Conclusion

The issue is not yet diagnosed.

Since `:active` works but `:hover` doesn't, investigate the hover-specific recognizer and runtime environment.

Do not assume Android does not support `:hover`.

---

## 13. Quick Revision – Remember These Points

1. Pseudo selectors change properties based on interaction states.
2. No `useState` is required.
3. No `onPressIn` / `onPressOut` is required.
4. `default` represents the resting value.
5. `:hover` responds to pointer hover and touch-hover behavior.
6. `:active` responds while an element is pressed.
7. `:active-deepest` responds only on the innermost matching element.
8. `:focus` detects focus on the element itself.
9. `:focus-within` detects focus on the element or its children.
10. Transition settings belong at the top level.
11. Higher-priority selectors override lower-priority selectors.
12. SVG attributes use `animatedProps`.
13. Pseudo selectors do not work inside `useAnimatedStyle`.
14. Five native selectors are supported on Android, iOS and Web.

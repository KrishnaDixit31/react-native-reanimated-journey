# CSS Transition Callbacks – React Native Reanimated

## 1. What are Transition Callbacks?

Transition Callbacks help us track the lifecycle of a CSS Transition.

They tell us when a transition:

- Runs (is created).
- Starts (actually begins changing).
- Ends (reaches its target value).
- Gets cancelled (is interrupted).

### Why do we need them?

Sometimes we want to execute additional JavaScript logic based on an animation's lifecycle.

**Examples:**

- Show a message after a card expands.
- Track when an animation starts.
- Handle an interrupted transition.
- Perform cleanup when a transition is cancelled.

> Remember: Animation perform karna alag hai, aur animation ke lifecycle ko track karna alag hai.

---

## 2. Version Compatibility

**Important:** Transition Callbacks require Reanimated 4.6.0 or newer.

| Reanimated Version            | Transition Callbacks |
| ----------------------------- | -------------------- |
| 4.5.1                         | ❌ Not supported     |
| 4.6.0                         | ✅ Supported         |
| Newer compatible 4.x versions | ✅ Supported         |

My installed version:

```json
"react-native-reanimated": "4.5.1"
```

Therefore, these callbacks will NOT work in my current version.

### Update Reanimated

```bash
npx expo install react-native-reanimated
```

Check installed version:

```bash
npm list react-native-reanimated
```

**Note:** Always use a version compatible with your Expo SDK. If using a custom development build, rebuild the native app after updating the dependency.

---

## 3. Four Transition Callbacks

### A. onCSSTransitionRun

Fires when a transition is created.

- Fires before `transitionDelay` finishes.
- Indicates that a transition has been scheduled.

### B. onCSSTransitionStart

Fires when the property actually starts changing.

- Fires after `transitionDelay`.
- If there is no delay, `run` and `start` arrive together.

### C. onCSSTransitionEnd

Fires when the property reaches its target value.

- Indicates successful completion.
- Useful for executing logic after an animation finishes.

### D. onCSSTransitionCancel

Fires when a running transition is interrupted.

Possible reasons:

- Target value changes again.
- Transition configuration is removed.
- Component gets unmounted.

**Important:** When a transition is cancelled, `end` does not fire for that same run.

---

## 4. Callback Lifecycle

Example: A box changes its width from 100 to 220.

### Normal execution

```text
Run → Start → End
```

1. **Run:** Transition is created.
2. **Start:** Width starts changing.
3. **End:** Width reaches its target value.

### If transition is interrupted

```text
Run → Start → Cancel
```

Instead of `End`, the `Cancel` callback fires.

---

## 5. How to Use Callbacks?

Callbacks are passed as component props, NOT inside the `style` object.

```jsx
<Animated.View
  style={{
    width: expanded ? 200 : 120,
    transitionProperty: "width",
    transitionDuration: 500,
  }}
  onCSSTransitionRun={(event) => {
    console.log("Run:", event.propertyName);
  }}
  onCSSTransitionStart={(event) => {
    console.log("Start:", event.propertyName);
  }}
  onCSSTransitionEnd={(event) => {
    console.log("End:", event.propertyName);
  }}
  onCSSTransitionCancel={(event) => {
    console.log("Cancel:", event.propertyName);
  }}
/>
```

---

## 6. Understanding CSSTransitionEvent

Every callback receives an event object.

```ts
type CSSTransitionEvent = {
  propertyName: string;
  elapsedTime: number;
};
```

| Property       | Meaning                                           |
| -------------- | ------------------------------------------------- |
| `propertyName` | Name of the CSS property being animated.          |
| `elapsedTime`  | Time the transition has been running, in seconds. |

Example:

```jsx
onCSSTransitionEnd={(event) => {
  console.log(event.propertyName);
  console.log(event.elapsedTime);
}}
```

Output:

```text
width
0.5
```

**Important:**

- `elapsedTime` is measured in seconds, not milliseconds.
- It excludes `transitionDelay`.

For example, a 300ms transition gives `elapsedTime = 0.3`, regardless of its delay.

---

## 7. Multiple Transition Properties

One component can transition multiple properties.

```jsx
<Animated.View
  style={{
    opacity: visible ? 1 : 0,
    transform: [{ scale: visible ? 1 : 0.8 }],
    transitionProperty: ["opacity", "transform"],
    transitionDuration: 300,
  }}
  onCSSTransitionEnd={(event) => {
    if (event.propertyName === "opacity") {
      console.log("Opacity completed");
    }

    if (event.propertyName === "transform") {
      console.log("Transform completed");
    }
  }}
/>
```

**Remember:**

- Each property has its own transition event.
- Two transitioning properties can trigger the same callback separately.
- Use `propertyName` to identify which property completed.

---

## 8. Important Points

1. These callbacks work with CSS Transitions, not CSS Animations.
2. CSS Animations have their own callbacks.
3. `withTiming` and other animation functions use their own completion callbacks.
4. Transition handlers execute on the JavaScript thread.
5. The actual transition continues running natively even if JavaScript callback processing is slow.
6. An interrupted transition fires `cancel` instead of `end`.
7. Callbacks are component props, not style properties.

---

## 9. CSS Transitions vs withTiming

| CSS Transitions                                | withTiming                                            |
| ---------------------------------------------- | ----------------------------------------------------- |
| Automatically responds to style changes.       | Animation is explicitly started through `withTiming`. |
| Uses transition callbacks.                     | Uses completion callback.                             |
| Tracks CSS property transitions.               | Tracks a specific animation.                          |
| Supports run, start, end and cancel callbacks. | Provides completion status (`finished`).              |

### withTiming Example

```jsx
width.value = withTiming(200, {}, (finished) => {
  if (finished) {
    console.log("Animation completed");
  }
});
```

---

## 10. Quick Revision

| Callback                | One-line Meaning         |
| ----------------------- | ------------------------ |
| `onCSSTransitionRun`    | Transition created       |
| `onCSSTransitionStart`  | Transition starts moving |
| `onCSSTransitionEnd`    | Transition completed     |
| `onCSSTransitionCancel` | Transition interrupted   |

### Remember

- `propertyName` identifies the transitioning property.
- `elapsedTime` is measured in seconds.
- `elapsedTime` excludes transition delay.
- `Cancel` and `End` are mutually exclusive for the same transition run.
- Minimum version: **Reanimated 4.6.0**.
- Reanimated **4.5.1 does NOT support Transition Callbacks**.

---

# Keyframe Animations – React Native Reanimated

## 1. What are Keyframe Animations?

- Keyframe animations allow us to define multiple animation states at different points in time.
- We can control properties like `opacity`, `transform`, `scale`, `rotate`, etc.
- They are useful when we need more control than a simple `withTiming()` or predefined animation.

## 2. Creating a Keyframe

Import `Keyframe` from Reanimated.

```jsx
import Animated, { Keyframe } from "react-native-reanimated";

const animation = new Keyframe({
  0: {
    opacity: 0,
    transform: [{ translateY: 50 }],
  },
  50: {
    opacity: 0.5,
    transform: [{ translateY: 25 }],
  },
  100: {
    opacity: 1,
    transform: [{ translateY: 0 }],
  },
}).duration(1000);
```

### Important points

- `0` represents the starting state.
- `50` represents the intermediate state.
- `100` represents the final state.
- Keyframe values represent animation progress in percentages.
- `.duration(1000)` sets the total animation duration to 1000ms (1 second).
- You can define multiple intermediate keyframes, such as `25`, `40`, `60`, and `75`.

## 3. Entering Animations

- `entering` animations run when an Animated component is added (mounted) to the screen.
- They are useful for animating newly appearing components.
- Reanimated automatically triggers the animation when the component mounts.

```jsx
<Animated.View entering={animation} />
```

## 4. Exiting Animations

- `exiting` animations run when an Animated component is removed (unmounted) from the screen.
- Reanimated temporarily keeps the component on the screen until its exit animation finishes.
- After the animation completes, the component is removed.

```jsx
<Animated.View exiting={animation} />
```

## 5. Entering vs Exiting

| Entering                    | Exiting                    |
| --------------------------- | -------------------------- |
| Runs on mount               | Runs on unmount            |
| Component appears           | Component disappears       |
| Initial state → Final state | Initial state → Exit state |
| Uses `entering` prop        | Uses `exiting` prop        |

**Remember:** These animations are triggered automatically by the component lifecycle. We don't need to call them manually.

## 6. Controlling Animations with React State

Conditional rendering can control when entering and exiting animations execute.

```jsx
const [visible, setVisible] = useState(false);

{
  visible && (
    <Animated.View entering={enterAnimation} exiting={exitAnimation} />
  );
}
```

### Animation flow

- `false → true`: Component mounts and entering animation runs.
- `true → false`: Component unmounts and exiting animation runs.

**Important:** The button or event only changes the state. Reanimated detects the component's mount/unmount and automatically runs the corresponding animation.

## 7. Easing in Keyframes

Easing controls how an animation progresses between two keyframes.

Import from Reanimated:

```jsx
import { Easing } from "react-native-reanimated";
```

Example:

```jsx
const animation = new Keyframe({
  0: {
    opacity: 0,
  },
  50: {
    opacity: 0.5,
    easing: Easing.exp,
  },
  100: {
    opacity: 1,
  },
}).duration(1000);
```

Common easing functions:

| Easing             | Behaviour                            |
| ------------------ | ------------------------------------ |
| `Easing.linear`    | Constant speed                       |
| `Easing.ease`      | Smooth acceleration and deceleration |
| `Easing.exp`       | Exponential easing                   |
| `Easing.bounce`    | Bouncing effect                      |
| `Easing.elastic()` | Elastic effect                       |

**Important:** Easing can be specified inside an individual keyframe to control the transition from that keyframe to the next one.

## 8. Keyframe Modifiers

Modifiers help customize the animation.

| Modifier                  | Purpose                                           |
| ------------------------- | ------------------------------------------------- |
| `.duration(ms)`           | Sets animation duration                           |
| `.delay(ms)`              | Delays animation start                            |
| `.reduceMotion()`         | Controls behaviour when reduced motion is enabled |
| `.withCallback(callback)` | Executes a callback when the animation finishes   |

Example:

```jsx
const animation = new Keyframe({
  0: { opacity: 0 },
  100: { opacity: 1 },
})
  .duration(1000)
  .delay(500);
```

## 9. Important Transform Properties

| Property     | Purpose                   |
| ------------ | ------------------------- |
| `translateX` | Moves horizontally        |
| `translateY` | Moves vertically          |
| `scale`      | Changes size              |
| `scaleX`     | Scales horizontally       |
| `scaleY`     | Scales vertically         |
| `rotate`     | Rotates an element        |
| `rotateZ`    | Rotates around the Z-axis |
| `skewX`      | Skews horizontally        |
| `skewY`      | Skews vertically          |

Rotation and skew values are generally provided as strings with units, such as `"45deg"`.

## 10. Keyframe vs Predefined Animations

| Keyframe Animations          | Predefined Animations                   |
| ---------------------------- | --------------------------------------- |
| Custom animation states      | Ready-made animations                   |
| Multiple intermediate states | Predefined behaviour                    |
| More control over animation  | Easier to implement                     |
| Uses `Keyframe`              | Examples: `FadeIn`, `FadeOut`, `ZoomIn` |

## 11. Quick Revision

- **Keyframe:** Defines multiple states of an animation.
- **0:** Starting state.
- **50:** Intermediate state.
- **100:** Final state.
- **duration:** Total animation time.
- **easing:** Controls animation speed behaviour.
- **entering:** Runs when a component mounts.
- **exiting:** Runs when a component unmounts.
- **delay:** Waits before starting an animation.
- **withCallback:** Runs a callback after animation completion.
- **Conditional rendering:** Can control entering and exiting animations through component mounting and unmounting.

### Most Important Concept

`entering` and `exiting` are lifecycle-based animations, not button-based animations.

React handles component rendering, while Reanimated detects mounting and unmounting to execute the respective animations.

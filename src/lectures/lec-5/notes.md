# Lecture – Handling Gestures (Pan & Gesture Lifecycle)

## 1. Introduction

- React Native Reanimated integrates with **React Native Gesture Handler** to handle gestures.
- Gesture Handler provides gestures like `Tap`, `Pan`, `Pinch`, and `Fling`.
- Reanimated handles animations based on gesture interactions.
- `GestureHandlerRootView` should wrap the app (or relevant root) to ensure gestures work correctly.

### Important Components

| Component                | Purpose                                    |
| ------------------------ | ------------------------------------------ |
| `GestureHandlerRootView` | Root container required by Gesture Handler |
| `Gesture.Pan()`          | Creates a pan/drag gesture                 |
| `GestureDetector`        | Attaches a gesture to a component          |
| `Animated.View`          | Displays animated UI                       |

```jsx
<GestureHandlerRootView style={{ flex: 1 }}>
  <GestureDetector gesture={pan}>
    <Animated.View style={animatedStyle} />
  </GestureDetector>
</GestureHandlerRootView>
```

## 2. Gesture Lifecycle

Gesture callbacks execute at different stages of a gesture.

| Callback        | When it executes                                                           |
| --------------- | -------------------------------------------------------------------------- |
| `onBegin()`     | Gesture enters `BEGAN` state (touch detected)                              |
| `onStart()`     | Gesture successfully enters `ACTIVE` state                                 |
| `onEnd()`       | An active gesture ends successfully                                        |
| `onFinalize()`  | Gesture finishes, whether successful, cancelled, or failed after beginning |

### Callback Execution Flow

**Successful gesture:**

```text
onBegin()
   ↓
onStart()
   ↓
onChange()  // During movement (Pan)
   ↓
onEnd()
   ↓
onFinalize()
```

**Gesture cancelled before activation:**

```text
onBegin()
   ↓
Gesture Cancelled
   ↓
onFinalize()
```

**Remember:**

- `onBegin()` does not mean the gesture is active.
- `onStart()` means the gesture has successfully activated.
- `onEnd()` does not execute when an active gesture is cancelled.
- `onFinalize()` is useful for cleanup because it handles successful and unsuccessful gesture completion.

## 3. Gesture Callbacks

### onBegin()

- Executes when the gesture enters the `BEGAN` state.
- The user has touched the component, but the gesture is not necessarily active yet.
- Useful for initial touch feedback.

```jsx
.onBegin(() => {
  console.log("Touch detected");
});
```

### onStart()

- Executes when the gesture enters the `ACTIVE` state.
- For Pan, this happens when the movement requirements are satisfied.
- Useful for starting drag-related animations or visual feedback.

```jsx
.onStart(() => {
  console.log("Gesture activated");
});
```

### onEnd()

- Executes when an active gesture successfully ends.
- Provides gesture event data, including velocity and translation.
- Useful for animations after successful gesture completion.

```jsx
.onEnd((event) => {
  console.log(event.velocityX);
  console.log(event.velocityY);
});
```

### onFinalize()

- Executes when the gesture lifecycle finishes, including success, cancellation, or failure after beginning.
- Useful for resetting temporary states and cleanup.

```jsx
.onFinalize(() => {
  console.log("Gesture finalized");
});
```

## 4. Pan Gesture

- `Gesture.Pan()` detects dragging movements.
- `onChange()` receives movement updates while the gesture is active.
- Shared values can be updated directly inside gesture callbacks because they are automatically workletized.

```jsx
const offsetX = useSharedValue(0);
const offsetY = useSharedValue(0);

const pan = Gesture.Pan().onChange((event) => {
  offsetX.value += event.changeX;
  offsetY.value += event.changeY;
});
```

### Important Event Properties

| Property             | Meaning                                            |
| -------------------- | -------------------------------------------------- |
| `event.changeX`      | Horizontal movement since the previous event       |
| `event.changeY`      | Vertical movement since the previous event         |
| `event.translationX` | Total horizontal movement since gesture activation |
| `event.translationY` | Total vertical movement since gesture activation   |
| `event.velocityX`    | Horizontal velocity                                |
| `event.velocityY`    | Vertical velocity                                  |

**changeX vs translationX**

- `changeX` gives incremental movement, so accumulate it using `+=`.
- `translationX` gives total movement, so it can be assigned directly.

```jsx
// Incremental movement
offsetX.value += event.changeX;

// Total movement
offsetX.value = event.translationX;
```

Do not mix these approaches without understanding their difference.

## 5. useAnimatedStyle()

- Used to connect shared values with animated styles.
- `translateX` controls horizontal movement.
- `translateY` controls vertical movement.

```jsx
const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ translateX: offsetX.value }, { translateY: offsetY.value }],
}));
```

## 6. withDecay()

- `withDecay()` continues movement using the gesture's final velocity.
- It gradually slows down the moving element.
- Useful for draggable objects, swipe interactions, and momentum-based movement.

```jsx
offsetX.value = withDecay({
  velocity: event.velocityX,
});
```

### Important Configuration Options

| Property           | Purpose                                    |
| ------------------ | ------------------------------------------ |
| `velocity`         | Initial velocity of the animation          |
| `rubberBandEffect` | Enables elastic movement beyond boundaries |
| `clamp`            | Defines minimum and maximum allowed values |

### clamp

Defines the allowed movement range.

```jsx
clamp: [minimum, maximum];
```

For a circle moving inside a centered wrapper:

```jsx
clamp: [
  -(width.value / 2) + SIZE / 2 + BOUNDARY_OFFSET,
  width.value / 2 - SIZE / 2 - BOUNDARY_OFFSET,
];
```

- `width.value / 2`: Half of the wrapper width.
- `SIZE / 2`: Half of the circle size.
- `BOUNDARY_OFFSET`: Additional spacing from the wrapper boundary.

For vertical movement, use `height.value` instead of `width.value`.

**Note:** This calculation assumes the circle starts at the wrapper's center and uses center-relative translation coordinates.

## 7. Measuring Layout with onLayout()

- `onLayout` provides the dimensions of a component.
- Useful when animation boundaries depend on the available layout size.

```jsx
const width = useSharedValue(0);
const height = useSharedValue(0);

const onLayout = (event) => {
  width.value = event.nativeEvent.layout.width;
  height.value = event.nativeEvent.layout.height;
};
```

Access layout information through:

```jsx
event.nativeEvent.layout.width;
event.nativeEvent.layout.height;
```

## 8. Practical Implementation – Draggable Circle

```jsx
const pan = Gesture.Pan()
  .onBegin(() => {
    console.log("Touch detected");
  })
  .onStart(() => {
    console.log("Pan activated");
  })
  .onChange((event) => {
    offsetX.value += event.changeX;
    offsetY.value += event.changeY;
  })
  .onEnd((event) => {
    // Continue movement using final velocity
    offsetX.value = withDecay({
      velocity: event.velocityX,
      rubberBandEffect: true,
      clamp: [
        -(width.value / 2) + SIZE / 2 + BOUNDARY_OFFSET,
        width.value / 2 - SIZE / 2 - BOUNDARY_OFFSET,
      ],
    });

    offsetY.value = withDecay({
      velocity: event.velocityY,
      rubberBandEffect: true,
      clamp: [
        -(height.value / 2) + SIZE / 2 + BOUNDARY_OFFSET,
        height.value / 2 - SIZE / 2 - BOUNDARY_OFFSET,
      ],
    });
  })
  .onFinalize(() => {
    console.log("Gesture finalized");
  });
```

### Execution Flow

1. User touches the circle → `onBegin()`.
2. Pan gesture activates → `onStart()`.
3. User drags the circle → `onChange()`.
4. User releases the circle → `onEnd()`.
5. `withDecay()` continues movement using velocity.
6. Gesture lifecycle finishes → `onFinalize()`.

## 9. Quick Revision

| Concept              | Remember                         |
| -------------------- | -------------------------------- |
| `Gesture.Pan()`      | Detects dragging                 |
| `onBegin()`          | Touch detected                   |
| `onStart()`          | Gesture activated                |
| `onChange()`         | Updates movement                 |
| `onEnd()`            | Successful gesture ends          |
| `onFinalize()`       | Gesture lifecycle finishes       |
| `changeX`            | Incremental movement             |
| `translationX`       | Total movement                   |
| `velocityX`          | Horizontal speed                 |
| `withDecay()`        | Momentum-based animation         |
| `clamp`              | Movement boundaries              |
| `rubberBandEffect`   | Elastic boundary effect          |
| `useAnimatedStyle()` | Connects shared values to styles |

### Important Differences

- `onBegin()` vs `onStart()` → Touch detection vs successful activation.
- `onEnd()` vs `onFinalize()` → Successful completion vs finalization in all ending cases.
- `changeX` vs `translationX` → Incremental distance vs total distance.
- `withSpring()` vs `withDecay()` → Spring-based movement vs velocity-based deceleration.

# Reanimated – useFrameCallback

## 1. What is useFrameCallback?

`useFrameCallback` is a hook provided by React Native Reanimated that allows us to execute a function on every frame update.

In simple words:

- It executes a callback whenever a new frame is processed.
- It is useful for creating custom, frame-based animations.
- It allows us to perform calculations on every frame.
- It runs its callback on the UI thread.

### Syntax

```jsx
import { useFrameCallback } from "react-native-reanimated";

useFrameCallback((frameInfo) => {
  console.log("New Frame");
});
```

If the display is running at 60 FPS, the callback can execute approximately 60 times per second.

## 2. What is a Frame?

A frame is a single visual update displayed on the screen.

Animations are made up of multiple frames displayed rapidly one after another.

For example:

- Frame 1: Ball at position 0.
- Frame 2: Ball at position 10.
- Frame 3: Ball at position 20.
- Frame 4: Ball at position 30.

Displaying these frames rapidly creates the illusion of continuous movement.

## 3. What is FPS?

FPS stands for **Frames Per Second**.

It tells us how many frames are processed or displayed in one second.

| FPS     | Approximate time per frame |
| ------- | -------------------------- |
| 30 FPS  | 33.33 ms                   |
| 60 FPS  | 16.67 ms                   |
| 90 FPS  | 11.11 ms                   |
| 120 FPS | 8.33 ms                    |

Higher FPS generally provides smoother animations.

## 4. FrameInfo Object

The callback receives a `frameInfo` object containing information about the current frame.

It has three important properties:

1. `timestamp`
2. `timeSincePreviousFrame`
3. `timeSinceFirstFrame`

### 4.1 timestamp

`timestamp` represents the system time in milliseconds when the last frame was rendered.

```jsx
useFrameCallback((frameInfo) => {
  console.log(frameInfo.timestamp);
});
```

Example output:

```text
125000
125016
125033
125050
```

The timestamp changes with every frame.

**Remember:** It tells us when the frame was rendered, not the time elapsed between two frames.

### 4.2 timeSincePreviousFrame

It tells us how much time has passed between the previous frame and the current frame.

```jsx
useFrameCallback((frameInfo) => {
  console.log(frameInfo.timeSincePreviousFrame);
});
```

Example at 60 Hz:

```text
null
16
17
16
16
```

- First frame: `null`
- Second frame: approximately 16 ms.
- Third frame: approximately 17 ms.

The first frame returns `null` because there is no previous frame to compare against after activation.

At 120 Hz, this value is approximately 8 ms.

### 4.3 timeSinceFirstFrame

It tells us how much time has passed since the callback was activated.

```jsx
useFrameCallback((frameInfo) => {
  console.log(frameInfo.timeSinceFirstFrame);
});
```

Example:

```text
0
16
33
50
66
83
100
```

This value increases as more time passes.

### Difference between FrameInfo properties

| Property                 | Meaning                                         |
| ------------------------ | ----------------------------------------------- |
| `timestamp`              | When was the last frame rendered?               |
| `timeSincePreviousFrame` | How much time passed since the previous frame?  |
| `timeSinceFirstFrame`    | How much time passed since callback activation? |

## 5. autostart

`autostart` determines whether the frame callback should start automatically.

Its default value is `true`.

### Default behaviour

```jsx
useFrameCallback((frameInfo) => {
  console.log("New Frame");
});
```

The callback starts automatically.

### Disable automatic start

```jsx
useFrameCallback((frameInfo) => {
  console.log("New Frame");
}, false);
```

Now the callback will not start automatically.

| Value   | Behaviour                    |
| ------- | ---------------------------- |
| `true`  | Automatically starts         |
| `false` | Does not automatically start |

## 6. Return Value of useFrameCallback

`useFrameCallback` returns an object containing three properties:

- `setActive`
- `isActive`
- `callbackId`

### 6.1 setActive()

`setActive()` allows us to manually start or stop the frame callback.

```jsx
const frameCallback = useFrameCallback(() => {
  console.log("New Frame");
}, false);
```

Start:

```jsx
frameCallback.setActive(true);
```

Stop:

```jsx
frameCallback.setActive(false);
```

| Value   | Behaviour      |
| ------- | -------------- |
| `true`  | Start callback |
| `false` | Stop callback  |

### 6.2 isActive

`isActive` tells us whether the frame callback is currently active.

```jsx
const frameCallback = useFrameCallback(() => {
  console.log("New Frame");
});

console.log(frameCallback.isActive);
```

It returns a boolean:

- `true` = Callback is running.
- `false` = Callback is not running.

**Important:** `isActive` is not React state. Reading it does not trigger a component re-render.

### 6.3 callbackId

`callbackId` is a unique numeric identifier assigned to the frame callback.

```jsx
const frameCallback = useFrameCallback(() => {
  console.log("New Frame");
});

console.log(frameCallback.callbackId);
```

It is mainly useful for identifying a particular frame callback internally.

## 7. Practical Example – Start and Stop Frame Callback

```jsx
import { View, Text, Button } from "react-native";
import { useFrameCallback } from "react-native-reanimated";

export default function App() {
  const frameCallback = useFrameCallback((frameInfo) => {
    console.log("Frame running");
  }, false);

  return (
    <View>
      <Text>Active: {String(frameCallback.isActive)}</Text>

      <Button title="Start" onPress={() => frameCallback.setActive(true)} />

      <Button title="Stop" onPress={() => frameCallback.setActive(false)} />
    </View>
  );
}
```

**How it works:**

1. `autostart` is false, so callback initially remains inactive.
2. Pressing Start activates the callback.
3. The callback executes on every frame.
4. Pressing Stop deactivates the callback.

Note: The displayed `isActive` value above does not automatically update after button presses because it is not React state.

## 8. Practical Example – Continuous Ball Movement

We can use `useFrameCallback` with `useSharedValue` and `useAnimatedStyle` to create custom animations.

### Step 1: Create a Shared Value

```jsx
const translateX = useSharedValue(0);
```

It stores the ball's current horizontal position.

### Step 2: Update Position on Every Frame

```jsx
useFrameCallback(() => {
  translateX.value += 2;
});
```

Every frame, the ball's X position increases by 2 pixels.

Example:

```text
0 → 2 → 4 → 6 → 8 → 10
```

### Step 3: Create Animated Style

```jsx
const animatedStyle = useAnimatedStyle(() => {
  return {
    transform: [{ translateX: translateX.value }],
  };
});
```

This connects the Shared Value to the ball's visual position.

### Step 4: Complete Code

```jsx
import { View, StyleSheet } from "react-native";

import Animated, {
  useSharedValue,
  useAnimatedStyle,
  useFrameCallback,
} from "react-native-reanimated";

export default function App() {
  // Initial horizontal position
  const translateX = useSharedValue(0);

  // Update position on every frame
  useFrameCallback(() => {
    translateX.value += 2;
  });

  // Connect Shared Value to animated style
  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.ball, animatedStyle]} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "flex-start",
    paddingLeft: 20,
  },

  ball: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "orange",
  },
});
```

## 9. FPS Dependency Problem

Consider this code:

```jsx
useFrameCallback(() => {
  translateX.value += 2;
});
```

The ball moves 2 pixels per frame.

At different FPS values:

| FPS | Movement per second |
| --- | ------------------- |
| 30  | 60 pixels           |
| 60  | 120 pixels          |
| 120 | 240 pixels          |

The problem is that the animation speed depends on the device's FPS.

A 120 FPS device will move the ball twice as fast as a 60 FPS device.

We need a way to maintain consistent movement speed across different devices.

## 10. Delta Time-Based Animation

Delta Time means the time elapsed between two consecutive frames.

We can use `timeSincePreviousFrame` to calculate movement based on elapsed time.

### Formula

```text
Distance = Speed × Time
```

Suppose:

- Desired speed = 100 pixels per second.
- Speed in milliseconds = 100 / 1000 = 0.1 pixels per millisecond.
- Delta Time = `timeSincePreviousFrame`.

### Code

```jsx
useFrameCallback((frameInfo) => {
  const deltaTime = frameInfo.timeSincePreviousFrame ?? 0;

  translateX.value += deltaTime * 0.1;
});
```

### Understanding the calculation

**At 60 FPS:**

```text
Delta Time = 16.67 ms
Speed = 0.1 pixels/ms

Distance = 16.67 × 0.1
         = 1.667 pixels
```

**At 120 FPS:**

```text
Delta Time = 8.33 ms
Speed = 0.1 pixels/ms

Distance = 8.33 × 0.1
         = 0.833 pixels
```

Both devices move approximately 100 pixels per second.

This technique is called **Delta Time-based Animation**.

It is useful in:

- Game development.
- Character movement.
- Physics simulations.
- Custom animations.

## 11. Worklet and UI Thread

According to the official documentation:

- The callback passed to `useFrameCallback` is automatically workletized.
- It executes on the UI thread.
- It can update Shared Values directly.

This allows frame-based calculations without sending every update through the React Native JavaScript thread.

Avoid using React `setState` for every frame. Use Shared Values for frequently changing animation data.

## 12. When Should We Use useFrameCallback?

| Use case               | Example                     |
| ---------------------- | --------------------------- |
| Game development       | Character movement          |
| Custom animations      | Continuously moving objects |
| Physics simulation     | Gravity and velocity        |
| Real-time calculations | Frame-based updates         |

For ordinary animations, prefer APIs such as `withTiming`, `withSpring` and `withDecay` when they can achieve the desired result.

## 13. Important Points to Remember

1. `useFrameCallback` executes a function on every frame update.
2. It receives a `frameInfo` object.
3. `timestamp` tells us when the last frame was rendered.
4. `timeSincePreviousFrame` gives elapsed time between consecutive frames.
5. `timeSinceFirstFrame` gives elapsed time since callback activation.
6. `timeSincePreviousFrame` is `null` on the first frame after activation.
7. `autostart` defaults to `true`.
8. `setActive(true)` starts the callback.
9. `setActive(false)` stops the callback.
10. `isActive` tells us whether the callback is running.
11. `callbackId` identifies the callback.
12. The callback is automatically workletized and runs on the UI thread.
13. Delta Time helps maintain consistent animation speed across different FPS values.
14. Shared Values are useful for updating animated properties.

## 14. Official Documentation

[React Native Reanimated – useFrameCallback](https://docs.swmansion.com/react-native-reanimated/docs/advanced/useFrameCallback)

Version: Reanimated 4.x

# React Native Reanimated – CSS Animations

**Version:** Reanimated 4.5.1  
**Language:** JavaScript (JSX)

## 1. What are CSS Animations?

CSS Animations allow us to animate components using predefined animation rules.

- Animation automatically starts when applied.
- We can define starting and ending styles.
- Animation can run multiple times.
- We can control its duration, speed and direction.

**Example:** A box continuously scales and rotates.

---

## 2. Basic CSS Animation Syntax

```jsx
const pulse = {
  from: {
    transform: [{ scale: 0.6 }, { rotateZ: "-15deg" }],
  },
  to: {
    transform: [{ scale: 1.2 }, { rotateZ: "15deg" }],
  },
};
```

Apply animation to `Animated.View`:

```jsx
<Animated.View
  style={{
    animationName: pulse,
    animationDuration: "1s",
    animationIterationCount: "infinite",
    animationTimingFunction: "ease-in-out",
    animationDirection: "alternate",
  }}
/>
```

**Important:** `animationName` accepts the animation definition object.

---

## 3. Animation Properties

### 3.1 animationName

Defines which animation should run.

```jsx
animationName: pulse;
```

Here, `pulse` contains the animation's starting and ending styles.

### 3.2 animationDuration

Defines how much time one animation cycle takes.

```jsx
animationDuration: "1s";
```

- `"1s"` = 1 second.
- `"500ms"` = 500 milliseconds.
- Higher duration = Slower animation.
- Lower duration = Faster animation.

### 3.3 animationIterationCount

Defines how many times the animation runs.

```jsx
animationIterationCount: "infinite";
```

| Value        | Meaning           |
| ------------ | ----------------- |
| `1`          | Runs once         |
| `2`          | Runs twice        |
| `3`          | Runs three times  |
| `"infinite"` | Runs continuously |

### 3.4 animationTimingFunction

Controls the speed curve of the animation.

```jsx
animationTimingFunction: "ease-in-out";
```

| Value         | Behaviour                             |
| ------------- | ------------------------------------- |
| `linear`      | Constant speed                        |
| `ease`        | Starts slowly, speeds up, ends slowly |
| `ease-in`     | Starts slowly                         |
| `ease-out`    | Ends slowly                           |
| `ease-in-out` | Starts and ends slowly                |

**In our example:** The box starts slowly, speeds up in the middle and slows down near the end.

### 3.5 animationDirection

Defines the direction in which the animation plays.

```jsx
animationDirection: "alternate";
```

| Value               | Behaviour              |
| ------------------- | ---------------------- |
| `normal`            | Forward direction      |
| `reverse`           | Backward direction     |
| `alternate`         | Forward, then backward |
| `alternate-reverse` | Backward, then forward |

**In our example:**

- First cycle: Scale `0.6` → `1.2`, rotate `-15deg` → `15deg`.
- Second cycle: Scale `1.2` → `0.6`, rotate `15deg` → `-15deg`.
- This continues because iteration count is infinite.

---

## 4. Understanding Our Pulse Animation

Our animation has two states:

### Starting State – `from`

```jsx
from: {
  transform: [
    { scale: 0.6 },
    { rotateZ: "-15deg" },
  ],
}
```

- `scale: 0.6` → Box starts smaller.
- `rotateZ: "-15deg"` → Box starts rotated to the left.

### Ending State – `to`

```jsx
to: {
  transform: [
    { scale: 1.2 },
    { rotateZ: "15deg" },
  ],
}
```

- `scale: 1.2` → Box becomes larger.
- `rotateZ: "15deg"` → Box rotates to the right.

Reanimated interpolates the values between these two states.

---

## 5. Quick Revision

| Property                  | Purpose                     |
| ------------------------- | --------------------------- |
| `animationName`           | Selects animation           |
| `animationDuration`       | Controls animation time     |
| `animationIterationCount` | Controls repetitions        |
| `animationTimingFunction` | Controls speed curve        |
| `animationDirection`      | Controls playback direction |
| `from`                    | Starting animation state    |
| `to`                      | Ending animation state      |
| `scale`                   | Changes size                |
| `rotateZ`                 | Rotates around Z-axis       |

### Important Points

1. CSS Animations are declarative.
2. `from` represents the starting state.
3. `to` represents the ending state.
4. `animationDuration` controls one cycle's duration.
5. `infinite` repeats the animation continuously.
6. `alternate` reverses the direction on every alternate cycle.
7. `ease-in-out` makes the beginning and ending slower.

**Remember:** In this example, one complete forward cycle takes 1 second and one backward cycle also takes 1 second. Therefore, one complete forward + backward movement takes approximately 2 seconds.

---
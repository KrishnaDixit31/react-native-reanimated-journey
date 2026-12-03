# Lecture – Applying Animation Modifiers

## 1. What are Animation Modifiers?

- Animation modifiers help customize and combine animations.
- They allow us to repeat, sequence, and delay animations.
- Reanimated provides three built-in modifiers:

| Modifier          | Purpose                          |
| ---------------- | -------------------------------- |
| `withRepeat()`   | Repeat an animation              |
| `withSequence()` | Run animations one after another |
| `withDelay()`    | Start an animation after a delay |

---

## 2. `withRepeat()`

Repeats an animation a specified number of times or indefinitely.

### Syntax

```jsx
withRepeat(animation, numberOfReps, reverse);
```

**Parameters:**

- `animation`: Animation to repeat, e.g. `withTiming()`.
- `numberOfReps`: Number of repetitions.
  - Positive number: Repeat a specified number of times.
  - `0` or negative number: Repeat indefinitely.
- `reverse`:
  - `true`: Alternate between forward and reverse directions.
  - `false`: Repeat in the same direction.

### Example

```jsx
offset.value = withRepeat(withTiming(50), 5, true);
```

- Moves from the starting position towards `50`.
- Repeats the animation 5 times.
- With `reverse: true`, it moves back and forth.

**Important:** `withRepeat()` alone does not necessarily return the element to its original position after completion. Use `withSequence()` if you want to control the ending position.

---

## 3. `withSequence()`

Runs multiple animations one after another.

- The next animation starts only after the previous animation finishes.
- Animations execute in the order they are passed.
- Useful for creating multi-step animations.

### Syntax

```jsx
withSequence(animation1, animation2, animation3);
```

### Example

```jsx
offset.value = withSequence(withTiming(50), withTiming(0));
```

**Execution:**

1. Move to `50`.
2. After completion, return to `0`.

---

## 4. `withDelay()`

Delays the start of an animation by a specified duration.

### Syntax

```jsx
withDelay(delayMS, animation);
```

**Parameters:**

- `delayMS`: Delay duration in milliseconds.
- `animation`: Animation that should start after the delay.

### Example

```jsx
offset.value = withDelay(500, withTiming(50));
```

- Wait for 500ms.
- Then animate the element to `50`.

**Remember:** `withDelay()` delays the animation; it does not change the animation's duration.

---

## 5. Combining Modifiers – Shake Animation

We can combine all three modifiers to create a shake animation.

### Complete Code

```jsx
const OFFSET = 40;
const TIME = 250;
const DELAY = 400;

const handleShake = () => {
  offset.value = withDelay(
    DELAY,
    withSequence(
      // Step 1: Move to the left
      withTiming(-OFFSET, {
        duration: TIME / 2,
      }),

      // Step 2: Shake between left and right
      withRepeat(
        withTiming(OFFSET, {
          duration: TIME,
        }),
        5,
        true,
      ),

      // Step 3: Return to the center
      withTiming(0, {
        duration: TIME / 2,
      }),
    ),
  );
};
```

### Step-by-Step Execution

**Step 1 – Delay**

```jsx
withDelay(DELAY, ...)
```

- Waits for 400ms before starting the animation.

**Step 2 – Initial movement**

```jsx
withTiming(-OFFSET, {
  duration: TIME / 2,
});
```

- Moves the element from `0` to `-40`.
- Takes 125ms.

**Step 3 – Shake**

```jsx
withRepeat(withTiming(OFFSET, { duration: TIME }), 5, true);
```

- Moves between `-40` and `40`.
- Repeats 5 times.
- `reverse: true` makes the movement alternate in direction.
- Each timing animation uses 250ms.

**Step 4 – Reset**

```jsx
withTiming(0, {
  duration: TIME / 2,
});
```

- Moves the element back to its original position (`0`).
- Takes 125ms.

### Animation Flow

```text
Button Press
     |
     v
Wait 400ms
     |
     v
Move to -40 (125ms)
     |
     v
Shake 5 times
Between -40 and +40
     |
     v
Return to 0 (125ms)
     |
     v
Animation Complete
```

### Duration Calculation

| Step                         |   Duration |
| ---------------------------- | ---------: |
| Delay                        |      400ms |
| Initial movement             |      125ms |
| Repeat animation (5 × 250ms) |     1250ms |
| Final movement               |      125ms |
| **Total**                    | **1900ms** |

---

## 6. Important Concepts to Remember

| Function         | Remember it as        |
| ---------------- | --------------------- |
| `withTiming()`   | Smooth movement       |
| `withRepeat()`   | Repeat movement       |
| `withSequence()` | Step-by-step movement |
| `withDelay()`    | Wait before movement  |

### Combining Modifiers

Modifiers can be nested inside each other:

```jsx
withDelay(
  400,
  withSequence(
    withTiming(-40),
    withRepeat(withTiming(40), 5, true),
    withTiming(0),
  ),
);
```

- `withDelay()` controls when the animation starts.
- `withSequence()` controls the animation order.
- `withRepeat()` controls repeated movement.
- `withTiming()` controls how smoothly the value changes.

---

## 7. Quick Revision

- **Repeat:** Use `withRepeat()` to repeat an animation.
- **Reverse:** Set the third argument of `withRepeat()` to `true` for alternating movement.
- **Sequence:** Use `withSequence()` when animations must run one after another.
- **Delay:** Use `withDelay()` to wait before starting an animation.
- **Reset:** Add a final animation in `withSequence()` to return to the original value.
- **Nesting:** Modifiers can be combined to create complex animations.

### Official Documentation

[React Native Reanimated – Applying Modifiers](https://docs.swmansion.com/react-native-reanimated/docs/fundamentals/applying-modifiers)

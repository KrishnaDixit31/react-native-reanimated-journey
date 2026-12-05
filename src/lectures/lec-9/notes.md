# Lecture – CSS Transition Delay

## 1. What is `transitionDelay`?

- `transitionDelay` specifies how long to wait before a CSS transition starts.
- It controls the starting time of an animation.
- It works alongside `transitionProperty` and `transitionDuration`.
- Default value is `0` (no delay).

## 2. Syntax

```jsx
<Animated.View
  style={{
    transitionProperty: "width",
    transitionDuration: 500,
    transitionDelay: 300,
  }}
/>
```

- `transitionProperty`: Specifies which property to animate.
- `transitionDuration`: Animation takes 500ms to complete.
- `transitionDelay`: Animation waits 300ms before starting.

## 3. Supported Values

| Value             | Meaning                                  |
| ----------------- | ---------------------------------------- |
| `500`             | 500 milliseconds delay                   |
| `"300ms"`         | 300 milliseconds delay                   |
| `"3s"`            | 3 seconds delay                          |
| `"-150ms"`        | Starts partway through the transition    |
| `["300ms", "1s"]` | Different delays for multiple properties |

- Numeric values represent milliseconds.
- String values can use `ms` or `s` units.

## 4. Multiple Properties with Different Delays

```jsx
<Animated.View
  style={{
    transitionProperty: ["width", "transform", "borderRadius"],
    transitionDelay: ["300ms", "1s", 500],
  }}
/>
```

Each delay corresponds to the property at the same index.

| Property       |    Delay |
| -------------- | -------: |
| `width`        |    300ms |
| `transform`    | 1 second |
| `borderRadius` |    500ms |

## 5. Negative Transition Delay

- Negative delay makes a transition start as if some time has already elapsed.
- The animation does not wait before starting.
- It begins partway through its transition.

**Example:**

```jsx
transitionDuration: "10s",
transitionDelay: "-5s",
```

The transition starts as if 5 seconds have already passed in a 10-second animation.

## 6. Understanding Lecture Code

```jsx
transitionProperty: ["transform"],
transitionDuration: 300,
transitionDelay: 80 * id,
```

- `transform` is the property being animated.
- Every box has a transition duration of 300ms.
- `80 * id` calculates a different delay for each box.

### Delay Calculation

| Box    |  id | Delay | Duration |
| ------ | --: | ----: | -------: |
| First  |   0 |   0ms |    300ms |
| Second |   1 |  80ms |    300ms |
| Third  |   2 | 160ms |    300ms |

**Result:**

- First box starts immediately.
- Second box starts after 80ms.
- Third box starts after 160ms.
- All boxes animate for 300ms.

This creates a **Staggered Animation Effect**, where multiple elements animate one after another with a small delay.

## 7. Important Points to Remember

- `transitionDelay` controls when an animation starts.
- `transitionDuration` controls how long an animation takes.
- `transitionProperty` specifies which properties should animate.
- Multiple properties can have different delays using an array.
- Array values correspond to properties by index.
- Negative delay starts the transition partway through its animation.
- Numeric delay values represent milliseconds.

## Quick Revision

| Property             | Purpose                       |
| -------------------- | ----------------------------- |
| `transitionProperty` | Which property to animate?    |
| `transitionDuration` | How long will animation take? |
| `transitionDelay`    | When will animation start?    |

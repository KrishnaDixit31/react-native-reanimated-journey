# React Native Reanimated – transitionTimingFunction

## 1. What is transitionTimingFunction?

`transitionTimingFunction` controls **how intermediate values are calculated during a transition**.

It defines the speed pattern of an animation.

For example, when width changes from `100px` to `300px`, the timing function decides how that change happens.

```jsx
transitionProperty: "width",
transitionDuration: "3s",
transitionTimingFunction: "linear",
```

Default value: `ease`

## 2. Predefined Timing Functions

These timing functions are available as strings.

| Function      | Behavior                                |
| ------------- | --------------------------------------- |
| `linear`      | Constant speed from start to finish     |
| `ease`        | Starts slow, speeds up, then slows down |
| `ease-in`     | Starts slow and accelerates             |
| `ease-out`    | Starts fast and slows down              |
| `ease-in-out` | Starts slow, speeds up, then slows down |
| `step-start`  | Jumps instantly at the start            |
| `step-end`    | Jumps instantly at the end              |

**Syntax:**

```jsx
transitionTimingFunction: "ease-in-out",
```

## 3. Parametrized Timing Functions

These functions allow us to customize animation behavior.

### A. cubicBezier()

Creates a custom easing curve using four control points.

**Syntax:**

```jsx
import Animated, {
  cubicBezier,
} from "react-native-reanimated";

transitionTimingFunction: cubicBezier(x1, y1, x2, y2),
```

Example:

```jsx
transitionTimingFunction: cubicBezier(0.25, 0.1, 0.5, 2),
```

- `x1, y1` = First control point.
- `x2, y2` = Second control point.

**Use:** When predefined easing functions are not enough and you need a custom animation curve.

### B. linear()

Creates a custom linear timing function using multiple control points.

**Syntax:**

```jsx
import Animated, {
  linear,
} from "react-native-reanimated";

transitionTimingFunction: linear(point1, point2, point3),
```

Example:

```jsx
transitionTimingFunction: linear(0, [0.25, "75%"], 1),
```

- The first value represents the starting progress.
- The last value represents the ending progress.
- Intermediate points control how progress changes.
- X coordinates can be specified or automatically calculated.

**Use:** When you want to customize linear animation progression using multiple points.

### C. steps()

Divides an animation into a fixed number of equal steps instead of changing continuously.

**Syntax:**

```jsx
import Animated, {
  steps,
} from "react-native-reanimated";

transitionTimingFunction: steps(numberOfSteps, modifier),
```

Example:

```jsx
transitionTimingFunction: steps(5, "jump-end"),
```

**Meaning:**

- `5` = Animation is divided into 5 steps.
- `"jump-end"` = The final jump occurs at the end of the transition.

Important: `jump-end` does NOT mean only one jump at the last point. Every step has a sudden change at its boundary, and the final jump occurs at the end.

### Steps Modifiers

| Modifier     | Meaning                                |
| ------------ | -------------------------------------- |
| `jump-start` | First jump occurs at the start         |
| `jump-end`   | Final jump occurs at the end (default) |
| `jump-none`  | No jump at either endpoint             |
| `jump-both`  | Adds jumps at both endpoints           |
| `start`      | Alias for `jump-start`                 |
| `end`        | Alias for `jump-end`                   |

**Remember:**

- `steps()` = Discrete (step-by-step) animation.
- `linear` / `ease` = Continuous animation.
- Jump means a sudden change in value, not a smooth change.

## 4. Multiple Timing Functions

You can apply different timing functions to different animated properties.

**Syntax:**

```jsx
transitionProperty: ["width", "transform", "borderRadius"],

transitionTimingFunction: [
  "linear",
  steps(60, "jump-none"),
  "ease-in-out",
],
```

Each timing function corresponds to its respective property in the same order.

## 5. Important Transition Properties

| Property                   | Purpose                                  |
| -------------------------- | ---------------------------------------- |
| `transitionProperty`       | Specifies which property should animate  |
| `transitionDuration`       | Defines how long the transition takes    |
| `transitionTimingFunction` | Defines the animation's speed pattern    |
| `transitionDelay`          | Defines when the transition should start |

## 6. Key Takeaways

- `transitionTimingFunction` controls how intermediate values change during a transition.
- Default timing function is `ease`.
- `linear` provides constant speed.
- `cubicBezier()` creates custom easing curves.
- `linear()` creates custom linear progressions.
- `steps()` creates step-by-step animations.
- Multiple timing functions can be applied to multiple properties.

## Quick Revision

| Requirement               | Function                      |
| ------------------------- | ----------------------------- |
| Constant speed            | `"linear"`                    |
| Smooth animation          | `"ease-in-out"`               |
| Custom easing curve       | `cubicBezier(x1, y1, x2, y2)` |
| Custom linear progression | `linear(...)`                 |
| Step-by-step animation    | `steps(5, "jump-end")`        |
| Instant jump at start     | `"step-start"`                |
| Instant jump at end       | `"step-end"`                  |

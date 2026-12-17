# Reanimated – Interpolation, Interpolated Color & Clamp

## 1. What is Interpolation?

- Interpolation means converting a value from one range to another range.
- In Reanimated, `interpolate()` maps an input value to a corresponding output value.
- Commonly used to control opacity, scale, position, rotation, etc.

**Important:** `interpolate()` does not animate a value itself. It calculates an output based on an input value.

## 2. Syntax

```jsx
interpolate(value, inputRange, outputRange);
```

| Parameter     | Description                 |
| ------------- | --------------------------- |
| `value`       | Current animated value      |
| `inputRange`  | Range of input values       |
| `outputRange` | Corresponding output values |

## 3. How does it work?

```jsx
const opacity = interpolate(progress.value, [0, 100], [0, 1]);
```

| Input | Output |
| ----: | -----: |
|     0 |      0 |
|    25 |   0.25 |
|    50 |    0.5 |
|    75 |   0.75 |
|   100 |      1 |

- Input increases → Output increases.
- Interpolation uses linear mapping by default.
- Output changes proportionally to the input.

## 4. Reverse Interpolation

```jsx
interpolate(progress.value, [0, 100], [100, 0]);
```

| Input | Output |
| ----: | -----: |
|     0 |    100 |
|    25 |     75 |
|    50 |     50 |
|    75 |     25 |
|   100 |      0 |

Here, output decreases as input increases.

## 5. interpolateColor()

- `interpolateColor()` maps a numeric input range to a color range.
- It smoothly transitions between colors based on an animated value.
- Used for background color, text color, and other color animations.

### Syntax

```jsx
interpolateColor(value, inputRange, outputRange, colorSpace, options);
```

### Example

```jsx
const animatedStyle = useAnimatedStyle(() => ({
  backgroundColor: interpolateColor(
    progress.value,
    [0, 100],
    ["tomato", "green"],
  ),
}));
```

| Input | Output             |
| ----: | ------------------ |
|     0 | tomato             |
|    25 | Intermediate color |
|    50 | Middle color       |
|    75 | Intermediate color |
|   100 | green              |

- Input increases → Color gradually changes from tomato to green.
- Supports multiple colors using corresponding input and output ranges.
- Returns a color value that can be used in animated styles.

### Color Spaces

`interpolateColor()` supports three color spaces:

| Color Space | Description                                                                                |
| ----------- | ------------------------------------------------------------------------------------------ |
| `RGB`       | Interpolates red, green and blue channels. Default.                                        |
| `HSV`       | Interpolates hue, saturation and value.                                                    |
| `LAB`       | Interpolates using the LAB color space, designed to better reflect human color perception. |

### Additional Options

**1. Gamma Correction**

- RGB interpolation uses gamma correction by default (`gamma: 2.2`).
- Helps produce more visually accurate color transitions.
- Can be disabled using `gamma: 1`.

**2. HSV Correction**

- HSV interpolation can sometimes produce unexpected color transitions.
- `useCorrectedHSVInterpolation` helps correct hue interpolation.
- Default value is `true`.

## 6. interpolate() vs interpolateColor()

| `interpolate()`                         | `interpolateColor()`                  |
| --------------------------------------- | ------------------------------------- |
| Maps numbers to numbers                 | Maps numbers to colors                |
| Returns a number                        | Returns a color string                |
| Controls opacity, scale, position, etc. | Controls backgroundColor, color, etc. |
| Numeric output range                    | Color output range                    |

## 7. clamp()

- `clamp()` limits a value within a specified minimum and maximum range.
- If the value is below the minimum, it returns the minimum.
- If the value is above the maximum, it returns the maximum.
- If the value is already within the range, it returns the original value.

### Syntax

```jsx
import { clamp } from "react-native-reanimated";

const result = clamp(sv.value, 0, 100);
```

### Example

```jsx
clamp(value, 0, 100);
```

| Input | Output |
| ----: | -----: |
|   -20 |      0 |
|     0 |      0 |
|    50 |     50 |
|   100 |    100 |
|   150 |    100 |

**Remember:** `clamp()` ensures a value never goes outside the specified range.

### Where is clamp() useful?

- Limiting a slider value between minimum and maximum.
- Preventing animations from moving beyond boundaries.
- Restricting gesture-based movement.
- Keeping animated values within a safe range.

### clamp() vs Extrapolation.CLAMP

| `clamp()`                 | `Extrapolation.CLAMP`                                  |
| ------------------------- | ------------------------------------------------------ |
| Limits a numeric value    | Controls interpolation outside inputRange              |
| Works directly on a value | Used as an option in `interpolate()`                   |
| Returns a clamped number  | Keeps interpolated output within its output boundaries |

## 8. Where is Interpolation used?

- **Opacity:** Fade-in and fade-out effects.
- **Scale:** Increase or decrease component size.
- **Translation:** Control movement based on animated values.
- **Scroll animations:** Change header size or opacity while scrolling.
- **Parallax effect:** Move background and foreground at different speeds.
- **Rotation:** Map input values to rotation angles.
- **Color transitions:** Gradually change background or text colors.

## 9. withTiming vs interpolate

| withTiming()              | interpolate()                    |
| ------------------------- | -------------------------------- |
| Animates a value          | Maps a value to another range    |
| Changes value over time   | Calculates output based on input |
| Controls animation timing | Controls output mapping          |

**Remember:** `withTiming()` moves the value, while `interpolate()` transforms that value.

## 10. Extrapolation

Extrapolation defines what happens when the input value goes outside the given `inputRange`.

Three main options:

| Type       | Behaviour                                          |
| ---------- | -------------------------------------------------- |
| `CLAMP`    | Keeps output within output range boundaries        |
| `EXTEND`   | Continues the mapping beyond the range             |
| `IDENTITY` | Returns the original input value outside the range |

### Example

```jsx
interpolate(progress.value, [0, 100], [0, 1], Extrapolation.CLAMP);
```

- `CLAMP` is useful when opacity should never go below `0` or above `1`.
- Default extrapolation is `EXTEND`.

## 11. Common Mistakes

- `width` is `undefined` → calculations can produce `NaN`.
- Incorrect `inputRange` → unexpected output.
- Incorrect `outputRange` → unexpected animation behaviour.
- `interpolate()` alone does not start an animation.
- Always ensure input values and ranges are valid numbers.
- For `interpolateColor()`, make sure the input range matches the animated value.
- Use `useWindowDimensions()` when screen dimensions may change.

## 12. Quick Revision

- `interpolate()` = Input range → Numeric output range.
- `interpolateColor()` = Input range → Color output range.
- `clamp()` = Restricts a number within a specified range.
- `inputRange` defines input boundaries.
- `outputRange` defines corresponding output boundaries.
- Both interpolation functions perform linear mapping by default.
- Neither interpolation function animates by itself.
- `Extrapolation.CLAMP` prevents output from exceeding defined boundaries.
- `interpolateColor()` supports RGB, HSV and LAB color spaces.

## 13. Interview Answers

**interpolate():** A utility in React Native Reanimated that maps an input value from one range to another, allowing us to control animation properties like opacity, scale, and translation.

**interpolateColor():** A utility that maps an animated numeric value to a color range, allowing smooth color transitions based on the animated value.

**clamp():** A utility that restricts a numeric value within a specified minimum and maximum range.

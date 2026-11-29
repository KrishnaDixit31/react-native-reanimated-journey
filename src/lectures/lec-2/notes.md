# Lecture 02 – Animating Styles & Props

## 1. Inline Styling

- Shared values ko directly component ke `style` mein pass kar sakte hain.
- Simple animations ke liye useful hai.
- Limitation: `.value` access karke mathematical operations directly perform nahi kar sakte.

```jsx
<Animated.View style={{ width }} />

// Incorrect: Mathematical operation won't work
<Animated.View style={{ width: width * 5 }} />
```

## 2. useAnimatedStyle()

- Animated styles define karne ke liye use hota hai.
- Shared value ki actual value `.value` se access kar sakte hain.
- Mathematical operations, conditions aur complex animation logic support karta hai.
- Animation-related styling ko ek place par maintain karta hai.

```jsx
const animationStyle = useAnimatedStyle(() => ({
  transform: [{ translateX: translateX.value * 2 }],
}));
```

## 3. Animating Styles vs Props

**Styles:** Component ke `style` object ke through animate hote hain.

Examples: `width`, `height`, `opacity`, `color`, `transform`.

**Props:** Component ko directly props ke through pass hote hain, `style` object ke through nahi.

Example: SVG Circle ka `r`, `cx`, `cy`, `fill`.

## 4. useAnimatedProps()

- Component ke non-style props ko animate karne ke liye use hota hai.
- Shared value ki `.value` access kar sakte hain.
- Returned object ko `animatedProps` mein pass karte hain.

```jsx
const animatedProps = useAnimatedProps(() => ({
  r: radius.value,
}));

<AnimatedCircle animatedProps={animatedProps} />;
```

## 5. createAnimatedComponent()

- Custom ya third-party components ko animatable banata hai.
- Example: `react-native-svg` ka Circle.

```jsx
import Animated from "react-native-reanimated";
import { Circle } from "react-native-svg";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);
```

## 6. Important Hooks & APIs

| API                         | Purpose                    |
| --------------------------- | -------------------------- |
| `useSharedValue()`          | Animation value store      |
| `.value`                    | Access/update shared value |
| `useAnimatedStyle()`        | Animate styles             |
| `useAnimatedProps()`        | Animate component props    |
| `withSpring()`              | Spring animation           |
| `createAnimatedComponent()` | Make component animatable  |

---

## Quick Revision

1. Inline shared values → Simple animations.
2. `useAnimatedStyle()` → Complex style animations.
3. `useAnimatedProps()` → Non-style prop animations.
4. `createAnimatedComponent()` → Make third-party components animatable.
5. `.value` → Access the actual shared value.
6. `transform` → Each property must have its own object.

**Practice Assignment:** Create an animated SVG Circle whose radius increases on button press using `useAnimatedProps()`.

## Next Topic

Customizing Animation – `withTiming()`, `withSpring()` configurations and Easing functions.

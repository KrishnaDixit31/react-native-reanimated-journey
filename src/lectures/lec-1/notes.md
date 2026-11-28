# Lecture 01 – Your First Animation

## 1. Animated Component

- `Animated` object React Native ke built-in components ko animation support deta hai.
- Examples: `Animated.View`, `Animated.ScrollView`, `Animated.FlatList`.

## 2. Shared Values – `useSharedValue()`

- Animation-related values store karne ke liye use hota hai.
- Component ke andar define karte hain, just like React Hooks.
- Supports: `number`, `string`, `boolean`, `array`, `object`.
- Value ko `.value` se access aur update karte hain.

```jsx
const width = useSharedValue(100);

// Update value
width.value = 200;
```

## 3. Spring Animation – `withSpring()`

- Smooth, bouncy spring animation create karta hai.
- Shared value ko current value se target value tak animate karta hai.

```jsx
width.value = withSpring(200);
```

## 4. Random Animation

```jsx
width.value = withSpring(Math.random() * 100 + 50);
```

- `Math.random()` → Random number between 0 and 1.
- `* 100` → Range ko 0–100 karta hai.
- `+ 50` → Final range 50–150 hoti hai.

## 5. Important Concepts

| Concept            | Purpose                    |
| ------------------ | -------------------------- |
| `Animated.View`    | Animatable View            |
| `useSharedValue()` | Store animation value      |
| `.value`           | Access/update shared value |
| `withSpring()`     | Spring-based animation     |
| `Math.random()`    | Generate random value      |

## Quick Revision

1. `Animated` components ko animation-compatible banata hai.
2. `useSharedValue()` animation values store karta hai.
3. `.value` se shared value access/update hoti hai.
4. `withSpring()` spring effect ke saath value animate karta hai.
5. Shared values update hone par related animated styles update ho sakti hain.

**Practice:** Button press karne par box ki width randomly 50–150 pixels ke beech animate karo.

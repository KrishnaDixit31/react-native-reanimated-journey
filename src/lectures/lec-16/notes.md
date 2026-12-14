# React Native Reanimated – Core APIs & Animation Control

**Version:** Reanimated 4.x  
**Code:** JavaScript / JSX  
**Current project version:** Reanimated 4.5.1

---

## 1. `useSharedValue()`

**Purpose:** Store values that can change without triggering React re-renders. Mainly used to control animations.

### Syntax

```jsx
const offset = useSharedValue(0);

// Read
console.log(offset.value);

// Update
offset.value = 100;
offset.value += 10;
```

### Important Points

- Access value using `.value`.
- Changing a Shared Value does not trigger React re-render.
- Supports numbers, strings, booleans, arrays and objects.
- Don't read or modify `.value` during component rendering.
- With React Compiler, prefer `.get()` and `.set()` where appropriate.

---

## 2. `useAnimatedStyle()`

**Purpose:** Animate component styles such as opacity, scale, rotation and position.

### Syntax

```jsx
const animatedStyle = useAnimatedStyle(() => ({
  transform: [{ translateX: offset.value }],
  opacity: offset.value > 0 ? 1 : 0.5,
}));

return <Animated.View style={[styles.box, animatedStyle]} />;
```

### Important Points

- Used with `Animated` components.
- Callback returns a style object.
- Automatically updates when dependent Shared Values change.
- Keep static styles in `StyleSheet`.
- Don't modify Shared Values inside `useAnimatedStyle`.
- Animated styles take priority over static styles for overlapping properties.

---

## 3. `useAnimatedProps()`

**Purpose:** Animate component props instead of styles.

### Syntax

```jsx
const animatedProps = useAnimatedProps(() => ({
  opacity: progress.value,
}));

return <Animated.View animatedProps={animatedProps} />;
```

### Important Points

- `useAnimatedStyle` → Animates styles.
- `useAnimatedProps` → Animates component props.
- Useful for third-party components like SVG components.
- Animated props depend on the component's supported properties.
- Adapters can be used to transform props when required.

---

## 4. `useAnimatedRef()`

**Purpose:** Create a reference to an Animated component for operations like measuring and scrolling.

### Syntax

```jsx
const animatedRef = useAnimatedRef();

return <Animated.View ref={animatedRef} />;
```

### Important Points

- Pass the reference using the `ref` prop.
- `animatedRef.current` provides the component reference on the JS thread.
- Reference becomes available after the component mounts.
- Useful with `measure()`, `scrollTo()` and `useScrollOffset()`.
- `.current` is not available on the UI thread.

---

## 5. `useDerivedValue()`

**Purpose:** Create a new reactive Shared Value based on existing Shared Values.

### Syntax

```jsx
const width = useSharedValue(100);

const height = useDerivedValue(() => {
  return width.value * 2;
});
```

### Important Points

- Automatically updates when dependent Shared Values change.
- Executes as a worklet on the UI thread.
- Returns a read-only Shared Value.
- Don't manually modify its value.

**Use case:** Calculate opacity, height or other values from existing animated values.

---

## 6. `createAnimatedComponent()`

**Purpose:** Convert a normal React Native component into an Animated component.

### Syntax

```jsx
import Animated from "react-native-reanimated";
import { TextInput } from "react-native";

const AnimatedInput = Animated.createAnimatedComponent(TextInput);

// Usage
<AnimatedInput style={animatedStyle} />;
```

### Important Points

- Useful when a component doesn't have a built-in Animated version.
- Supports animated styles and props.
- Custom function components should use `React.forwardRef()`.

### Common Built-in Components

```jsx
Animated.View;
Animated.Text;
Animated.Image;
Animated.ScrollView;
Animated.FlatList;
```

---

## 7. `cancelAnimation()`

**Purpose:** Cancel a running animation associated with a Shared Value.

### Syntax

```jsx
import {
  useSharedValue,
  cancelAnimation,
  withTiming,
} from "react-native-reanimated";

const offset = useSharedValue(0);

// Start animation
offset.value = withTiming(200, {
  duration: 2000,
});

// Cancel animation
cancelAnimation(offset);
```

### Important Points

- Takes a Shared Value as an argument.
- Works with animations like `withTiming()` and `withSpring()`.
- If no animation is running, it does nothing.
- Shared Value remains at its current value after cancellation.
- To animate again, assign a new animation.

---

## 8. `Animated.Text`

**Purpose:** Animated version of React Native's normal `Text` component.

### Syntax

```jsx
import Animated from "react-native-reanimated";

<Animated.Text style={animatedStyle}>Hello World</Animated.Text>;
```

### Important Points

- Works like normal React Native `Text`.
- Supports animated styles and supported props.
- Can animate properties such as opacity, scale and color.

### Direct Shared Value as Children

```jsx
const count = useSharedValue(0);

<Animated.Text>{count}</Animated.Text>;
```

**Version compatibility:**

- Direct Shared Value children support introduced in Reanimated 4.8.0.
- Use an appropriate animated text approach for older versions.

---

# Animation Control

## 9. `animationPlayState`

**Purpose:** Control whether a CSS animation is running or paused.

### Syntax

```jsx
const [isPaused, setIsPaused] = useState(false);

<Animated.View
  style={{
    animationName: {
      from: { width: 120 },
      to: { width: 240 },
    },
    animationDuration: "2s",
    animationPlayState: isPaused ? "paused" : "running",
  }}
/>;
```

### Values

| Value     | Meaning                                |
| --------- | -------------------------------------- |
| `running` | Animation continues running.           |
| `paused`  | Animation pauses at its current state. |

### Important Points

- Default value: `running`.
- Set `paused` to temporarily pause an animation.
- Set `running` to continue the paused animation.
- Used with CSS animations (`animationName`).
- Supports multiple animations through an array.

### Multiple Animations

```jsx
animationName: [bounceIn, move],

animationPlayState: [
  "paused",
  "running",
],
```

Here:

- `bounceIn` → Paused.
- `move` → Running.

---

## 10. `animationPlayState` vs `cancelAnimation()`

Both control animations, but they work differently.

| Feature    | animationPlayState     | cancelAnimation()       |
| ---------- | ---------------------- | ----------------------- |
| Type       | CSS animation property | Reanimated function     |
| Purpose    | Play / Pause           | Cancel                  |
| Works with | CSS animations         | Shared Value animations |
| Pause      | Yes                    | No                      |
| Resume     | Set `running`          | Assign a new animation  |
| Target     | CSS animation          | Specific Shared Value   |

### Example 1: Pause / Resume CSS Animation

```jsx
animationPlayState: isPaused ? "paused" : "running";
```

Use when you want to temporarily pause an animation and continue it later.

### Example 2: Cancel Shared Value Animation

```jsx
cancelAnimation(offset);
```

Use when you want to cancel an animation running on a Shared Value.

**Remember:**

- `animationPlayState` = Temporarily pause or continue.
- `cancelAnimation` = Cancel a running Shared Value animation.
- Both are different APIs and are not interchangeable.

---

# Quick Revision Table

| API                       | Main Purpose                         |
| ------------------------- | ------------------------------------ |
| `useSharedValue`          | Store animated values                |
| `useAnimatedStyle`        | Animate styles                       |
| `useAnimatedProps`        | Animate props                        |
| `useAnimatedRef`          | Create animated component reference  |
| `useDerivedValue`         | Calculate reactive values            |
| `createAnimatedComponent` | Convert normal component to Animated |
| `cancelAnimation`         | Cancel running animation             |
| `Animated.Text`           | Animate text                         |
| `animationPlayState`      | Pause / Resume CSS animation         |

---

# Important Points to Remember

1. Shared Values are the foundation of Reanimated animations.
2. `.value` is used to access or update Shared Values.
3. `useAnimatedStyle` is for styles; `useAnimatedProps` is for props.
4. Never modify Shared Values inside `useAnimatedStyle`.
5. `useDerivedValue` returns a read-only Shared Value.
6. `createAnimatedComponent` is useful for custom or third-party components.
7. `cancelAnimation` takes a Shared Value, not an animation function.
8. `animationPlayState` controls CSS animations, not `withTiming()` or `withSpring()` animations.
9. `Animated.Text` direct Shared Value children require Reanimated 4.8.0+.

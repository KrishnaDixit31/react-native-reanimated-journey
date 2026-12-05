# Lecture – CSS Transition Duration

## 1. What is `transitionDuration`?

- `transitionDuration` defines how much time a CSS transition takes to complete.
- It controls the speed of property transitions.
- It works with `transitionProperty`.
- Default value is `0` (no transition animation).

## 2. Syntax

```jsx
transitionProperty: ["width", "height"],
transitionDuration: ["300ms", "1s"],
```

- Each duration corresponds to the property at the same index.
- `width` takes `300ms` to animate.
- `height` takes `1s` to animate.

## 3. Supported Duration Values

| Value | Meaning |
|---|---|
| `500` | 500 milliseconds |
| `"300ms"` | 300 milliseconds |
| `"1s"` | 1 second |
| `["300ms", "1s"]` | Different durations for multiple properties |

- Numeric values are interpreted in milliseconds.
- String values can use `ms` or `s` units.

## 4. Multiple Properties with Different Durations

```jsx
<Animated.View
  style={{
    width: 200,
    height: 200,
    transitionProperty: ["width", "height"],
    transitionDuration: ["300ms", "1s"],
  }}
/>
```

- Both properties can animate simultaneously.
- `width` completes in 300ms.
- `height` completes in 1 second.
- Array order matters: each duration matches its corresponding property.

## 5. Dynamic Transition Duration

We can dynamically change styles using React state while `transitionDuration` controls the animation speed.

```jsx
const [toggle, setToggle] = useState(false);

<Animated.View
  style={{
    transform: [{ rotateY: toggle ? "0deg" : "180deg" }],
    borderRadius: toggle ? 16 : 0,

    transitionProperty: ["transform", "borderRadius"],
    transitionDuration: [500, "0.5s"],
  }}
/>
```

- `useState` controls which style values are applied.
- `transitionProperty` specifies which properties should animate.
- `transitionDuration` controls how long each property takes to transition.

## 6. Understanding Lecture Code

```jsx
transitionProperty: ["transform", "borderRadius"],
transitionDuration: [400 * id + 500, "0.5s"],
```

- `transform` and `borderRadius` are the properties being animated.
- `400 * id + 500` calculates a different duration for each box.
- `borderRadius` always takes 0.5 seconds.

| Box (`id`) | Transform Duration | Border Radius |
|---|---:|---:|
| First (`0`) | 500ms | 500ms |
| Second (`1`) | 900ms | 500ms |
| Third (`2`) | 1300ms | 500ms |

**Result:** All three boxes animate their transform at different speeds, creating a staggered visual effect.

## 7. Important Points to Remember

- `transitionDuration` controls animation timing, not the actual state change.
- `useState` and `useReducer` can both be used to trigger style changes.
- `transitionProperty` determines which properties should transition.
- `transitionDuration` determines how long each transition takes.
- Numeric duration values represent milliseconds.
- Duration arrays map to properties by index.
- Multiple properties can animate with different durations simultaneously.

### Quick Revision

| Property / Hook | Purpose |
|---|---|
| `useState` | Manages component state |
| `transitionProperty` | Selects properties to animate |
| `transitionDuration` | Controls transition duration |
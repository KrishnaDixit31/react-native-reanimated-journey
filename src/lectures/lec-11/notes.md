# React Native Reanimated – transitionBehavior

## 1. What is `transitionBehavior`?

`transitionBehavior` is a CSS Transition property in Reanimated that controls whether transitions are applied to **discrete properties** or not.

In simple words, it decides whether discrete properties can participate in a transition.

```js
transitionBehavior: "normal";
```

```js
transitionBehavior: "allow-discrete";
```

It has two possible values:

| Value            | Description                                                                                  |
| ---------------- | -------------------------------------------------------------------------------------------- |
| `normal`         | Discards discrete properties from the transition. Their values change immediately.           |
| `allow-discrete` | Allows discrete properties to participate in transitions. Their values change after a delay. |

**Default value:** `normal`

---

## 2. What are Discrete Properties?

Discrete properties are CSS properties that cannot smoothly interpolate between two different values.

Instead, they switch directly from one value to another at a particular point.

### Examples

| Property         | Value 1      | Value 2    |
| ---------------- | ------------ | ---------- |
| `justifyContent` | `flex-start` | `flex-end` |
| `flexDirection`  | `row`        | `column`   |
| `alignItems`     | `flex-start` | `center`   |
| `display`        | `none`       | `flex`     |
| `visibility`     | `hidden`     | `visible`  |

For example:

```js
justifyContent: "flex-start";
```

Changes to:

```js
justifyContent: "flex-end";
```

It cannot smoothly interpolate between these two values using CSS transitions.

### Continuous vs Discrete Properties

**Continuous properties:**

- Can smoothly change between values.
- Support interpolation.
- Example: `opacity`, `width`, `backgroundColor`, `transform`.

**Discrete properties:**

- Cannot smoothly interpolate between values.
- Switch directly from one value to another.
- Example: `justifyContent`, `flexDirection`, `display`.

---

## 3. Understanding `normal`

```js
transitionBehavior: "normal";
```

- Does not allow discrete properties to participate in transitions.
- Discrete property changes are applied immediately.
- Continuous properties can still transition smoothly.

Example:

```js
{
  justifyContent: "flex-end",
  transitionProperty: "justifyContent",
  transitionDuration: "1s",
  transitionBehavior: "normal",
}
```

Here, `justifyContent` changes immediately without waiting for the 1-second transition.

---

## 4. Understanding `allow-discrete`

```js
transitionBehavior: "allow-discrete";
```

- Allows discrete properties to participate in transitions.
- Discrete properties switch between their values at the midpoint of the transition.
- It does NOT make discrete properties smoothly animated.

Example:

```js
{
  justifyContent: "flex-end",
  transitionProperty: "justifyContent",
  transitionDuration: "1s",
  transitionBehavior: "allow-discrete",
}
```

Here, `justifyContent` switches around the 50% point of the transition.

For a 1-second transition:

- 0ms–500ms: Previous value.
- Around 500ms: Value switches.
- 500ms–1000ms: New value.

### Special case: `display`

The `display` property behaves differently:

- When showing an element (`none` → `flex`), it switches at the beginning.
- When hiding an element (`flex` → `none`), it switches at the end.

---

## 5. Practical Example – Comparing Both Behaviors

### Arrays

```js
const justify = ["flex-start", "space-between", "flex-end"];

const colors = ["#82cab2", "#fa7f7c", "#b58df1"];
```

### State using useState

```js
const [state, setState] = useState(0);
```

Update state:

```js
onPress={() => setState((prev) => (prev + 1) % 3)}
```

State cycle:

```text
0 → 1 → 2 → 0 → 1 → ...
```

| State | justifyContent  | Color     |
| ----- | --------------- | --------- |
| 0     | `flex-start`    | `#82cab2` |
| 1     | `space-between` | `#fa7f7c` |
| 2     | `flex-end`      | `#b58df1` |

### First Row – Normal

```js
{
  justifyContent: justify[state],
  transitionProperty: "justifyContent",
  transitionDuration: "1s",
  transitionBehavior: "normal",
}
```

Expected behavior:

- Position changes immediately.
- No transition is applied to `justifyContent`.

### Second Row – Allow-discrete

```js
{
  justifyContent: justify[state],
  transitionProperty: "justifyContent",
  transitionDuration: "1s",
  transitionBehavior: "allow-discrete",
}
```

Expected behavior:

- Position switches around the midpoint.
- No smooth movement between positions.

### Background Color Transition

```js
{
  backgroundColor: colors[state],
  transitionProperty: "backgroundColor",
  transitionDuration: "1s",
}
```

`backgroundColor` is continuously animatable, so it smoothly changes in both rows.

---

## 6. Important Difference

| Behavior                | Normal            | Allow-discrete    |
| ----------------------- | ----------------- | ----------------- |
| Continuous properties   | Smooth transition | Smooth transition |
| Discrete properties     | Immediate change  | Delayed change    |
| `justifyContent`        | Immediate switch  | Midpoint switch   |
| Smooth layout animation | No                | No                |

**Important observation:** If the first row remains at `flex-start` even after changing the state, that is not the expected behavior according to the documentation. Without a transition, `justifyContent` should still update immediately. Check the layout and state update separately.

---

## 7. Important Remarks

1. Discrete properties like `flexDirection` and `justifyContent` cannot be smoothly animated using `transitionProperty`.
2. `allow-discrete` only allows discrete properties to participate in transitions.
3. Most discrete properties switch at the midpoint of the transition.
4. `display` is an exception and switches at the beginning or end depending on the direction.
5. To smoothly animate layout changes, use **Reanimated Layout Transitions** instead.

---

## 8. Quick Revision

Remember these three things:

- `normal` → Discrete properties change immediately.
- `allow-discrete` → Discrete properties switch at the transition midpoint (except `display`).
- Neither value makes discrete properties smoothly interpolate.

### Difference between transition properties

| Property                   | Purpose                                                   |
| -------------------------- | --------------------------------------------------------- |
| `transitionProperty`       | Which properties should transition?                       |
| `transitionDuration`       | How long should the transition take?                      |
| `transitionDelay`          | When should the transition start?                         |
| `transitionTimingFunction` | How should the transition progress?                       |
| `transitionBehavior`       | Should discrete properties participate in the transition? |

# React Native Reanimated – useAnimatedReaction

## 1. What is useAnimatedReaction?

`useAnimatedReaction` is a Reanimated hook that observes changes in Shared Values and performs an action whenever the observed value changes.

**Simple meaning:**

It continuously monitors a Shared Value and automatically executes a callback when its value changes.

### Real-life example

Imagine a water tank:

- Water level = Shared Value.
- Monitoring the water level = `prepare`.
- Taking action when the water level changes = `react`.

### Syntax

```jsx
useAnimatedReaction(
  () => {
    // prepare function
  },
  (currentValue, previousValue) => {
    // react function
  },
);
```

It accepts two functions:

1. `prepare` – Determines what value to observe.
2. `react` – Executes when the prepared value changes.

---

## 2. Prepare Function

The first function is called `prepare`.

It reads and returns the Shared Value that we want to observe.

```jsx
useAnimatedReaction(
  () => {
    return width.value;
  },
  (currentValue, previousValue) => {
    // Reaction logic
  },
);
```

Here:

- `width.value` is the value being observed.
- Whenever its value changes, the `react` function is triggered.

**Remember:** The prepare function should return the value you want to monitor.

---

## 3. React Function

The second function is called `react`.

It automatically executes when the value returned by `prepare` changes.

It receives two parameters:

```jsx
(currentValue, previousValue) => {
  // Action
};
```

### currentValue

The latest value returned by the prepare function.

### previousValue

The previously returned value.

On the first execution, `previousValue` is `null`.

### Example

```jsx
const width = useSharedValue(120);

useAnimatedReaction(
  () => width.value,
  (currentValue, previousValue) => {
    console.log("Current:", currentValue);
    console.log("Previous:", previousValue);
  },
);
```

| Change        | currentValue | previousValue |
| ------------- | -----------: | ------------: |
| Initial       |          120 |          null |
| First update  |          170 |           120 |
| Second update |          220 |           170 |
| Third update  |          270 |           220 |

**Important:** During an animation, the reaction can execute repeatedly as the Shared Value changes frame by frame.

---

## 4. Practical Example – Observe Width Changes

```jsx
import { Button, View } from "react-native";
import {
  useAnimatedReaction,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

const App = () => {
  const width = useSharedValue(120);

  useAnimatedReaction(
    () => width.value,
    (currentValue, previousValue) => {
      console.log("Current:", currentValue);
      console.log("Previous:", previousValue);
    },
  );

  return (
    <View>
      <Button
        title="Increase Width"
        onPress={() => {
          width.value = withSpring(width.value + 50);
        }}
      />
    </View>
  );
};
```

When the button is clicked:

1. Width increases by 50.
2. Shared Value changes.
3. `useAnimatedReaction` detects the change.
4. The react function executes automatically.

---

## 5. Infinite Loop – Important Warning

Avoid modifying the same Shared Value inside `react` that you read inside `prepare`.

### Incorrect example

```jsx
useAnimatedReaction(
  () => width.value,
  (currentValue) => {
    width.value = currentValue + 50;
  },
);
```

### Why is this problematic?

1. `prepare` reads `width.value`.
2. `react` modifies `width.value`.
3. The value changes again.
4. The reaction gets triggered again.
5. This can create an infinite loop.

**Rule:** Avoid modifying the same Shared Value in `react` that is being observed in `prepare`.

You can safely modify a different Shared Value if needed.

---

## 6. What is measure()?

`measure()` is a Reanimated function used to measure the actual layout dimensions and position of an animated component.

It can provide:

- X position
- Y position
- Width
- Height
- Page X position
- Page Y position

### Import

```jsx
import { measure, useAnimatedRef } from "react-native-reanimated";
```

### Example

```jsx
const animatedRef = useAnimatedRef();

const measurement = measure(animatedRef);
```

The measurement object contains:

```jsx
{
  x: 10,
  y: 20,
  width: 150,
  height: 120,
  pageX: 30,
  pageY: 50,
}
```

The numbers above are only illustrative.

### Properties

| Property | Meaning                                |
| -------- | -------------------------------------- |
| `x`      | Horizontal position relative to parent |
| `y`      | Vertical position relative to parent   |
| `width`  | Actual component width                 |
| `height` | Actual component height                |
| `pageX`  | Horizontal position relative to screen |
| `pageY`  | Vertical position relative to screen   |

### Important points

- `measure()` requires an animated component reference.
- Use `useAnimatedRef()` to create the reference.
- It should generally be called inside a UI-thread worklet.
- It can return `null` if the component cannot be measured, for example before it has been mounted.
- It returns the component's current layout measurement.

---

## 7. useAnimatedReaction vs measure()

Both have different purposes.

| useAnimatedReaction                    | measure()                              |
| -------------------------------------- | -------------------------------------- |
| A Reanimated hook                      | A measurement function                 |
| Observes Shared Value changes          | Measures component layout              |
| Detects changes                        | Returns dimensions and position        |
| Uses prepare and react                 | Uses animated component reference      |
| Automatically runs reaction on changes | Does not automatically observe changes |

### Example: useAnimatedReaction

```jsx
useAnimatedReaction(
  () => width.value,
  (currentValue) => {
    console.log(currentValue);
  },
);
```

This observes the Shared Value.

### Example: measure()

```jsx
const measurement = measure(animatedRef);

if (measurement !== null) {
  console.log(measurement.width);
}
```

This reads the actual component width.

### When to use what?

**Use `useAnimatedReaction` when:**

- You want to observe Shared Value changes.
- You want to perform an action when a value changes.
- You want to compare current and previous values.

**Use `measure()` when:**

- You need actual component dimensions.
- You need component position.
- You need to calculate something based on the component's layout.

**Remember:** `useAnimatedReaction` observes values, while `measure()` measures components.

---

## 8. What is runOnJS()?

Reanimated worklets and callbacks such as `useAnimatedReaction` execute on the UI thread.

However, React state updates and normal JavaScript functions belong to the JavaScript side.

`runOnJS()` allows us to call a JavaScript function from a UI-thread worklet.

### Import

```jsx
import { runOnJS } from "react-native-worklets";
```

### Syntax

```jsx
runOnJS(functionName)(arguments);
```

### Example

```jsx
const [text, setText] = useState(120);

useAnimatedReaction(
  () => width.value,
  (currentValue) => {
    runOnJS(setText)(currentValue);
  },
);
```

### Understanding this line

```jsx
runOnJS(setText)(currentValue);
```

- `runOnJS(setText)` – Creates a function that executes `setText` on the JS thread.
- `(currentValue)` – Calls that function and passes the current value.

### Why do we need it?

Because `setText` is a React state setter, and we should not directly call it from a UI-thread worklet.

### Visual flow

```text
UI THREAD
    |
    v
useAnimatedReaction
    |
    v
Get current Shared Value
    |
    v
runOnJS(setText)(currentValue)
    |
    v
JAVASCRIPT THREAD
    |
    v
React state updates
    |
    v
Text component re-renders
```

**Remember:** `runOnJS()` is a bridge for calling normal JavaScript functions from UI-thread worklets.

---

## 11. Why shouldn't we read Shared Values during React render?

### Incorrect

```jsx
const width = useSharedValue(120);

const [text, setText] = useState(width.value);
```

This reads a Shared Value during React component rendering.

Reanimated warns against reading `.value` during render.

### Correct

```jsx
const width = useSharedValue(120);

const [text, setText] = useState(120);
```

Use the same initial value directly.

**Remember:** Don't directly read or modify Shared Values during React render.

---

## 12. withSpring() vs withTiming()

Both are used to animate Shared Values, but their behaviour is different.

### withSpring()

Creates a spring-based animation.

```jsx
width.value = withSpring(width.value + 50);
```

You can configure its physics:

```jsx
width.value = withSpring(width.value + 50, {
  stiffness: 100,
  damping: 10,
});
```

It also supports duration-based configuration:

```jsx
width.value = withSpring(width.value + 50, {
  duration: 1000,
  dampingRatio: 1,
});
```

Even with a duration, it remains a spring animation.

### withTiming()

Creates a duration-based animation controlled by an easing function.

```jsx
import { withTiming } from "react-native-reanimated";

width.value = withTiming(width.value + 50, {
  duration: 1000,
});
```

### Difference

| withSpring                                   | withTiming                          |
| -------------------------------------------- | ----------------------------------- |
| Spring-based                                 | Duration-based                      |
| Uses spring physics                          | Uses easing                         |
| Can have bounce/overshoot                    | Can have smooth controlled motion   |
| Supports duration-based spring configuration | Duration is a primary configuration |

**Remember:** Use `withSpring` for natural spring motion and `withTiming` for controlled duration-based transitions.

---

## 13. Object.assign() and Spread Operator

Sometimes you may see code like:

```jsx
style={Object.assign(
  Object.assign({}, styles.box),
  { width }
)}
```

### What is Object.assign()?

`Object.assign()` copies properties from one or more source objects into a target object.

Syntax:

```js
Object.assign(target, source);
```

### Example

```js
const first = {
  name: "Krishna",
};

const second = {
  age: 21,
};

Object.assign(first, second);

console.log(first);
```

Output:

```js
{
  name: "Krishna",
  age: 21
}
```

### Understanding the nested Object.assign()

```jsx
Object.assign(Object.assign({}, styles.box), { width });
```

Step 1:

```js
Object.assign({}, styles.box);
```

Copies the styles into a new empty object.

Step 2:

```js
Object.assign(copiedStyles, { width });
```

Adds the width property to the copied styles.

### Modern alternative: Spread Operator

Instead of nested `Object.assign()`, use:

```jsx
style={{
  ...styles.box,
  width,
}}
```

This is shorter and easier to read.

### Important: Object property order

```jsx
style={{
  ...styles.box,
  width: 200,
}}
```

The width will be 200.

But:

```jsx
style={{
  width: 200,
  ...styles.box,
}}
```

If `styles.box` contains a width property, its value will override 200.

**Rule:** When duplicate properties exist, the last property wins.

---

## 14. Common Mistakes

| Mistake                                               | Correct approach              |
| ----------------------------------------------------- | ----------------------------- |
| Reading `width.value` during React render             | Use a constant initial state  |
| Modifying the observed Shared Value inside `react`    | Avoid self-triggering updates |
| Calling React `setState` directly inside a UI worklet | Use `runOnJS()`               |
| Using `measure()` just to get a Shared Value          | Use `currentValue`            |
| Using `width.value += 50` inside `withSpring()`       | Use `width.value + 50`        |
| Using `measure()` without checking its result         | Check for `null`              |

---

## 15. Quick Revision

| Concept               | Meaning                                       |
| --------------------- | --------------------------------------------- |
| `useAnimatedReaction` | Observes Shared Value changes                 |
| `prepare`             | Returns the value to observe                  |
| `react`               | Executes when the prepared value changes      |
| `currentValue`        | Latest observed value                         |
| `previousValue`       | Previously observed value                     |
| `measure()`           | Measures component layout                     |
| `useAnimatedRef()`    | Creates a reference for an animated component |
| `runOnJS()`           | Calls a JS function from a UI worklet         |
| `withSpring()`        | Spring-based animation                        |
| `withTiming()`        | Duration and easing-based animation           |
| `Object.assign()`     | Copies/merges object properties               |
| Spread (`...`)        | Copies object properties into another object  |

---

**Final takeaway:**

`useAnimatedReaction` watches a Shared Value and automatically performs an action when that value changes. Its `prepare` function decides what to observe, and its `react` function decides what to do when that observed value changes.

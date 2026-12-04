# Reanimated – CSS Transitions: transitionProperty

## 1. What is `transitionProperty`?

- `transitionProperty` CSS Transitions API ka part hai.
- It specifies which style properties should transition when their values change.
- It allows smooth transitions between old and new style values.
- Isme manually `withTiming()` ya `withSpring()` assign karne ki zarurat nahi hoti.

## 2. Basic Syntax

```jsx
<Animated.View
  style={{
    width: 200,
    transitionProperty: "width",
    transitionDuration: 300,
  }}
/>
```

- `transitionProperty`: Specifies which property to animate.
- `transitionDuration`: Specifies how long the transition takes.

**Remember:** Property defines *what to animate*, duration defines *how long it takes*.

## 3. Values of `transitionProperty`

### A. Specific Property

```jsx
transitionProperty: "width"
```

- Only the specified property will transition.
- Useful when you want to animate a particular style change.

### B. Multiple Properties

```jsx
transitionProperty: ["width", "height", "opacity"]
```

- Multiple properties ko ek saath specify kar sakte hain.
- Only listed properties will transition.

### C. All Properties

```jsx
transitionProperty: "all"
```

- All supported style properties will transition when their values change.
- Unnecessary transitions avoid karne ke liye specific properties prefer karein.

### D. None

```jsx
transitionProperty: "none"
```

- Disables transitions.
- Style changes immediately apply honge.

## 4. How Transitions Work

Transition ka basic workflow:

1. Component ki initial style values hoti hain.
2. Kisi style property ki value change hoti hai.
3. Reanimated check karta hai ki changed property `transitionProperty` mein specified hai ya nahi.
4. Agar property specified hai, toh transition start hota hai.
5. Transition configured duration ke according new value tak pahunchta hai.

## 5. Transition Configuration

`transitionProperty` ke saath transition ko control karne ke liye additional CSS transition properties use hoti hain.

| Property | Purpose |
|---|---|
| `transitionProperty` | Which properties should transition |
| `transitionDuration` | Transition kitne time mein complete hoga |
| `transitionDelay` | Transition start hone se pehle kitna wait karega |
| `transitionTimingFunction` | Transition ki speed progression control karta hai |

### Example

```jsx
style={{
  width: 200,
  transitionProperty: "width",
  transitionDuration: 500,
  transitionDelay: 100,
  transitionTimingFunction: "ease-in-out",
}}
```

## 6. Supported and Unsupported Properties

- Har React Native style property transition support nahi karti.
- Supported properties smoothly animate ho sakti hain.
- Discrete properties smoothly interpolate nahi hoti.

**Discrete properties examples:**

- `display`
- `flexDirection`
- `justifyContent`

In properties ke values ke beech continuous animation possible nahi hoti.

**Important:** Kisi property ko `transitionProperty` mein specify karna us property ko automatically animatable nahi banata.

## 7. Important Considerations

- `transitionProperty` ko animated components ke styles mein use karein.
- Only supported properties can be transitioned.
- Multiple properties ke liye array use kar sakte hain.
- `"all"` convenient hai, lekin unnecessary transitions cause kar sakta hai.
- Specific properties specify karna better practice hai.
- Transition tabhi useful hai jab property ki value change hoti hai.

## 8. `transitionProperty` vs Reanimated Animation Functions

| Feature | CSS Transitions | `withTiming()` / `withSpring()` |
|---|---|---|
| Approach | Declarative | Explicit animation assignment |
| Trigger | Style value changes | Animation function execution |
| Configuration | Transition properties | Animation configuration |
| Control | Style-based | Shared values and animation logic |
| Best for | Simple style transitions | Custom animation behavior |

## 9. Quick Revision

| Concept | Remember |
|---|---|
| `transitionProperty` | Selects properties to transition |
| `all` | All supported properties |
| `none` | Disables transitions |
| Array | Multiple properties |
| `transitionDuration` | Transition duration |
| `transitionDelay` | Delay before transition |
| `transitionTimingFunction` | Controls transition progression |
| Discrete properties | Cannot smoothly interpolate |

---

## Revision Takeaway

`transitionProperty` defines **which style properties should animate when their values change**. It is part of Reanimated's CSS Transitions API and is useful for declarative, automatic style transitions.
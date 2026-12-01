# Lecture 03 -- Customizing Animations: `withTiming()` & `withSpring()`

## 1. `useSharedValue()`

- Animation ke liye value store karta hai.
- Value ko `.value` se access ya update karte hain.
- Shared value update hone par animated UI update hoti hai; React
  component re-render zaroori nahi hota.
- `withTiming()` ya `withSpring()` ko shared value ke saath use karte
  hain.

```jsx
const translateX = useSharedValue(100);

// Value update
translateX.value = 0;
```

## 2. `withTiming()`

- Current value se target value tak animation chalata hai.
- Animation fixed duration mein complete hoti hai.
- `duration` milliseconds mein hota hai.
- `easing` animation ki speed ka pattern control karta hai.

```jsx
translateX.value = withTiming(200, {
  duration: 1000,
  easing: Easing.linear,
});
```

### Common Easing Functions

- `Easing.linear` -- Constant speed.
- `Easing.in(Easing.quad)` -- Slow start, then fast.
- `Easing.out(Easing.quad)` -- Fast start, then slow.
- `Easing.inOut(Easing.quad)` -- Slow start, fast middle, slow end.

```jsx
// Correct
easing: Easing.linear;

// Incorrect
easing: Easing.linear(Easing.linear);
```

## 3. `withRepeat()`

- Kisi animation ko multiple times repeat karta hai.
- `-1` ka matlab infinite repetitions.
- `true` ka matlab har repetition ke baad direction reverse karna.

```jsx
translateX.value = withRepeat(
  withTiming(-100, {
    duration: 2000,
    easing: Easing.inOut(Easing.quad),
  }),
  -1, // Infinite repetitions
  true, // Reverse direction
);
```

- Agar initial value `100` hai aur target `-100`, toh animation
  `100 → -100 → 100` move karegi.
- Fixed target value use karna beginner examples mein zyada clear hota
  hai.

## 4. `withSpring()`

- Value ko spring physics ke through target tak animate karta hai.
- Natural movement aur bounce effect create kar sakta hai.
- Isme fixed `duration` set nahi karte; animation spring configuration
  ke hisaab se settle hoti hai.

```jsx
translateX.value = withSpring(200);
```

### Important Spring Properties

- `stiffness` -- Spring ki strength; higher value generally
  stronger/faster response deti hai.
- `damping` -- Bouncing/oscillation ko control karta hai; higher value
  generally bounce kam karti hai.
- `mass` -- Object ka simulated weight; higher value generally
  movement ko slower/heavier banati hai.
- `velocity` -- Animation ki initial speed aur direction.
- `overshootClamping` -- `true` karne par target se aage jaane se
  rokta hai.
- `energyThreshold` -- Decide karta hai ki spring kab sufficiently
  settle ho gayi hai.
- `reduceMotion` -- Device ki reduced-motion preference ke according
  behaviour control karta hai.

```jsx
translateX.value = withSpring(200, {
  stiffness: 100,
  damping: 10,
  mass: 1,
});
```

## 5. `withSpring()` with `withRepeat()`

- Spring animation ko repeat karne ke liye `withRepeat()` ke andar
  pass karte hain.
- `-1` infinite repeat karta hai.
- `true` direction reverse karta hai.

```jsx
translateX.value = withRepeat(withSpring(-100), -1, true);
```

## 6. `withTiming()` vs `withSpring()`

---

`withTiming()` `withSpring()`

---

Time-based animation Physics-based animation

`duration` use karta hai Spring properties use karta hai

`easing` se speed pattern control Spring physics se movement control
hota hai hoti hai

Predictable timing Natural spring-like feel

Slides, fades, timed transitions Bouncy movement, interactive UI

---

## 7. Practice -- Linear vs InOut

- Dono boxes same distance travel karte hain.
- `Easing.linear` mein speed constant rehti hai.
- `Easing.inOut(Easing.quad)` mein start aur end par speed slow hoti
  hai, middle mein fast.
- `withRepeat(..., -1, true)` animation ko continuously aage-peeche
  chalata hai.

```jsx
const duration = 2000;

const translateX = useSharedValue(100);
const linear = useSharedValue(100);

useEffect(() => {
  // Constant speed
  linear.value = withRepeat(
    withTiming(-100, {
      duration,
      easing: Easing.linear,
    }),
    -1,
    true,
  );

  // Slow → Fast → Slow
  translateX.value = withRepeat(
    withTiming(-100, {
      duration,
      easing: Easing.inOut(Easing.quad),
    }),
    -1,
    true,
  );
}, []);
```

## 8. Practice -- Default Spring vs Heavy Spring

- `translateX` default spring configuration use karta hai.
- `heavy` custom `mass` aur `damping` use karta hai.
- `mass` aur `damping` badalne se spring ka response change hota hai.
- Properties ko ek-ek karke change karke observe karo.

```jsx
const translateX = useSharedValue(100);
const heavy = useSharedValue(100);

useEffect(() => {
  // Default spring
  translateX.value = withRepeat(withSpring(-100), -1, true);

  // Custom spring
  heavy.value = withRepeat(
    withSpring(-100, {
      mass: 10,
      damping: 40,
    }),
    -1,
    true,
  );
}, []);
```

## 9. Common Mistakes

- `useSharedValue()` ko remove mat karo; ye animated value store karta
  hai.
- Shared value read/update karte waqt `.value` use karo.
- `Easing.linear` ko directly pass karo;
  `Easing.linear(Easing.linear)` nahi.
- Animation repeat karni ho toh `withRepeat()` use karo.
- `-1` infinite repetitions ke liye use hota hai.
- `reverse: true` har repetition ke baad direction change karta hai.
- `withTiming()` mein target value clearly define karo;
  `-translateX.value` current value ka negative calculate karta hai.
- `inOut` animation ke start aur end par slow hoti hai. Ye expected
  behaviour hai, animation permanently slow hona nahi.
- Spring properties ko ek saath bahut zyada change mat karo; ek time
  par ek property test karo.

## 10. Quick Revision

- `useSharedValue()` -- Animated value store karta hai.
- `withTiming()` -- Value ko fixed time mein target tak animate karta
  hai.
- `withSpring()` -- Value ko spring physics ke through target tak
  animate karta hai.
- `Easing` -- Timing animation ka speed pattern control karta hai.
- `withRepeat()` -- Animation repeat karta hai.
- `useAnimatedStyle()` -- Shared value ko component ke style se
  connect karta hai.

**One-line summary:** `useSharedValue` value store karta hai,
`withTiming` ya `withSpring` usse animate karta hai, `withRepeat` repeat
karta hai, aur `useAnimatedStyle` animated value ko UI par apply karta

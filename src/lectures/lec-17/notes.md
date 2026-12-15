# Entering & Exiting Animations – Reanimated 4.5.1

## 1. Basic Syntax

```jsx
<Animated.View entering={AnimationIn} exiting={AnimationOut} />
```

- `entering` → Component add/mount hone par animation.
- `exiting` → Component remove/unmount hone par animation.
- `In` → Component enter karta hai.
- `Out` → Component exit karta hai.

## 2. Animation Presets

### A. Fade

Opacity-based animation. Component gradually visible ya invisible hota hai.

```jsx
import {
  FadeIn,
  FadeOut,
  FadeInDown,
  FadeOutDown,
  FadeInUp,
  FadeOutUp,
  FadeInLeft,
  FadeOutLeft,
  FadeInRight,
  FadeOutRight,
} from "react-native-reanimated";
```

Available animations:

| Entering       | Exiting         |
| -------------- | --------------- |
| FadeIn         | FadeOut         |
| FadeInDown     | FadeOutDown     |
| FadeInUp       | FadeOutUp       |
| FadeInLeft     | FadeOutLeft     |
| FadeInRight    | FadeOutRight    |
| FadeInDownBig  | FadeOutDownBig  |
| FadeInUpBig    | FadeOutUpBig    |
| FadeInLeftBig  | FadeOutLeftBig  |
| FadeInRightBig | FadeOutRightBig |

Example:

```jsx
<Animated.View entering={FadeIn} exiting={FadeOut} />
```

**Remember:**

- FadeIn → Opacity 0 to 1.
- FadeOut → Opacity 1 to 0.
- Down → Vertical movement from top.
- Up → Vertical movement from bottom.
- Left / Right → Horizontal movement.
- Big → Larger initial/final displacement than normal directional variants.

Fade animation opacity ke saath directional movement bhi use kar sakti hai.

### B. Bounce

Bouncing effect ke saath component enter/exit karta hai.

```jsx
import {
  BounceIn,
  BounceOut,
  BounceInDown,
  BounceOutDown,
} from "react-native-reanimated";
```

Available:

- BounceIn / BounceOut
- BounceInRight / BounceOutRight
- BounceInLeft / BounceOutLeft
- BounceInUp / BounceOutUp
- BounceInDown / BounceOutDown

```jsx
<Animated.View entering={BounceInDown} exiting={BounceOutDown} />
```

**Remember:**

- BounceIn → Scale 0 se 1.
- Right / Left → Horizontal direction.
- Up / Down → Vertical direction.

### C. Flip

3D rotation effect ke saath component enter/exit karta hai.

```jsx
import {
  FlipInEasyX,
  FlipOutEasyX,
  FlipInEasyY,
  FlipOutEasyY,
} from "react-native-reanimated";
```

Available:

- FlipInEasyX / FlipOutEasyX
- FlipInEasyY / FlipOutEasyY
- FlipInXDown / FlipOutXDown
- FlipInXUp / FlipOutXUp
- FlipInYLeft / FlipOutYLeft
- FlipInYRight / FlipOutYRight

```jsx
<Animated.View entering={FlipInEasyX} exiting={FlipOutEasyX} />
```

**Remember:**

- X → X-axis rotation.
- Y → Y-axis rotation.
- Perspective → 3D depth effect.

### D. LightSpeed

Fast movement aur skew effect ke saath component enter/exit karta hai.

```jsx
import {
  LightSpeedInRight,
  LightSpeedInLeft,
  LightSpeedOutRight,
  LightSpeedOutLeft,
} from "react-native-reanimated";
```

Available:

- LightSpeedInRight / LightSpeedOutRight
- LightSpeedInLeft / LightSpeedOutLeft

```jsx
<Animated.View entering={LightSpeedInRight} exiting={LightSpeedOutLeft} />
```

**Remember:**

- Right / Left → Movement direction.
- skewX → Element ko slant karta hai.

### E. Pinwheel

Rotation + Scale + Opacity effect.

```jsx
import { PinwheelIn, PinwheelOut } from "react-native-reanimated";
```

```jsx
<Animated.View entering={PinwheelIn} exiting={PinwheelOut} />
```

### F. Roll

Horizontal movement ke saath rotation effect.

```jsx
import {
  RollInLeft,
  RollInRight,
  RollOutLeft,
  RollOutRight,
} from "react-native-reanimated";
```

Available:

- RollInLeft
- RollInRight
- RollOutLeft
- RollOutRight

```jsx
<Animated.View entering={RollInRight} exiting={RollOutLeft} />
```

**Remember:** translateX + rotate properties.

### G. Rotate

Corner-based rotation effect.

```jsx
import { RotateInDownLeft, RotateOutDownLeft } from "react-native-reanimated";
```

Available:

- RotateInDownLeft / RotateOutDownLeft
- RotateInDownRight / RotateOutDownRight
- RotateInUpLeft / RotateOutUpLeft
- RotateInUpRight / RotateOutUpRight

```jsx
<Animated.View entering={RotateInDownLeft} exiting={RotateOutDownLeft} />
```

### H. Slide

Directional movement ke saath component enter/exit karta hai.

```jsx
import {
  SlideInRight,
  SlideOutRight,
  SlideInLeft,
  SlideOutLeft,
  SlideInUp,
  SlideOutUp,
  SlideInDown,
  SlideOutDown,
} from "react-native-reanimated";
```

Available:

- SlideInRight / SlideOutRight
- SlideInLeft / SlideOutLeft
- SlideInUp / SlideOutUp
- SlideInDown / SlideOutDown

```jsx
<Animated.View entering={SlideInRight} exiting={SlideOutLeft} />
```

### I. Stretch

X ya Y axis par stretch effect.

```jsx
import {
  StretchInX,
  StretchOutX,
  StretchInY,
  StretchOutY,
} from "react-native-reanimated";
```

Available:

- StretchInX
- StretchInY
- StretchOutX
- StretchOutY

```jsx
<Animated.View entering={StretchInX} exiting={StretchOutY} />
```

**Remember:**

- X → Horizontal stretching.
- Y → Vertical stretching.

### J. Zoom

Scale-based animation.

```jsx
import {
  ZoomIn,
  ZoomOut,
  ZoomInDown,
  ZoomOutDown,
} from "react-native-reanimated";
```

Available Entering:

- ZoomIn
- ZoomInDown
- ZoomInEasyDown
- ZoomInEasyUp
- ZoomInLeft
- ZoomInRight
- ZoomInRotate
- ZoomInUp

Available Exiting:

- ZoomOut
- ZoomOutDown
- ZoomOutEasyDown
- ZoomOutEasyUp
- ZoomOutLeft
- ZoomOutRight
- ZoomOutRotate
- ZoomOutUp

```jsx
<Animated.View entering={ZoomIn} exiting={ZoomOut} />
```

**Remember:** Mainly scale property par based hai.

---

## 3. Animation Modifiers

### A. Time-based Modifiers

| Modifier               | Meaning                                  |
| ---------------------- | ---------------------------------------- |
| `.duration(500)`       | Animation duration 500ms                 |
| `.delay(500)`          | Animation start hone se pehle 500ms wait |
| `.easing(Easing.ease)` | Animation ki speed curve control         |

Example:

```jsx
import { SlideInRight, Easing } from "react-native-reanimated";

<Animated.View
  entering={SlideInRight.duration(800).delay(300).easing(Easing.ease)}
/>;
```

Important:

- Default duration: 300ms.
- Default delay: 0ms.
- Default easing: Easing.inOut(Easing.quad).
- Time-based modifiers use withTiming internally.

### B. Spring-based Modifiers

Spring effect enable karne ke liye `.springify()` use hota hai.

```jsx
<Animated.View
  entering={SlideInRight.springify().damping(30).mass(5).stiffness(100)}
/>
```

| Modifier                   | Meaning                                 |
| -------------------------- | --------------------------------------- |
| `.springify()`             | Spring animation enable                 |
| `.damping(30)`             | Bouncing control                        |
| `.mass(5)`                 | Spring ka weight                        |
| `.stiffness(100)`          | Spring ki stiffness                     |
| `.overshootClamping(true)` | Target ke aage bounce rokta hai         |
| `.energyThreshold(value)`  | Animation stop hone ka energy threshold |

Important:

- Higher damping → Less bouncing.
- Lower mass → Faster animation.
- Higher stiffness → Stronger restoring force.
- `overshootClamping` default false hai.
- Spring modifiers use withSpring internally.
- `.springify()` ke saath `.duration()` aur `.easing()` ka effect nahi hota.

### C. Common Modifiers

#### 1. randomDelay()

```jsx
SlideInRight.delay(500).randomDelay();
```

- Random delay 0–500ms ke beech.
- Without delay, default maximum 1000ms.

#### 2. reduceMotion()

```jsx
import { ReduceMotion } from "react-native-reanimated";

SlideInRight.reduceMotion(ReduceMotion.Never);
```

Device ki accessibility reduced-motion setting ke according animation behaviour control karta hai.

Options:

- ReduceMotion.System
- ReduceMotion.Always
- ReduceMotion.Never

#### 3. withInitialValues()

Animation ki starting values customize karta hai.

```jsx
SlideInRight.withInitialValues({
  translateY: 100,
});
```

#### 4. withTargetValues()

Animation ki ending values customize karta hai.

```jsx
SlideInRight.withTargetValues({
  translateY: 0,
});
```

#### 5. withCallback()

Animation complete hone par callback execute hota hai.

```jsx
SlideInRight.withCallback((finished) => {
  console.log(finished);
});
```

- true → Animation successfully complete.
- false → Animation interrupt hui.

---

## 4. Reanimated 4.5.1 Version Compatibility

| Feature             | Available from |
| ------------------- | -------------- |
| withInitialValues() | 4.4.0          |
| withTargetValues()  | 4.8.0          |
| withCallback()      | 4.4.0          |

**Important:**

- Reanimated 4.5.1 mein `withInitialValues()` available hai.
- `withTargetValues()` 4.5.1 mein available nahi hai.
- `withTargetValues()` use karne ke liye 4.8.0+ chahiye.

Prefer flat transform properties:

```jsx
.withInitialValues({
  translateY: 100,
})
```

---

## 5. Important Points

1. Animation builders ko component ke bahar define karna recommended hai.
2. Component ke andar builders create kar rahe ho toh `useMemo` use kar sakte ho.
3. Entering animation component mount hone par execute hoti hai.
4. Exiting animation component unmount hone par execute hoti hai.
5. Animation trigger karne ke liye component ko actually add/remove karna zaroori hai.
6. Entering/Exiting animations Android, iOS aur Web par supported hain.
7. Spring-specific options Web par supported nahi hain.

---

## 6. Quick Revision Cheat Sheet

| Animation  | Main Effect          |
| ---------- | -------------------- |
| Fade       | Opacity              |
| Bounce     | Bouncing             |
| Flip       | 3D Rotation          |
| LightSpeed | Fast Movement + Skew |
| Pinwheel   | Rotation + Scale     |
| Roll       | Movement + Rotation  |
| Rotate     | Corner Rotation      |
| Slide      | Directional Movement |
| Stretch    | X/Y Scaling          |
| Zoom       | Scale                |

### Modifier Revision

```jsx
Animation.duration(500)
  .delay(300)
  .randomDelay()
  .easing(Easing.ease)
  .springify()
  .damping(20)
  .mass(2)
  .stiffness(100)
  .overshootClamping(false)
  .reduceMotion(ReduceMotion.System)
  .withInitialValues({ translateY: 100 })
  .withCallback((finished) => {});
```

**Note:** Time-based aur spring-based modifiers ko ek saath use karke dono se animation control karne ki expectation mat rakho.

---

## 7. Practice Tasks

- [ ] BounceInDown and BounceOutUp
- [ ] FlipInEasyX and FlipOutEasyX
- [ ] SlideInRight with 800ms duration
- [ ] ZoomIn.springify()
- [ ] StretchInY and StretchOutY

**Revision Tip:** Fade, Slide, Zoom, Bounce aur Flip ko practically implement karo. Baaki presets ko reference ke roop mein rakho.

# JS Thread, UI Thread & Worklets

## 1. JS Thread (JavaScript Thread)

- Executes JavaScript application code.
- Handles React logic, event handlers, state and effects.
- Starts animations by updating Shared Values.
- Heavy JS operations can delay UI updates and JS-driven animations.

## 2. UI Thread (User Interface Thread)

- Handles native UI operations and updates.
- Executes Reanimated Worklets scheduled on it.
- Can run animations independently of JS Thread workload.
- Helps maintain smooth animations even when JS Thread is busy.

## 3. Worklets

- Worklets are short-running JavaScript functions that can execute on the UI Thread.
- Created manually using `"worklet";` or automatically by Reanimated.
- Used for animation calculations and UI-related logic.
- They are processed through Workletization.

```jsx
function myWorklet() {
  "worklet";
  return 100;
}
```

## 4. Animation Flow

```mermaid
flowchart TD
    A["User presses button"] --> B["JS Thread"]
    B --> C["Update Shared Value"]
    C --> D["Animation Function"]
    D --> E["Animation Object"]
    E --> F["UI Thread"]
    F --> G["Worklet executes"]
    G --> H["Animated Component updates"]
    H --> I["Smooth Animation"]
```

## Quick Revision

- **JS Thread:** Executes application JavaScript logic.
- **UI Thread:** Handles UI operations and executes UI Worklets.
- **Worklet:** JavaScript function that can execute on the UI Thread.
- **Workletization:** Process of preparing a function for execution on another runtime.
- **Main benefit:** Reanimated animations can continue smoothly without depending on JS Thread for every frame.
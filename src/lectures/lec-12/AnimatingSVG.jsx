import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";
import { Circle, Svg } from "react-native-svg";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const CIRCLES = [
  { cx: "20%", color: "#fa7f7c" },
  { cx: "50%", color: "#b58df1" },
  { cx: "80%", color: "#82cab2" },
];

function InteractiveCircle({ cx, color }) {
  const [pressed, setPressed] = useState(false);

  return (
    <AnimatedCircle
      cx={cx}
      cy="50%"
      fill={pressed ? "#ffe780" : color}
      r={pressed ? 44 : 28}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      animatedProps={{
        transitionProperty: ["fill", "r"],
        transitionDuration: 400,
      }}
    />
  );
}

export default function AnimatingSVG() {
  return (
    <View>
      <Text>Animating SVG components</Text>
      <Svg style={styles.svg}>
        {CIRCLES.map((circle) => (
          <InteractiveCircle key={circle.cx} {...circle} />
        ))}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  svg: {
    height: 120,
    width: "100%",
  },
});

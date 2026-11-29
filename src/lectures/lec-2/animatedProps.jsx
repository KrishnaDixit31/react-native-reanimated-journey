import { Button, StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedProps,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Svg, { Circle } from "react-native-svg";

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

export default function AnimatedProps() {
  const r = useSharedValue(20);

  const handleRefresh = () => {
    r.value = 20;
  };

  const handleIncrease = () => {
    r.value += 10;
  };
  const handleDecrease = () => {
    if (r.value >= 20) r.value -= 10;
  };

  const animatedProps = useAnimatedProps(() => ({
    r: withTiming(r.value),
  }));

  return (
    <View style={styles.container}>
      <Svg style={styles.svg}>
        <AnimatedCircle
          cx="50%"
          cy="50%"
          fill={"#b58df1"}
          animatedProps={animatedProps}
        />
      </Svg>
      <View style={styles.btnConatiner}>
        <Button onPress={handleIncrease} title="Increase" />
        <Button onPress={handleDecrease} title="Decrease" />
      </View>

      <Button onPress={handleRefresh} title="refresh" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  svg: {
    width: "100%",
    height: 250,
  },
  btnConatiner: {
    marginTop: 100,
    gap: 10,
    flexDirection: "row",
  },
});

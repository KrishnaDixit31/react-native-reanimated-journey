/* eslint-disable react-hooks/immutability */
import { Button, StyleSheet, Text, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withTiming,
} from "react-native-reanimated";

const Modifiers = () => {
  const offset = useSharedValue(0);

  const animation = useAnimatedStyle(() => ({
    transform: [
      {
        translateX: offset.value,
      },
    ],
  }));

  const OFFSET = 40;
  const Time = 250;
  const Delay = 400;

  const handleShake = () => {
    // offset.value = withRepeat(withTiming(finalOffset), 5, true);

    offset.value = withDelay(
      Delay,
      withSequence(
        // start from -OFFSET
        withTiming(-OFFSET, { duration: Time / 2 }),
        // shake between -OFFSET and OFFSET 5 times
        withRepeat(withTiming(OFFSET, { duration: Time }), 5, true),
        // go back to 0 at the end
        withTiming(0, { duration: Time / 2 }),
      ),
    );
  };

  return (
    <View style={styles.container}>
      <Text>Animation Modifiers</Text>
      <Animated.View style={[styles.box, animation]} />
      <Button onPress={handleShake} title="Shake" />
    </View>
  );
};

export default Modifiers;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    gap: 32,
  },
  box: {
    width: 100,
    height: 100,
    backgroundColor: "violet",
    borderRadius: 10,
  },
  btnConatiner: {
    marginTop: 200,
    gap: 10,
    flexDirection: "row",
  },
});

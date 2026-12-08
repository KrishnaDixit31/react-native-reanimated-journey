import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

const AnimatedPress = Animated.createAnimatedComponent(Pressable);

const Active = () => {
  return (
    <View>
      <Text>:active</Text>
      <AnimatedPress
        style={[
          styles.button,
          {
            backgroundColor: { default: "#b58df1", ":active": "#82cab2" },
            transform: { default: [{ scale: 1 }], ":active": [{ scale: 0.9 }] },
            transitionDuration: 250,
          },
        ]}
      >
        <Text style={styles.label}>Press and hold me</Text>
      </AnimatedPress>
    </View>
  );
};

export default Active;

const styles = StyleSheet.create({
  label: {
    color: "white",
    fontWeight: "bold",
    userSelect: "none",
  },
  button: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: "#864040d1",
    marginVertical: 12,
  },
});

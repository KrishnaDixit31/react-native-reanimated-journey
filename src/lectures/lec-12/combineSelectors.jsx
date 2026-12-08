import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

const AnimatedPress = Animated.createAnimatedComponent(Pressable);

const CombineSelectors = () => {
  return (
    <View>
      <Text>CombineSelectors</Text>
      <AnimatedPress
        style={[
          styles.button,
          {
            backgroundColor: {
              default: "#b58df1",
              ":hover": "#82cab2",
              ":active": "#fa7f7c",
            },
            transform: { default: [{ scale: 1 }], ":active": [{ scale: 0.9 }] },
            transitionProperty: ["backgroundColor", "transform"],
            transitionDuration: [600, 100],
          },
        ]}
      >
        <Text style={styles.label}>Hover, then press</Text>
      </AnimatedPress>
    </View>
  );
};

export default CombineSelectors;

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    borderRadius: 12,
    justifyContent: "center",
    marginVertical: 12,
    paddingHorizontal: 32,
    paddingVertical: 20,
  },
  label: {
    color: "white",
    fontWeight: "bold",
    userSelect: "none",
  },
});

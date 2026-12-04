import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

const AnimatedPress = Animated.createAnimatedComponent(Pressable);

const COLORS = ["#fa7f7c", "#b58df1", "#ffe780", "#82cab2", "#87cce8"];

const TransitionProperty = () => {
  const [expandedId, setExpandedId] = useState(0);

  return (
    <View style={styles.container}>
      <Text>CSS TransitionProperty</Text>
      <View style={styles.boxContainer}>
        {COLORS.map((color, id) => {
          return (
            <AnimatedPress
              key={id}
              onPress={() => setExpandedId(id)}
              style={[
                styles.box,
                {
                  backgroundColor: color,
                  flexGrow: id === expandedId ? 3 : 1,
                  transitionProperty: "flexGrow",
                  transitionDuration: 300,
                },
              ]}
            />
          );
        })}
      </View>
    </View>
  );
};

export default TransitionProperty;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
  },
  boxContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
    marginHorizontal: 16,
  },
  box: {
    height: 120,
  },
});

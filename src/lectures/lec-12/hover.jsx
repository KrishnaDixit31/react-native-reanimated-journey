import { StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

//* :hover mobile par mouse/stylus pointer se kaam karta hai. Finger se real hover nahi hota (finger pointer nahi hai), isliye touch ke liye :active use karo.

const Hover = () => {
  return (
    <View>
      <Text>:hover</Text>
      <View style={styles.row}>
        <Animated.View
          style={[
            styles.box,
            {
              backgroundColor: { default: "#b58df1", ":hover": "#fa7f7c" },
              transitionDuration: 400,
            },
          ]}
        >
          <Text style={styles.label}>color</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.box,
            {
              backgroundColor: "#82cab2",
              borderRadius: { default: 8, ":hover": 40 },
              transitionDuration: 400,
            },
          ]}
        >
          <Text style={styles.label}>radius</Text>
        </Animated.View>

        <Animated.View
          style={[
            styles.box,
            {
              backgroundColor: "#87cce8",
              transform: {
                default: [{ scale: 1 }],
                ":hover": [{ scale: 1.2 }],
              },
              transitionDuration: 400,
            },
          ]}
        >
          <Text style={styles.label}>scale</Text>
        </Animated.View>
      </View>
    </View>
  );
};

export default Hover;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    gap: 18,
  },
  box: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginVertical: 12,
  },
  label: {
    color: "white",
    fontWeight: "bold",
    userSelect: "none",
  },
});

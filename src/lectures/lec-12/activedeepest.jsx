import { Pressable, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

const AnimatedPress = Animated.createAnimatedComponent(Pressable);

const ActiveDeepest = () => {
  return (
    <View>
      <Text>:active-deepest</Text>

      <View style={styles.row}>
        {/* The card reacts too, because `:active` propagates up the tree. */}
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: {
                default: "#b58df133",
                ":active": "#b58df199",
              },
              transitionDuration: 250,
            },
          ]}
        >
          <AnimatedPress
            style={[
              styles.button,
              {
                backgroundColor: { default: "#b58df1", ":active": "#782aeb" },
                transitionDuration: 250,
              },
            ]}
          >
            <Text style={styles.label}>:active</Text>
          </AnimatedPress>
        </Animated.View>

        {/* Only the pressed button reacts - the card stays as it is. */}
        <Animated.View
          style={[
            styles.card,
            {
              backgroundColor: {
                default: "#82cab233",
                ":active-deepest": "#82cab299",
              },

              transitionDuration: 250,
            },
          ]}
        >
          <AnimatedPress
            style={[
              styles.button,
              {
                backgroundColor: {
                  default: "#82cab2",
                  ":active-deepest": "#38806a",
                },
                transitionDuration: 250,
              },
            ]}
          >
            <Text style={styles.label}>:active-deepest</Text>
          </AnimatedPress>
        </Animated.View>
      </View>
    </View>
  );
};

export default ActiveDeepest;

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 12,
  },
  card: {
    borderRadius: 16,
    padding: 18,
  },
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
    marginVertical: 12,
  },
});

import { StyleSheet, Text, TextInput, View } from "react-native";
import Animated from "react-native-reanimated";

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const FocusWithin = () => {
  return (
    <View>
      <Text>:focus-within</Text>
      <Animated.View
        style={[
          styles.card,
          {
            backgroundColor: {
              default: "#b58df122",
              ":focus-within": "#b58df1aa",
            },
            borderColor: { default: "#001a72", ":focus-within": "#782aeb" },
            transitionDuration: 350,
          },
        ]}
      >
        <AnimatedTextInput
          placeholder="Username"
          placeholderTextColor="#33488e"
          style={[
            styles.input,
            {
              borderColor: { default: "#001a72", ":focus": "#782aeb" },
              transitionDuration: 250,
            },
          ]}
        />
      </Animated.View>
    </View>
  );
};

export default FocusWithin;

const styles = StyleSheet.create({
  card: {
    borderRadius: 16,
    borderWidth: 2,
    gap: 12,
    marginVertical: 12,
    padding: 18,
    alignItems: "center",
  },
  input: {
    backgroundColor: "#87cce8",
    borderRadius: 10,
    borderWidth: 3,
    color: "#001a72",
    width: 220,
    paddingHorizontal: 16,
  },
});

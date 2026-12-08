import { StyleSheet, Text, TextInput, View } from "react-native";
import Animated from "react-native-reanimated";

const AnimatedTextInput = Animated.createAnimatedComponent(TextInput);

const Focus = () => {
  return (
    <View>
      <Text>:focus</Text>
      <AnimatedTextInput
        placeholder="tap to focus"
        placeholderTextColor="#33488e"
        style={[
          styles.input,
          {
            backgroundColor: { default: "#88cee8", ":focus": "#ffe780" },
            transitionDuration: 250,
          },
        ]}
      />
    </View>
  );
};

export default Focus;

const styles = StyleSheet.create({
  input: {
    borderColor: "#001a72",
    borderRadius: 10,
    borderWidth: 3,
    color: "#001a72",
    width: 240,
    paddingHorizontal: 16,
    marginVertical: 12,
  },
});

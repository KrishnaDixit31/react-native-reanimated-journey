import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated, { FadeInDown, FadeOutDown } from "react-native-reanimated";

const COLORS = [
  "#FF6B6B",
  "#4ECDC4",
  "#45B7D1",
  "#FFA07A",
  "#F7DC6F",
  "#BB8FCE",
  "#85C1E9",
  "#F1948A",
  "#82E0AA",
];

const EnterExitAnim = () => {
  const [show, setShow] = useState(true);
  return (
    <View style={styles.container}>
      <Text>Entering-Exiting animations</Text>
      <Button
        title={show ? "Hide Boxes" : "Show Boxes"}
        onPress={() => setShow(!show)}
      />
      <View style={styles.content}>
        {show &&
          COLORS.map((item, id) => {
            return (
              <Animated.View
                key={item}
                style={[styles.box, { backgroundColor: item }]}
                entering={FadeInDown.delay(300 * id)}
                exiting={FadeOutDown.delay(300 * id)}
              />
            );
          })}
      </View>
    </View>
  );
};

export default EnterExitAnim;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  content: {
    flex: 1,
    gap: 16,
    width: "100%",
    alignItems: "center",
  },
  box: {
    height: 50,
    width: "80%",
  },
});

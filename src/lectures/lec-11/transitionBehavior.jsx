import { useState } from "react";
import { Button, StyleSheet, Text, View } from "react-native";
import Animated from "react-native-reanimated";

const justify = ["flex-start", "space-between", "flex-end"];
const colors = ["#82cab2", "#fa7f7c", "#b58df1"];

const TransitionBehavior = () => {
  const [state, setState] = useState(0);

  return (
    <View style={styles.container}>
      <Text>CSS TransitionBehavior</Text>
      <View style={{ width: "100%", gap: 18 }}>
        <Text>normal</Text>
        <Animated.View
          style={[
            styles.row,
            {
              justifyContent: justify[state],
              transitionProperty: "justifyContent",
              transitionDuration: "1s",
              transitionBehavior: "normal",
            },
          ]}
        >
          {colors.map((item, id) => {
            return (
              <Animated.View
                key={id}
                style={[
                  styles.box,
                  {
                    backgroundColor: colors[state],
                    transitionProperty: "backgroundColor",
                    transitionDuration: "1s",
                  },
                ]}
              ></Animated.View>
            );
          })}
        </Animated.View>

        <Text>allow-discrete</Text>
        <Animated.View
          style={[
            styles.row,
            {
              justifyContent: justify[state],
              transitionProperty: "justifyContent",
              transitionDuration: "1s",
              transitionBehavior: "allow-discrete",
            },
          ]}
        >
          {colors.map((item, id) => {
            return (
              <Animated.View
                key={id}
                style={[
                  styles.box,
                  {
                    backgroundColor: colors[state],
                    transitionProperty: "backgroundColor",
                    transitionDuration: "1s",
                  },
                ]}
              ></Animated.View>
            );
          })}
        </Animated.View>
      </View>
      <Button
        title="toggle"
        onPress={() => setState((prev) => (prev + 1) % 3)}
      />
    </View>
  );
};

export default TransitionBehavior;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 64,
  },
  row: {
    width: "100%",
    flexDirection: "row",
  },
  box: {
    width: 40,
    height: 40,
    margin: 4,
    backgroundColor: "#82cab2",
  },
});

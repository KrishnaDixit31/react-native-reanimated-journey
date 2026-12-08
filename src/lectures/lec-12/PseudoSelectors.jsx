import { StyleSheet, Text, View } from "react-native";
import Active from "./active";
import Hover from "./hover";

const PseudoSelectors = () => {
  return (
    <View style={styles.container}>
      <Text>CSS PseudoSelectors</Text>
      <Hover />
      <Active />
    </View>
  );
};

export default PseudoSelectors;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    paddingHorizontal: 12,
  },
});

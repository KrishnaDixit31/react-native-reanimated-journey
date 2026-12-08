import { ScrollView, StyleSheet, Text, View } from "react-native";
import Active from "./active";
import ActiveDeepest from "./activedeepest";
import AnimatingSVG from "./AnimatingSVG";
import CombineSelectors from "./combineSelectors";
import Focus from "./focus";
import FocusWithin from "./focus-within";
import Hover from "./hover";

const PseudoSelectors = () => {
  return (
    <View style={styles.container}>
      <Text>CSS PseudoSelectors</Text>
      <ScrollView>
        <Hover />
        <Active />
        <ActiveDeepest />
        <Focus />
        <FocusWithin />
        <CombineSelectors />
        <AnimatingSVG />
      </ScrollView>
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

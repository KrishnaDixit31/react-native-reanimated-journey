import { SafeAreaView } from "react-native-safe-area-context";
// import LectureOne from "../lectures/lec-1/index";
// import AnimatedStyle from "../lectures/lec-2/animatedStyle";
import AnimatedProps from "../lectures/lec-2/animatedProps";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      {/* <LectureOne /> */}
      {/* <AnimatedStyle /> */}
      <AnimatedProps />
    </SafeAreaView>
  );
}

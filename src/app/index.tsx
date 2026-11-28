import { SafeAreaView } from "react-native-safe-area-context";
import LectureOne from "../lectures/lec-1/index";

export default function Index() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <LectureOne />
    </SafeAreaView>
  );
}

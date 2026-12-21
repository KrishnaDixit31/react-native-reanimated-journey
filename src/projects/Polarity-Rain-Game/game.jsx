import { Pause, Play, RotateCcw } from "lucide-react-native";
import { useEffect, useState } from "react";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  Gesture,
  GestureDetector,
  GestureHandlerRootView,
} from "react-native-gesture-handler";
import Animated, {
  measure,
  useAnimatedRef,
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
  withDecay,
} from "react-native-reanimated";
import Obs from "./obs";

const BALL_DIMENSION = 60;

const array = [1, 2, 3];

const Game = () => {
  const { width } = useWindowDimensions();
  const offset = useSharedValue(0);
  const playerRef = useAnimatedRef();
  const playerX = useSharedValue(0);
  const playerY = useSharedValue(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [resetKey, setResetKey] = useState(0);

  const restartGame = () => {
    setIsPlaying(false);
    setScore(0);

    setResetKey((prev) => prev + 1);
  };

  const playerLoop = useFrameCallback(() => {
    const layout = measure(playerRef);

    if (layout) {
      playerX.value = layout.pageX + layout.width / 2;
      playerY.value = layout.pageY + layout.height / 2;
    }
  }, false);

  useEffect(() => {
    playerLoop.setActive(isPlaying);
  }, [isPlaying, playerLoop]);

  const pan = Gesture.Pan()
    .onChange((event) => {
      offset.value += event.changeX;
    })
    .onFinalize((event) => {
      offset.value = withDecay({
        velocity: event.velocityX,
        rubberBandEffect: false,
        clamp: [
          -(width / 2) + BALL_DIMENSION / 2 + 24,
          width / 2 - BALL_DIMENSION / 2 - 24,
        ],
      });
    });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: offset.value }],
  }));

  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.heading}> Score: {score}</Text>
        <Pressable onPress={restartGame} style={styles.btn} hitSlop={16}>
          <RotateCcw size={28} color={"#fff"} />
        </Pressable>
        <Pressable
          onPress={() => setIsPlaying((prev) => !prev)}
          style={styles.btn}
          hitSlop={16}
        >
          {isPlaying ? (
            <Pause size={28} color={"#fff"} />
          ) : (
            <Play size={28} color={"#fff"} />
          )}
        </Pressable>
      </View>
      {array.map((curr) => {
        return (
          <Obs
            key={`${curr}-${resetKey}`}
            delay={curr * 1000}
            R={BALL_DIMENSION / 2}
            X={playerX}
            Y={playerY}
            isPlaying={isPlaying}
            setScore={setScore}
          />
        );
      })}
      <View style={styles.path} />
      <GestureDetector gesture={pan}>
        <Animated.View style={[styles.ball, animatedStyle]} ref={playerRef} />
      </GestureDetector>
    </GestureHandlerRootView>
  );
};

export default Game;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#141A33",
  },
  row: {
    marginTop: 12,
    flexDirection: "row",
    gap: 24,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 12,
  },
  heading: {
    flexGrow: 1,
    fontSize: 24,
    fontWeight: "600",
    color: "#fff",
  },
  btn: {
    backgroundColor: "rgba(76, 155, 255, 0.25)",
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 8,
  },
  path: {
    height: 4,
    width: "70%",
    position: "absolute",
    bottom: 0,
    alignSelf: "center",
    marginBottom: 82 + BALL_DIMENSION / 2,
    backgroundColor: "rgba(105, 105, 105, 0.49)",
    borderRadius: 10,
  },
  ball: {
    position: "absolute",
    left: "50%",
    bottom: 0,
    marginLeft: -BALL_DIMENSION / 2,
    marginBottom: 84,
    width: BALL_DIMENSION,
    height: BALL_DIMENSION,
    borderRadius: BALL_DIMENSION / 2,
    backgroundColor: "#ff5468",
    boxShadow: "0px 0px 4px 5px rgba(255, 84, 104, 0.25)",
  },
});

import { useEffect, useState } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import Animated, {
  measure,
  useAnimatedRef,
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";
import { scheduleOnRN } from "react-native-worklets";

const BALL_DIMENSION = 40;
const GRAVITY = 300;

const Obs = ({ delay, R, X, Y, isPlaying, setScore }) => {
  const { width, height } = useWindowDimensions();
  const playerY = useSharedValue(0);
  const velocityY = useSharedValue(0);
  const playerRef = useAnimatedRef();
  const obstacleX = useSharedValue(delay * 100);
  const obstacleY = useSharedValue(0);
  const [visible, setVisible] = useState(false);

  const checkCollision = (x1, y1, r1, x2, y2, r2) => {
    "worklet";

    const dx = x2 - x1;
    const dy = y2 - y1;

    const distance = Math.sqrt(dx * dx + dy * dy);

    return distance <= r1 + r2;
  };

  const randomX = () => {
    "worklet";

    const minX = 0;
    const maxX = width - BALL_DIMENSION;

    return Math.random() * (maxX - minX) + minX;
  };

  const increaseScore = () => {
    setScore((prev) => prev + 1);
  };

  const gameLoop = useFrameCallback((frame) => {
    const time = (frame.timeSincePreviousFrame ?? 0) / 1000;

    const dt = Math.min(time, 0.032);

    velocityY.value += GRAVITY * dt;

    playerY.value += velocityY.value * dt;

    const layout = measure(playerRef);

    if (!layout) return;

    obstacleY.value = layout.pageY + layout.height / 2;

    const collide = checkCollision(
      X.value,
      Y.value,
      R,
      obstacleX.value,
      obstacleY.value,
      BALL_DIMENSION / 2,
    );

    if (collide || obstacleY.value - BALL_DIMENSION / 2 > height) {
      playerY.set(0);
      velocityY.set(0);
      obstacleX.value = randomX();
      if (collide) scheduleOnRN(increaseScore);
    }
  }, false);

  useEffect(() => {
    let timer;

    if (isPlaying) {
      timer = setTimeout(() => {
        setVisible(true);
      }, 200);
    }

    return () => clearTimeout(timer);
  }, [isPlaying, delay]);

  useEffect(() => {
    gameLoop.setActive(isPlaying && visible);
  }, [isPlaying, visible, gameLoop]);

  const ballStyle = useAnimatedStyle(() => ({
    left: obstacleX.value,
    transform: [{ translateY: playerY.value }],
  }));

  if (!visible) return null;

  return (
    <View>
      <Animated.View style={[styles.ball, ballStyle]} ref={playerRef}>
        <Text style={styles.text}>-</Text>
      </Animated.View>
    </View>
  );
};

export default Obs;

const styles = StyleSheet.create({
  ball: {
    position: "absolute",
    top: 30,
    width: BALL_DIMENSION,
    height: BALL_DIMENSION,
    borderRadius: BALL_DIMENSION / 2,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#4c9bff",
    boxShadow: "0px -4px 4px 5px rgba(76, 155, 255, 0.25)",
  },
  text: {
    fontSize: 38,
    color: "#000",
    marginTop: -10,
  },
});

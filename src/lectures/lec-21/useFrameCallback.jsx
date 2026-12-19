import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import Animated, {
  useAnimatedStyle,
  useFrameCallback,
  useSharedValue,
} from "react-native-reanimated";

const GRAVITY = 900;
const BOUNCE_FORCE = -550;
const GROUND_Y = 350;
const PLAYER_SIZE = 40;

export default function UseFrameCallback() {
  // Player physics values
  const playerY = useSharedValue(0);
  const velocityY = useSharedValue(0);

  // Game state
  const [isRunning, setIsRunning] = useState(false);

  // GAME LOOP
  const gameLoop = useFrameCallback((frameInfo) => {
    // Delta time in seconds
    const deltaTime = (frameInfo.timeSincePreviousFrame ?? 0) / 1000;

    // Avoid unusually large physics updates
    const dt = Math.min(deltaTime, 0.032);

    // 1. Apply gravity
    velocityY.value += GRAVITY * dt;

    // 2. Update player position
    playerY.value += velocityY.value * dt;

    // 3. Ground collision detection
    if (playerY.value >= GROUND_Y - PLAYER_SIZE) {
      // Keep player on the ground
      playerY.value = GROUND_Y - PLAYER_SIZE;

      // Bounce player upward
      velocityY.value = BOUNCE_FORCE;
    }
  }, false);

  // Player animated style
  const playerStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: playerY.value }],
  }));

  // Start game
  const startGame = () => {
    gameLoop.setActive(true);
    setIsRunning(true);
  };

  // Pause game
  const pauseGame = () => {
    gameLoop.setActive(false);
    setIsRunning(false);
  };

  // Reset game
  const resetGame = () => {
    gameLoop.setActive(false);

    playerY.value = 0;
    velocityY.value = 0;

    setIsRunning(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Mini Bounce Game</Text>

      {/* Game Area */}
      <View style={styles.gameArea}>
        {/* Player */}
        <Animated.View style={[styles.player, playerStyle]} />

        {/* Ground */}
        <View style={styles.ground} />
      </View>

      {/* Controls */}
      <View style={styles.controls}>
        <Pressable
          style={styles.button}
          onPress={isRunning ? pauseGame : startGame}
        >
          <Text style={styles.buttonText}>{isRunning ? "Pause" : "Start"}</Text>
        </Pressable>

        <Pressable style={styles.button} onPress={resetGame}>
          <Text style={styles.buttonText}>Reset</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#151515",
    justifyContent: "center",
    padding: 20,
  },

  heading: {
    color: "white",
    fontSize: 25,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 30,
  },

  gameArea: {
    height: 360,
    backgroundColor: "#252525",
    borderRadius: 15,
    overflow: "hidden",
    position: "relative",
  },

  player: {
    position: "absolute",
    top: 0,
    left: 40,
    width: PLAYER_SIZE,
    height: PLAYER_SIZE,
    borderRadius: PLAYER_SIZE / 2,
    backgroundColor: "#F2B544",
  },

  ground: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: 10,
    backgroundColor: "#527965",
  },

  controls: {
    flexDirection: "row",
    justifyContent: "center",
    gap: 15,
    marginTop: 25,
  },

  button: {
    backgroundColor: "#527965",
    paddingHorizontal: 30,
    paddingVertical: 13,
    borderRadius: 10,
  },

  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});

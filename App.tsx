import React from "react";
import { View, StyleSheet, TouchableWithoutFeedback, Text, useWindowDimensions } from "react-native";
import { StatusBar } from "expo-status-bar";
import { CentralStack } from "./components/CentralStack";
import { PlayerBlock } from "./components/PlayerBlock";
import { TimerBar } from "./components/TimerBar";
import { GameOverlay } from "./components/GameOverlay";
import { useGameState } from "./hooks/useGameState";
import { useTapSide } from "./hooks/useTapSide";
import { INITIAL_TIME, COLORS } from "./constants/game";

export default function App() {
    const { width, height } = useWindowDimensions();
    const { status, stack, score, timeLeft, playerPos, handleTap, startGame } = useGameState();
    const { handlePress } = useTapSide(handleTap, width);

    return (
        <TouchableWithoutFeedback onPress={handlePress}>
            <View style={[styles.container, { backgroundColor: COLORS.background }]}>
                <StatusBar style="light" backgroundColor={COLORS.background} />
                <TimerBar timeLeft={timeLeft} maxTime={INITIAL_TIME} />
                <Text style={styles.score}>{score}</Text>
                <View style={styles.gameArea}>
                    <CentralStack stack={stack} />
                    <PlayerBlock position={playerPos} />
                </View>
                {status !== "playing" && (
                    <GameOverlay status={status} score={score} onStart={startGame} />
                )}
            </View>
        </TouchableWithoutFeedback>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: "center",
    },
    gameArea: {
        flex: 1,
        justifyContent: "flex-end",
        alignItems: "center",
        alignSelf: "stretch",
        paddingBottom: 40,
    },
    score: {
        fontSize: 72,
        fontWeight: "bold",
        color: "rgba(255, 255, 255, 0.15)",
        position: "absolute",
        top: 60,
    },
});

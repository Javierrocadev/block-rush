import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import type { GameStatus } from "../types/game";

interface GameOverlayProps {
    status: GameStatus;
    score: number;
    onStart: () => void;
}

export const GameOverlay: React.FC<GameOverlayProps> = ({
    status,
    score,
    onStart,
}) => {
    return (
        <View style={styles.overlay}>
            {status === "idle" && (
                <>
                    <Text style={styles.title}>BLOCK RUSH</Text>
                    <Text style={styles.subtitle}>Toca para empezar</Text>
                    <TouchableOpacity style={styles.button} onPress={onStart}>
                        <Text style={styles.buttonText}>JUGAR</Text>
                    </TouchableOpacity>
                </>
            )}
            {status === "gameover" && (
                <>
                    <Text style={styles.title}>GAME OVER</Text>
                    <Text style={styles.scoreText}>Puntuación: {score}</Text>
                    <TouchableOpacity style={styles.button} onPress={onStart}>
                        <Text style={styles.buttonText}>REINTENTAR</Text>
                    </TouchableOpacity>
                </>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    overlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(15, 23, 42, 0.95)",
        justifyContent: "center",
        alignItems: "center",
    },
    title: {
        fontSize: 48,
        fontWeight: "bold",
        color: "#22C55E",
        letterSpacing: 4,
        marginBottom: 16,
    },
    subtitle: {
        fontSize: 20,
        color: "rgba(255, 255, 255, 0.6)",
        marginBottom: 40,
    },
    scoreText: {
        fontSize: 32,
        color: "#FFFFFF",
        marginBottom: 40,
    },
    button: {
        backgroundColor: "#22C55E",
        paddingHorizontal: 48,
        paddingVertical: 16,
        borderRadius: 12,
    },
    buttonText: {
        fontSize: 24,
        fontWeight: "bold",
        color: "#0F172A",
        letterSpacing: 2,
    },
});

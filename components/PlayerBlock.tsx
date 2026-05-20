import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, Easing, useWindowDimensions } from "react-native";
import { BLOCK_SIZE, COLORS } from "../constants/game";
import type { PlayerPosition } from "../types/game";

interface PlayerBlockProps {
    position: PlayerPosition;
}

export const PlayerBlock: React.FC<PlayerBlockProps> = ({ position }) => {
    const { width } = useWindowDimensions();
    const centerX = width / 2 - BLOCK_SIZE / 2;
    const animX = useRef(new Animated.Value(centerX - BLOCK_SIZE - 40)).current;

    useEffect(() => {
        const targetX =
            position === "left"
                ? centerX - BLOCK_SIZE - 40
                : centerX + BLOCK_SIZE + 40;
        Animated.timing(animX, {
            toValue: targetX,
            duration: 150,
            easing: Easing.out(Easing.ease),
            useNativeDriver: true,
        }).start();
    }, [position, centerX]);

    return (
        <Animated.View
            style={[styles.playerBlock, { transform: [{ translateX: animX }] }]}
        />
    );
};

const styles = StyleSheet.create({
    playerBlock: {
        position: "absolute",
        left: 0,
        bottom: 40,
        width: BLOCK_SIZE,
        height: BLOCK_SIZE,
        backgroundColor: COLORS.player,
        borderRadius: 8,
        shadowColor: "#FFFFFF",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 8,
    },
});

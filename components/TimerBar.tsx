import React, { useEffect, useRef } from "react";
import { View, StyleSheet, Animated, useWindowDimensions } from "react-native";
import { COLORS, INITIAL_TIME } from "../constants/game";

interface TimerBarProps {
    timeLeft: number;
    maxTime: number;
}

export const TimerBar: React.FC<TimerBarProps> = ({ timeLeft, maxTime }) => {
    const { width } = useWindowDimensions();
    const animWidth = useRef(new Animated.Value(width)).current;
    const animColor = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        const percentage = timeLeft / maxTime;
        Animated.parallel([
            Animated.timing(animWidth, {
                toValue: width * percentage,
                duration: 50,
                useNativeDriver: false,
            }),
        ]).start();
    }, [timeLeft, maxTime, width]);

    const getColor = () => {
        const percentage = timeLeft / maxTime;
        if (percentage > 0.4) return COLORS.timer_full;
        if (percentage > 0.15) return COLORS.timer_mid;
        return COLORS.timer_low;
    };

    return (
        <View style={[styles.container, { width }]}>
            <Animated.View
                style={[styles.bar, { width: animWidth, backgroundColor: getColor() }]}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        height: 8,
        backgroundColor: "rgba(255, 255, 255, 0.1)",
        position: "absolute",
        top: 0,
        left: 0,
    },
    bar: {
        height: "100%",
        borderRadius: 4,
    },
});

import React from "react";
import { View, StyleSheet } from "react-native";
import { BLOCK_SIZE, BAR_WIDTH, BAR_HEIGHT, COLORS } from "../constants/game";
import type { Block } from "../types/game";

interface CentralStackProps {
    stack: Block[];
}

export const CentralStack: React.FC<CentralStackProps> = ({ stack }) => {
    return (
        <View style={styles.container}>
            {stack.map((block, index) => (
                <View
                    key={block.id}
                    style={[
                        styles.block,
                        index === 0 && styles.activeBlock,
                    ]}
                >
                    {block.bar === "left" && (
                        <View style={[styles.bar, styles.barLeft]} />
                    )}
                    {block.bar === "right" && (
                        <View style={[styles.bar, styles.barRight]} />
                    )}
                </View>
            ))}
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        flexDirection: "column-reverse",
        alignItems: "center",
        justifyContent: "flex-end",
    },
    block: {
        width: BLOCK_SIZE,
        height: BLOCK_SIZE,
        backgroundColor: COLORS.block,
        borderRadius: 8,
        marginVertical: 2,
        position: "relative",
        borderWidth: 2,
        borderColor: "rgba(255, 255, 255, 0.1)",
    },
    activeBlock: {
        borderColor: "rgba(255, 255, 255, 0.4)",
        shadowColor: "#22C55E",
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.6,
        shadowRadius: 10,
    },
    bar: {
        position: "absolute",
        width: BAR_WIDTH,
        height: BAR_HEIGHT,
        backgroundColor: COLORS.block,
        borderRadius: 4,
        top: "50%",
        marginTop: -BAR_HEIGHT / 2,
    },
    barLeft: {
        right: "100%",
        marginRight: -4,
    },
    barRight: {
        left: "100%",
        marginLeft: -4,
    },
});

import type { GestureResponderEvent } from "react-native";
import type { PlayerPosition } from "../types/game";

export const useTapSide = (
    onTap: (side: PlayerPosition) => void,
    screenWidth: number
) => {
    const handlePress = (event: GestureResponderEvent) => {
        const x = event.nativeEvent.pageX;
        onTap(x < screenWidth / 2 ? "left" : "right");
    };
    return { handlePress };
};

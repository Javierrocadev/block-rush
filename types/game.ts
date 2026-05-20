export type Side = "left" | "right" | "none";

export type PlayerPosition = "left" | "right";

export type Block = {
    id: number;
    bar: Side;
};

export type GameStatus = "idle" | "playing" | "gameover";

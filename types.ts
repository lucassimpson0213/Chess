export const SIDES = 2;
export const PIECES = 6;


export type Piece = {
    num: number
}
export enum Pieces {
    PAWN = 0,
    KNIGHT = 1,
    BISHOP = 2,
    ROOK = 3,
    QUEEN = 4,
    KING = 5,
    NONE = 6
}


export const MASK64 = (1n << 64n) - 1n;
export enum Sides  {
    WHITE = 0,
    BLACK = 1
}





export type Bitboard = {
    num: bigint
}


export type GameState = {
     

}

export type History = {
    
}
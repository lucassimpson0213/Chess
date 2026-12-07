
import * as TYPES from './types'
import assert from 'assert';
import { MASK64 } from './types';


export class Board {
    public bb_pieces: TYPES.Bitboard[][]
    public bb_sides: TYPES.Bitboard[]
    public piece_list: number[]
    public starting_pawns_black: bigint
    public starting_pawns_white: bigint
    // public gameState: TYPES.GameState
    //public history: TYPES.History

    public constructor() {

        //this.gameState = gameState
        //this.history = history

        // init empty arrays
        const mk6 = () => [0, 0, 0, 0, 0, 0].map(() => ({ num: 0n }));
        this.bb_pieces = [mk6(), mk6()];
        this.bb_sides = [{ num: 0n }, { num: 0n }, { num: 0n }];

        // fill with static start position

        // white pawns = rank 2
        this.bb_pieces[0][0].num = 0x000000000000FF00n;
        this.starting_pawns_white = this.bb_pieces[0][0].num
        // white knights = b1, g1
        this.bb_pieces[0][1].num = 0x0000000000000042n;
        // white bishops = c1, f1
        this.bb_pieces[0][2].num = 0x0000000000000024n;
        // white rooks = a1, h1
        this.bb_pieces[0][3].num = 0x0000000000000081n;
        // white queen = d1
        this.bb_pieces[0][4].num = 0x0000000000000008n;
        // white king = e1
        this.bb_pieces[0][5].num = 0x0000000000000010n;

        // black pawns = rank 7
        this.bb_pieces[1][0].num = 0x00FF000000000000n;
        this.starting_pawns_black = this.bb_pieces[1][0].num
        // black knights = b8, g8
        this.bb_pieces[1][1].num = 0x4200000000000000n;
        // black bishops = c8, f8
        this.bb_pieces[1][2].num = 0x2400000000000000n;
        // black rooks = a8, h8
        this.bb_pieces[1][3].num = 0x8100000000000000n;
        // black queen = d8
        this.bb_pieces[1][4].num = 0x0800000000000000n;
        // black king = e8
        this.bb_pieces[1][5].num = 0x1000000000000000n;

        // sides
        this.bb_sides[0].num = this.bb_pieces[0].reduce((a, bb) => a | bb.num, 0n); // white
        this.bb_sides[1].num = this.bb_pieces[1].reduce((a, bb) => a | bb.num, 0n); // black
        this.bb_sides[2].num = this.bb_sides[0].num | this.bb_sides[1].num;         // all
        this.piece_list = this.fillPieceList()
    }


    public printBoard() {
        let sum = 0
        for (let i = 0; i < 64; i++) {
            sum++

            switch (this.piece_list[i]) {
                case 0:
                    process.stdout.write("P ")
                    break;
                case -0:
                    process.stdout.write("p ")
                    break;
                case 1:
                    process.stdout.write("K ")
                    break;
                case -1:
                    process.stdout.write("k ")
                    break;
                case 2:
                    process.stdout.write("B ")
                    break;
                case -2:
                    process.stdout.write("b ")
                    break;
                case 3:
                    process.stdout.write("R ")
                    break;
                case -3:
                    process.stdout.write("r ")
                    break;
                case 4:
                    process.stdout.write("Q ")
                    break;
                case -4:
                    process.stdout.write("q ")
                    break;
                case 5:
                    process.stdout.write("KING ")
                    break;
                case -5:
                    process.stdout.write("king ")
                    break;
                case 6:
                    process.stdout.write("E ")
                    break;
                default:
                    break;



            }

            if (sum === 8) {
                console.log();
                sum = 0
            }

        }
    }


    public printBitString(bitString: string) {
        let sum = 0
        for (let i = 0; i < 64; i++) {
            sum++

            process.stdout.write(bitString[i])




            if (sum === 8) {
                console.log();
                sum = 0
            }
        }

    }


    public generatePawnMoves(sq: number, side: TYPES.Sides) {
        let pawnBitboard = this.bb_pieces[side][TYPES.Pieces.PAWN].num
        const occUS = this.bb_sides[side].num
        const occThem = side === TYPES.Sides.BLACK ? this.bb_sides[TYPES.Sides.WHITE].num : this.bb_sides[TYPES.Sides.BLACK].num
        const occAll = (occUS | occThem) & MASK64;
        const empty = ~(occAll) & MASK64

        
        //console.log(occUS.toString(2).padStart(64, "0"))
        //console.log(occThem.toString(2).padStart(64, "0"))
        //console.log(occAll.toString(2).padStart(64, "0"))
        //console.log(empty.toString(2).padStart(64, "0"))
        //console.log("\n")





        console.log("OCC ALL",  occAll.toString(2).padStart(64, "0"))

        const FILE_A = 0x0101010101010101n;
        const FILE_H = 0x8080808080808080n;




        let capRight;
        let capLeft;
        let single;
        let double;
        if (side === TYPES.Sides.WHITE) {
            console.log(pawnBitboard.toString(2).padStart(64, "0"))
            console.log("pawn bitboard start :", pawnBitboard.toString(2).padStart(64, "0"))
            capRight = ((pawnBitboard & ~(FILE_A)) >> 7n) & occThem
            capLeft = ((pawnBitboard & ~(FILE_H)) >> 9n) & occThem & MASK64
            single = (pawnBitboard >> 8n) & empty
            double = ((pawnBitboard & this.starting_pawns_white) & empty >> 8n) >> 8n & empty
            console.log("Pawn Moves (side =", side === TYPES.Sides.WHITE ? "WHITE" : "BLACK", ")");

            console.log("  ├─ Capture Right :",
                this.printBitString(capRight.toString(2).padStart(64, "0"))
            );

            console.log("  ├─ Capture Left  :",
                this.printBitString(capLeft.toString(2).padStart(64, "0"))
            );

            console.log("  ├─ Single Push   :",
                this.printBitString(single.toString(2).padStart(64, "0"))
            );

            console.log("  └─ Double Push   :",
                this.printBitString(double.toString(2).padStart(64, "0"))
            );

            console.log(); // spacer

        }
        else {
            console.log("=== Black Pawn Movegen Debug ===");

            console.log("pawns (black):");
            this.printBitString(pawnBitboard.toString(2).padStart(64, "0"));

            // capLeft = ((pawnBitboard & ~(FILE_A)) >> 9n) & empty
            console.log("\ncapLeft step1: (pawns & ~FILE_A)");
            this.printBitString((pawnBitboard & ~FILE_A).toString(2).padStart(64, "0"));

            console.log("capLeft step2: step1 >> 9");
            this.printBitString(((pawnBitboard & ~FILE_A) >> 9n).toString(2).padStart(64, "0"));

            console.log("capLeft FINAL: step2 & empty");
            this.printBitString((((pawnBitboard & ~FILE_A) >> 9n) & empty).toString(2).padStart(64, "0"));

            // capRight = ((pawnBitboard & ~(FILE_H)) >> 7n) & empty
            console.log("\ncapRight step1: (pawns & ~FILE_H)");
            this.printBitString((pawnBitboard & ~FILE_H).toString(2).padStart(64, "0"));

            console.log("capRight step2: step1 >> 7");
            this.printBitString(((pawnBitboard & ~FILE_H) >> 7n).toString(2).padStart(64, "0"));

            console.log("capRight FINAL: step2 & empty");
            this.printBitString((((pawnBitboard & ~FILE_H) >> 7n) & empty).toString(2).padStart(64, "0"));

            // single = (pawnBitboard << 8n) & empty
            console.log("\nsingle step1: pawns << 8");
            this.printBitString((pawnBitboard << 8n).toString(2).padStart(64, "0"));

            console.log("single FINAL: step1 & empty");
            this.printBitString(((pawnBitboard << 8n) & empty).toString(2).padStart(64, "0"));

            // double = ((pawnBitboard) << 8n & empty) >> 8n & empty
            console.log("\ndouble step1: pawns << 8");
            this.printBitString((pawnBitboard << 8n).toString(2).padStart(64, "0"));

            console.log("double step2: step1 & empty");
            this.printBitString(((pawnBitboard << 8n) & empty).toString(2).padStart(64, "0"));

            console.log("double step3: step2 >> 8");
            this.printBitString((((pawnBitboard << 8n) & empty) >> 8n).toString(2).padStart(64, "0"));

            console.log("double FINAL: step3 & empty");
            this.printBitString(((((pawnBitboard << 8n) & empty) >> 8n) & empty).toString(2).padStart(64, "0"));
            capLeft = ((pawnBitboard & ~(FILE_A)) << 9n) & occThem
            capRight = ((pawnBitboard & ~(FILE_H)) << 7n) & occThem
            single = (pawnBitboard << 8n) & empty
            double = ((pawnBitboard & this.starting_pawns_black) << 8n & empty) << 8n & empty
        }



        assert(single)
        assert(double)
        assert(capLeft)
        assert(capRight)


        return {single, double, capLeft, capRight}

    }

    public fillPieceList() {
        this.piece_list = new Array(64).fill(6);

        const pieces = [
            TYPES.Pieces.KNIGHT,
            TYPES.Pieces.BISHOP,
            TYPES.Pieces.ROOK,
            TYPES.Pieces.PAWN,
            TYPES.Pieces.QUEEN,
            TYPES.Pieces.KING
        ]

        for (const piece of pieces) {
            let pieceBlackBitboard = this.bb_pieces[TYPES.Sides.BLACK][piece].num & MASK64
            let pieceWhiteBitboard = this.bb_pieces[TYPES.Sides.WHITE][piece].num & MASK64


            while (pieceBlackBitboard != 0n) {
                let bb = -pieceBlackBitboard & pieceBlackBitboard

                console.log("debugging logging")
                console.log(-pieceBlackBitboard.toString(2).padStart(64, "0"))
                console.log(pieceBlackBitboard.toString(2).padStart(64, "0"))

                let index = Math.log2(Number(bb))


                this.piece_list[index] = piece
                pieceBlackBitboard = pieceBlackBitboard & (pieceBlackBitboard - 1n)

            }

            while (pieceWhiteBitboard != 0n) {
                let dd = -pieceWhiteBitboard & pieceWhiteBitboard

                let index = Math.log2(Number(dd))
                this.piece_list[index] = -(piece);
                pieceWhiteBitboard = pieceWhiteBitboard & (pieceWhiteBitboard - 1n)

            }


        }
        return this.piece_list
    }

    public printPieceList() {

        for (let i = 0; i < this.piece_list.length; i++) {
            console.log(this.piece_list[i]);
        }
    }

    public testBit() {
        console.log("test bit", this.bb_pieces[TYPES.Sides.WHITE][TYPES.Pieces.PAWN].num.toString(2).padStart(64, "0"))
        console.log("test rook", this.bb_pieces[TYPES.Sides.BLACK][TYPES.Pieces.ROOK].num.toString(2).padStart(64, "0"))
    }


    public getPiece(side: TYPES.Sides, piece: TYPES.Pieces): TYPES.Bitboard {
        return this.bb_pieces[side][piece];
    }

    public getAll() {
        return this.bb_sides[TYPES.Sides.WHITE].num | this.bb_sides[TYPES.Sides.BLACK].num
    }

    public getEmptySquares() {
        return MASK64 ^ (this.bb_sides[TYPES.Sides.WHITE].num | this.bb_sides[TYPES.Sides.BLACK].num)
    }

}






const board = new Board();






board.fillPieceList()
console.log("piece list", board.printBoard())
console.log(board.generatePawnMoves(8, TYPES.Sides.BLACK))




// all pawns on rank 2

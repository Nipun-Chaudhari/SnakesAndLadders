import React from "react";

const rows = 10;
const cols = 10;
const gameGrid = Array.from({ length: rows }, (_, rowIndex) =>
    Array.from({ length: cols }, (_, colIndex) => {
        const isEvenRow = rowIndex % 2 === 0;
        const base = (rows - 1 - rowIndex) * cols;
        return isEvenRow ? base + cols - colIndex : base + colIndex + 1;
    })
);

function GameBoard() {
    return (
        <div className="game-board">
            <div className="grid grid-cols-10 gap-0 border-2 border-black w-fit">
                {gameGrid.flat().map((cell, index) => (
                    <div
                        key={index}
                        className={`w-16 h-16 border border-black flex items-center justify-center text-xs font-semibold
                            ${cell === 1 ? 'bg-red-500 text-white text-2xl' : cell === 100 ? 'bg-green-500 text-white text-2xl' : 'bg-white'}`}
                    >
                        {cell === 1 ? "Start" : cell === 100 ? "Finish" : cell}
                    </div>
                ))}
            </div>
        </div>
    );
}

export default GameBoard;
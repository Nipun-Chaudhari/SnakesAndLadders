import { React, useState } from "react";

function rollDice() {
    return Math.floor(Math.random() * 6) + 1;
}

export default function Dice() {
    const [diceValue, setDiceValue] = useState(1);

    return (
        <div className="flex flex-col items-center align-middle space-y-4 mr-8 rounded p-4  relative">
            <div className="font-bold text-5xl">{diceValue}</div>
            <button 
            className="text-white bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded"
            onClick={() => setDiceValue(rollDice())}>Roll Dice</button>
        </div>
    );
}
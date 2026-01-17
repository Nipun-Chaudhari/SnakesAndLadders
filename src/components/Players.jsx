import React, { useState } from "react";

function Players() {
    const [player, setPlayer] = useState({ name: "", position: 1 });
    const [players, setPlayers] = useState([]);
    return (
        <div className="flex flex-col items-center space-y-4 mr-8 border-2 rounded p-4 bg-white relative">
            <div className="flex justify-center">
                <input
                    type="text"
                    placeholder="Enter player name"
                    className="border border-gray-300 rounded px-2 py-1 mr-2"
                    value={player.name}
                    onChange={(e) => setPlayer(player => ({ ...player, name: e.target.value }))}
                />
                <button
                    className="text-white bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded"
                    onClick={() => {
                        setPlayers([...players, player]);
                        setPlayer({ name: "", position: 1 });
                    }}
                >
                    Add Player
                </button>
            </div>

            <div>
                {players.map((player, index) => (
                    <div key={index} className="flex flex-col bg-gray-200 p-2 m-2 rounded">
                        {player.name}
                    </div>
                ))}
            </div>

            <div className="absolute bottom-4">
                <button
                    className="text-white bg-blue-500 hover:bg-blue-700 px-4 py-2 rounded"
                >
                    Start Game
                </button>
            </div>
        </div>
    );
}

export default Players;

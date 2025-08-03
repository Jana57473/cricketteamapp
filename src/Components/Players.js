import React, { useState } from 'react';
import roh from '../assets/images/roh.jpg';
import bum from '../assets/images/bum.jpg';
import vir from '../assets/images/vir.jpg';
import '../index.css';

const Players = () => {
  const [players, setPlayers] = useState([
    { name: 'Rohit Sharma', role: 'Batsman', runs: 9580, image: roh },
    { name: 'Jasprit Bumrah', role: 'Bowler', runs: 85, image: bum },
    { name: 'Virat Kohli', role: 'All-Rounder', runs: 12050, image: vir },
  ]);

  const [selected, setSelected] = useState(null);

  const sortByRole = () => {
    const sorted = [...players].sort((a, b) => a.role.localeCompare(b.role));
    setPlayers(sorted);
  };

  const sortByRuns = () => {
    const sorted = [...players].sort((a, b) => b.runs - a.runs);
    setPlayers(sorted);
  };

  return (
    <div className="app-container">
      <h2 className="heading">🏏 Players</h2>

      <div className="button-group">
        <button onClick={sortByRole}>Sort by Role</button>
        <button onClick={sortByRuns}>Sort by Runs</button>
      </div>

      <div className="players">
        {players.map((player, index) => (
          <div key={index} className="card" onClick={() => setSelected(player)}>
            <img src={player.image} alt={player.name} />
            <h3>{player.name}</h3>
            <p><strong>Role:</strong> {player.role}</p>
            <p>🏏 Runs: {player.runs}</p>
          </div>
        ))}
      </div>

      {selected && (
        <div className="popup">
          <h3>📋 Player Details</h3>
          <p><strong>Name:</strong> {selected.name}</p>
          <p><strong>Role:</strong> {selected.role}</p>
          <p><strong>Runs:</strong> {selected.runs}</p>
          <button onClick={() => setSelected(null)}>Close</button>
        </div>
      )}
    </div>
  );
};

export default Players;

import React, { useState } from 'react';
import './scoreboard.css';

const Scoreboard = () => {
    const [team1, setTeam1] = useState('Team A');
    const [team2, setTeam2] = useState('Team B');
    const [score1, setScore1] = useState(0);
    const [score2, setScore2] = useState(0);

    const handleScore1Change = (amount) => {
        setScore1(score1 + amount);
    };

    const handleScore2Change = (amount) => {
        setScore2(score2 + amount);
    };

    return (
        <div className="scoreboard">
            <div className="team">
                <h2>{team1}</h2>
                <div className="score">{score1}</div>
                <button onClick={() => handleScore1Change(1)}>+1</button>
                <button onClick={() => handleScore1Change(2)}>+2</button>
                <button onClick={() => handleScore1Change(3)}>+3</button>
            </div>
            <div className="team">
                <h2>{team2}</h2>
                <div className="score">{score2}</div>
                <button onClick={() => handleScore2Change(1)}>+1</button>
                <button onClick={() => handleScore2Change(2)}>+2</button>
                <button onClick={() => handleScore2Change(3)}>+3</button>
            </div>
        </div>
    );
};

export default Scoreboard;
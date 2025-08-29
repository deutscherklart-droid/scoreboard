import React, { useState } from 'react';
import Scoreboard from './components/Scoreboard';
import './styles/scoreboard.css';

function App() {
    const [teamA, setTeamA] = useState({ name: 'Team A', score: 0 });
    const [teamB, setTeamB] = useState({ name: 'Team B', score: 0 });

    const updateScore = (team, amount) => {
        if (team === 'A') {
            setTeamA(prev => ({ ...prev, score: prev.score + amount }));
        } else {
            setTeamB(prev => ({ ...prev, score: prev.score + amount }));
        }
    };

    const changeTeamName = (team, newName) => {
        if (team === 'A') {
            setTeamA(prev => ({ ...prev, name: newName }));
        } else {
            setTeamB(prev => ({ ...prev, name: newName }));
        }
    };

    return (
        <div className="App">
            <h1>Basketball Scoreboard</h1>
            <Scoreboard 
                teamA={teamA} 
                teamB={teamB} 
                updateScore={updateScore} 
                changeTeamName={changeTeamName} 
            />
        </div>
    );
}

export default App;
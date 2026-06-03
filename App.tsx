import { useState } from 'react';
import HomeScreen from './src/screens/HomeScreen';
import GameScreen from './src/screens/GameScreen';
import LeaderboardScreen from './src/screens/LeaderboardScreen';

type Screen = 'home' | 'game' | 'leaderboard';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [lastScore, setLastScore] = useState<number | undefined>(undefined);
  const [playerName, setPlayerName] = useState('');
  const [gameKey, setGameKey] = useState(0);

  if (currentScreen === 'home') {
    return (
      <HomeScreen
        onStartGame={(name) => {
          setPlayerName(name);
          setGameKey(k => k + 1);
          setCurrentScreen('game');
        }}
        onShowLeaderboard={() => {
          setLastScore(undefined);
          setCurrentScreen('leaderboard');
        }}
      />
    );
  }

  if (currentScreen === 'game') {
    return (
      <GameScreen
        key={gameKey}
        playerName={playerName}
        onGameOver={(finalScore) => {
          setLastScore(finalScore);
          setCurrentScreen('leaderboard');
        }}
        onGoHome={() => setCurrentScreen('home')}
      />
    );
  }

  if (currentScreen === 'leaderboard') {
    return (
      <LeaderboardScreen
        lastScore={lastScore}
        onPlayAgain={() => {
          setLastScore(undefined);
          setGameKey(k => k + 1);
          setCurrentScreen('game');
        }}
        onGoHome={() => setCurrentScreen('home')}
      />
    );
  }

  return null;
}
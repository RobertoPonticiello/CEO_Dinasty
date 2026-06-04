import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { StartScreen } from '../components/screens/StartScreen';
import { GameScreen } from '../components/screens/GameScreen';
import { SuccessionScreen } from '../components/screens/SuccessionScreen';
import { GameOverScreen } from '../components/screens/GameOverScreen';
import { VictoryScreen } from '../components/screens/VictoryScreen';
import { DynastyArchive } from '../components/screens/DynastyArchive';
import { CVScreen } from '../components/screens/CVScreen';
import { DeathScreen } from '../components/screens/DeathScreen';

export default function App() {
  const init = useGameStore((s) => s.init);
  const screen = useGameStore((s) => s.screen);
  const isLoading = useGameStore((s) => s.isLoading);

  useEffect(() => {
    void init();
  }, [init]);

  return (
    <div style={{
      width: '100vw', height: '100vh', position: 'fixed', inset: 0,
      maxWidth: 480, margin: '0 auto', overflow: 'hidden',
    }}>
      {isLoading ? <StartScreen /> : (
        <>
          {screen === 'start' && <StartScreen />}
          {screen === 'game' && <GameScreen />}
          {screen === 'succession' && <SuccessionScreen />}
          {screen === 'game_over' && <GameOverScreen />}
          {screen === 'victory' && <VictoryScreen />}
          {screen === 'archive' && <DynastyArchive />}
          {screen === 'cv' && <CVScreen />}
          {screen === 'dying' && <DeathScreen />}
        </>
      )}
    </div>
  );
}

import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from 'react';
import { useGameStore } from '../store/gameStore';
import { StartScreen } from '../components/screens/StartScreen';
import { GameScreen } from '../components/screens/GameScreen';
import { SuccessionScreen } from '../components/screens/SuccessionScreen';
import { GameOverScreen } from '../components/screens/GameOverScreen';
import { VictoryScreen } from '../components/screens/VictoryScreen';
import { DynastyArchive } from '../components/screens/DynastyArchive';
import { CVScreen } from '../components/screens/CVScreen';
export default function App() {
    const init = useGameStore((s) => s.init);
    const screen = useGameStore((s) => s.screen);
    const isLoading = useGameStore((s) => s.isLoading);
    useEffect(() => {
        void init();
    }, [init]);
    return (_jsx("div", { style: {
            width: '100vw', height: '100vh', position: 'fixed', inset: 0,
            maxWidth: 480, margin: '0 auto', overflow: 'hidden',
        }, children: isLoading ? _jsx(StartScreen, {}) : (_jsxs(_Fragment, { children: [screen === 'start' && _jsx(StartScreen, {}), screen === 'game' && _jsx(GameScreen, {}), screen === 'succession' && _jsx(SuccessionScreen, {}), screen === 'game_over' && _jsx(GameOverScreen, {}), screen === 'victory' && _jsx(VictoryScreen, {}), screen === 'archive' && _jsx(DynastyArchive, {}), screen === 'cv' && _jsx(CVScreen, {})] })) }));
}

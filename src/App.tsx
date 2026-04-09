
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import WorldMap from './pages/WorldMap';
import BattleSystem from './pages/BattleSystem';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<WorldMap />} />
        <Route path="/battle/:grade" element={<BattleSystem />} />
      </Routes>
    </Router>
  );
}

export default App;

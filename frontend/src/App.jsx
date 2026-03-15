import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import MissionDetail from './pages/MissionDetail';
import NewMission from './pages/NewMission';
import Register from './pages/Register';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import MissionsList from './pages/MissionsList';
import Billing from './pages/Billing';
import Adrcompliance from './pages/ADRCompliance';
import Profile from './pages/Profile';
import AdminPanel from './pages/AdminPanel';
import About from './pages/About';
import Contact from './pages/Contact';

function App() {
  return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/missions/[id]" element={<MissionDetail />} />
        <Route path="/missions/new" element={<NewMission />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Home />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/missions" element={<MissionsList />} />
        <Route path="/billing" element={<Billing />} />
        <Route path="/adr" element={<Adrcompliance />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/admin" element={<AdminPanel />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
  );
}

export default App;
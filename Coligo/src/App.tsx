import CssBaseline from '@mui/material/CssBaseline';
import NavBar from "./components/navBar"
import HouseIcon from '@mui/icons-material/House';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import AutoStoriesIcon from '@mui/icons-material/AutoStories';
import SchoolIcon from '@mui/icons-material/School';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CampaignIcon from '@mui/icons-material/Campaign';
import MiniDrawer from './components/sideBar';
import Box from '@mui/material/Box';
import './App.css'
import { useNavigate, Routes, Route } from 'react-router-dom';
import Cover from './components/cover';




function App() {

  const navigate = useNavigate();

  const items = [
    { text: 'Dashboard', icon: <HouseIcon />, onClick: () => navigate('/dashboard') },
    { text: 'Schedule', icon: <CalendarMonthIcon />, onClick: () => navigate('/schedule') },
    { text: 'Courses', icon: <AutoStoriesIcon />, onClick: () => navigate('/courses') },
    { text: 'Gradebook', icon: <SchoolIcon />, onClick: () => navigate('/gradebook') },
    { text: 'Performance', icon: <TrendingUpIcon />, onClick: () => navigate('/performance') },
    { text: 'Announcement', icon: <CampaignIcon />, onClick: () => navigate('/announcement') },

  ];

  return (
    <>
      <CssBaseline />
      <Box sx={{ display: 'flex', width: '100%' }}>
        {/* Sidebar */}
        <Box sx={{ width: 'fit-content' }}>
          <MiniDrawer title="Coligo" items={items} />
        </Box>

        {/* Main Area */}
        <Box sx={{ width: 'fit-content', flexGrow: 1 }}>
          <NavBar />
          <Box sx={{ padding: 2 }}>
            {/* Add content here */}
            <Routes>
              <Route path="/dashboard" element={<Cover />} />
              <Route path="/schedule" element={<Cover />} />
              <Route path="/courses" element={<Cover />} />
              <Route path="/gradebook" element={<Cover />} />
              <Route path="/performance" element={<Cover />} />
              <Route path="/announcement" element={<Cover />} />
              <Route path="*" element={<h2>Welcome to the site</h2>} />
            </Routes>
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default App

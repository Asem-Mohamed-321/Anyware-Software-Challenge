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
import Login from './components/login';
import Register from './components/register';

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';

import requireAuth from './HOC/requireAuth';





function App() {

  //this useEffect to auto logout when the token expires
  useEffect(() => {
  const token = localStorage.getItem("token");
  const exp = localStorage.getItem("tokenExp");

  if (token && exp) {
    const isExpired = Date.now() >= parseInt(exp) * 1000;
    if (isExpired) {
      localStorage.clear();
      toast.error("Session expired, please login again.");
      navigate("/login");
    }
  }
}, []);


  const navigate = useNavigate();

  const items = [
    { text: 'Dashboard', icon: <HouseIcon />, onClick: () => navigate('/dashboard') },
    { text: 'Schedule', icon: <CalendarMonthIcon />, onClick: () => navigate('/schedule') },
    { text: 'Courses', icon: <AutoStoriesIcon />, onClick: () => navigate('/courses') },
    { text: 'Gradebook', icon: <SchoolIcon />, onClick: () => navigate('/gradebook') },
    { text: 'Performance', icon: <TrendingUpIcon />, onClick: () => navigate('/performance') },
    { text: 'Announcement', icon: <CampaignIcon />, onClick: () => navigate('/announcement') },
  ];

  const ProtectedCover = requireAuth(Cover);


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
              <Route path="/dashboard" element={<ProtectedCover />} />
              <Route path="/schedule" element={<Cover />} />
              <Route path="/courses" element={<Cover />} />
              <Route path="/gradebook" element={<Cover />} />
              <Route path="/performance" element={<Cover />} />
              <Route path="/announcement" element={<Cover />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<h2>Welcome to <u>HOME PAGE</u></h2>} />
              <Route path="*" element={<h2>Welcome to the site</h2>} />
            </Routes>
            <ToastContainer position="top-right" autoClose={3000} />

          </Box>
        </Box>
      </Box>
    </>
  );
}

export default App

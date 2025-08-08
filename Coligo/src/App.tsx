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
import Login from './components/login';
import Register from './components/register';

import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useEffect } from 'react';

import Announcements from './components/announcementList';
import QuizList from './components/quizList';
import type { Quiz } from './components/quizList';
import {  useState } from 'react';
import axios from 'axios';
import Dashboard from './components/dashboard';
import ReusableCard from './components/ReusableCard';
import Home from './components/home';
import NotFound from './components/NotFound';
import ProtectedLayout from './components/protectedLayout';

import { useTranslation } from 'react-i18next';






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
  const {t} = useTranslation();

  const items = [
    { text: t('dashboard'), icon: <HouseIcon />, onClick: () => navigate('/dashboard') },
    { text: t('schedule'), icon: <CalendarMonthIcon />, onClick: () => navigate('/schedule') },
    { text: t('courses'), icon: <AutoStoriesIcon />, onClick: () => navigate('/courses') },
    { text: t('gradebook'), icon: <SchoolIcon />, onClick: () => navigate('/gradebook') },
    { text: t('performance'), icon: <TrendingUpIcon />, onClick: () => navigate('/performance') },
    { text: t('announcements'), icon: <CampaignIcon />, onClick: () => navigate('/announcement') },
  ];

  const [quizzes, setQuizzes] = useState<Quiz[]>([]);

  useEffect(() => {
    axios.get<Quiz[]>('http://localhost:3001/api/quizzes').then(res => {
      setQuizzes(res.data);
    });
  }, []);

  return (
    <>
      
      <Box sx={{ display: 'flex', width: '100%' }}>
        {/* Sidebar */}
        <Box sx={{ width: 'fit-content' }}>
          <MiniDrawer title="Coligo" items={items} />
        </Box>

        {/* Main Area */}
        <Box sx={{ width: 'fit-content', flexGrow: 1 }}>
          <NavBar />
          <Box sx={{ padding: 2 }}>
            <Routes>
              {/* Protected Routes */}
              <Route element={<ProtectedLayout />}>
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/schedule" element={<ReusableCard><h2>Schedule page</h2></ReusableCard>} />
                <Route path="/courses" element={<ReusableCard><h2>Courses page</h2></ReusableCard>} />
                <Route path="/gradebook" element={<ReusableCard><h2>Gradebook page</h2></ReusableCard>} />
                <Route path="/performance" element={<ReusableCard><h2>Performance page</h2></ReusableCard>} />
                <Route path="/announcement" element={
                  <Announcements limit={2} showToggle={true} title={t('announcements')} />
                } />
                <Route path="/quizList" element={
                  <QuizList
                    quizzes={quizzes}
                    limit={2}
                    showToggle
                    title="What's due"
                    onViewQuiz={(quiz) => alert(`Viewing ${quiz.title}`)}
                  />
                } />
              </Route>

              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="*" element={<NotFound />} />
            </Routes>

            <ToastContainer position="top-right" autoClose={3000} />

          </Box>
        </Box>
      </Box>
    </>
  );
}

export default App

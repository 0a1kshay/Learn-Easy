import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { Navbar, ParticlesBackground, FloatingChatButton } from './components/Layout';
import { Background3D } from './components/Background3D';
import { AIChatBot } from './components/AIChat';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { CourseDetail } from './pages/CourseDetail';
import { LessonView } from './pages/LessonView';
import { Achievements } from './pages/Achievements';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { useChatStore, useThemeStore } from './store';
import './index.css';

/**
 * Main App Component
 * Handles routing, global layout, and theme initialization
 */
function App() {
  const { isOpen, toggleChat } = useChatStore();
  const { isDark, setTheme } = useThemeStore();

  // Initialize theme on mount and persist
  useEffect(() => {
    // Check for saved theme preference or default to dark
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme !== null) {
      const isDarkMode = savedTheme === 'dark';
      setTheme(isDarkMode);
    }
  }, []);

  // Apply theme changes to document
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  return (
    <Router>
      <div className="min-h-screen relative">
        {/* Immersive 3D Background - Overlays entire site */}
        <Background3D />
        
        {/* Animated Background */}
        <ParticlesBackground />

        {/* Navigation */}
        <Navbar />

        {/* Main Content */}
        <main className="relative z-10">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />
            <Route path="/lessons/:lessonId" element={<LessonView />} />
            <Route path="/lessons/demo" element={<LessonView />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>

        {/* AI Chat Bot */}
        <AIChatBot />
        
        {/* Floating Chat Button */}
        {!isOpen && <FloatingChatButton onClick={toggleChat} />}
      </div>
    </Router>
  );
}

export default App;


import React from 'react'
import { BrowserRouter as Router, Routes, Route , Link , Navigate} from 'react-router-dom'
import SignIn from './pages/Auth/SignIn';
import SignUp from './pages/Auth/SignUp';
import NotFound from './pages/NotFound';
import Dashboard from './pages/Dashboard/Dashboard';
import DocumentsList from './pages/Documents/DocumentsList';
import DocumentDetails from './pages/Documents/DocumentDetails';
import FlashCardList from './pages/Flashcards/FlashCardList';
import FlashCard from './pages/Flashcards/FlashCard';
import QuizTake from './pages/Quizzes/QuizTake';
import QuizResult from './pages/Quizzes/QuizResult';
import Profile from './pages/Profile/Profile';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  const isAuthenticated = false; 
  const loading = false;
  
   if (loading) {
    return <div className='flex items-center justify-center h-screen'>Loading...</div>;
  }

  return (
    <Router>
      <Routes>
        <Route path="/" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Navigate to="/signin" replace />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/signin" element={<SignIn />} />

        <Route element={<ProtectedRoute isAuthenticated={isAuthenticated} />}>
          <Route path="/dashboard" element={<Dashboard/>} />
          <Route path="/documents" element={<DocumentsList/>} />
          <Route path="/documents/:id" element={<DocumentDetails/>} />
          <Route path="/flashcards" element={<FlashCardList/>} />
          <Route path="/documents/:id/flashcards" element={<FlashCard/>} />
          <Route path="/quizzes/:quizId" element={<QuizTake/>} />
          <Route path="/quizzes/:quizId/results" element={<QuizResult/>} />
          <Route path="/profile" element={<Profile/>} />
        </Route>

        <Route path="*" element={<NotFound/>} />
      </Routes>
    </Router>
  )
}

export default App
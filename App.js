 import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import ProjectList from './components/ProjectList';
import TaskList from './components/TaskList';
import Messaging from './components/Messaging';
import FeedbackForm from './components/FeedbackForm';

function App() {
  const token = localStorage.getItem('token');
  return (
    <div className="container mx-auto p-4">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={token ? <Dashboard /> : <Navigate to="/login" />} />
        <Route path="/projects" element={token ? <ProjectList /> : <Navigate to="/login" />} />
        <Route path="/tasks/:projectId" element={token ? <TaskList /> : <Navigate to="/login" />} />
        <Route path="/messages/:userId" element={token ? <Messaging /> : <Navigate to="/login" />} />
        <Route path="/feedback/:projectId" element={token ? <FeedbackForm /> : <Navigate to="/login" />} />
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </div>
  );
}

export default App;
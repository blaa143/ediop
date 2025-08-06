import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

function Dashboard() {
  const [projects, setProjects] = useState([]);
  const token = localStorage.getItem('token');

  useEffect(() => {
    const fetchData = async () => {
      if (!token) {
        console.error('No token found, redirecting to login');
        return;
      }
      try {
        const projectsRes = await axios.get('http://localhost:5000/api/projects', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setProjects(projectsRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error.response?.data || error.message);
      }
    };
    fetchData();
  }, [token]);

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Dashboard</h2>
      {token && <p>Welcome, authenticated user</p>}
      <Link to="/projects" className="text-blue-500 mb-4 block">View All Projects</Link>
      <h3 className="text-xl mb-2">Your Projects</h3>
      <ul className="space-y-2">
        {projects.map((project) => (
          <li key={project.id} className="border p-4 rounded">
            <h4 className="font-bold">{project.title}</h4>
            <p>{project.description}</p>
            <p>Status: {project.status}</p>
            <p>Mentor: {project.mentor?.username} ({project.mentor?.expertise})</p>
            <p>Mentees: {project.mentees?.map(m => m.username).join(', ')}</p>
            <Link to={`/tasks/${project.id}`} className="text-blue-500">View Tasks</Link>
            <Link to={`/feedback/${project.id}`} className="text-blue-500 ml-4">Feedback</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
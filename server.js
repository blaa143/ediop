 const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const taskRoutes = require('./routes/tasks');
const messageRoutes = require('./routes/messages');
const feedbackRoutes = require('./routes/feedback');

const app = express();

app.use(cors({
  origin: ['http://localhost:3000', 'http://192.168.56.1:3000'],
  optionsSuccessStatus: 200,
}));

app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/feedback', feedbackRoutes);

sequelize.sync().then(async () => {
  console.log('Database synced');
  app.listen(5000, () => console.log('Server running on port 5000'));
}).catch(err => console.error('Database sync error:', err));
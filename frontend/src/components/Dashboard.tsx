import React, { useState, useEffect } from 'react';
import {
  Typography,
  Box,
  Fab,
  Button,
  Paper,
  Container,
} from '@mui/material';
import { Add } from '@mui/icons-material';
import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Calendar as BigCalendar, dateFnsLocalizer, Event } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { Task, TaskStatistics } from '../types';
import { tasksAPI } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Statistics from './Statistics';
import { useNavigate } from 'react-router-dom';
import TaskList from './TaskList';
import PriorityBreakdown from './PriorityBreakdown';
import TaskFormDialog from './TaskFormDialog';
import TaskDetailDialog from './TaskDetailDialog';
import { Event as CalendarEvent } from 'react-big-calendar';

const locales = {
  'en-US': enUS,
};

const localizer = dateFnsLocalizer({
  format,
  parse,
  startOfWeek,
  getDay,
  locales,
});

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return '#ef5350'; // red
    case 'medium':
      return '#ff9800'; // orange
    case 'low':
      return '#4caf50'; // green
    default:
      return '#1976d2'; // blue
  }
};

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [calendarEvents, setCalendarEvents] = useState<CalendarEvent[]>([]);
  const [statistics, setStatistics] = useState<TaskStatistics | null>(null);
  const [openDialog, setOpenDialog] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTasks();
    fetchStatistics();
  }, []);

  useEffect(() => {
    const events = tasks.map((task: Task) => {
      const start = new Date(task.due_date);
      if (task.due_time) {
        const [hours, minutes] = task.due_time.split(':');
        start.setHours(parseInt(hours, 10), parseInt(minutes, 10));
      }

      const end = new Date(start);
      if (!task.due_time) {
        end.setDate(start.getDate() + 1);
      } else {
        end.setHours(start.getHours() + 1);
      }

      return {
        title: task.title,
        start,
        end,
        allDay: !task.due_time,
        resource: task,
      };
    });
    setCalendarEvents(events);
  }, [tasks]);

  const fetchTasks = async () => {
    try {
      const tasksData = await tasksAPI.getTasks();
      // Sort tasks: incomplete first, then by due date
      const sortedTasks = tasksData.sort((a, b) => Number(a.is_completed) - Number(b.is_completed) || new Date(a.due_date).getTime() - new Date(b.due_date).getTime());
      setTasks(sortedTasks);
    } catch (error) {
      console.error('Error fetching tasks:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const fetchStatistics = async () => {
    try {
      const stats = await tasksAPI.getStatistics();
      setStatistics(stats);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  };

  const handleTaskSave = () => {
    fetchTasks();
    fetchStatistics();
    handleCloseDialog();
  };

  const handleToggleComplete = async (task: Task) => {
    try {
      await tasksAPI.updateTask(task.id, { is_completed: !task.is_completed });
      fetchTasks();
      fetchStatistics();
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  const handleDeleteTask = async (taskId: number) => {
    try {
      await tasksAPI.deleteTask(taskId);
      fetchTasks();
      fetchStatistics();
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setOpenDialog(true);
  };

  const handleCloseDialog = () => {
    setOpenDialog(false);
    setEditingTask(null);
  };

  const handleSelectEvent = (event: CalendarEvent) => {
    setSelectedTask(event.resource as Task);
    setIsDetailOpen(true);
  };

  const eventStyleGetter = (event: Event) => {
    const task = event.resource as Task;
    const backgroundColor = getPriorityColor(task.priority);
    return {
      style: {
        backgroundColor,
        borderRadius: '5px',
        opacity: 0.8,
        color: 'white',
        border: '0px',
        display: 'block',
      },
    };
  };
  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
          <Typography variant="h4" component="h1" fontWeight="bold">
            Welcome, {user?.full_name}!
          </Typography>
          <Box>
            <Button variant="outlined" onClick={() => navigate('/profile')} sx={{ mr: 1 }}>
              Profile
            </Button>
            <Button variant="contained" onClick={logout} color="secondary">
              Logout
            </Button>
          </Box>
        </Box>

        <Statistics stats={statistics} />

        <Box
          sx={{
            display: 'grid',
            gap: 3,
            gridTemplateColumns: {
              xs: '1fr',
              md: '2fr 1fr',
            },
            mb: 4, // Add margin-bottom to separate from calendar
          }}
        >
          <TaskList
            tasks={tasks}
            isLoading={isLoading}
            onToggleComplete={handleToggleComplete}
            onDelete={handleDeleteTask}
            onEdit={handleEditTask}
          />
          <Box>
            <PriorityBreakdown stats={statistics} />
          </Box>
        </Box>

        {/* Calendar View */}
        <Paper sx={{ p: 2, height: '70vh', mb: 4 }}>
          <Typography variant="h6" component="h2" fontWeight="bold" sx={{ mb: 2 }}>
            Task Calendar
          </Typography>
          <BigCalendar localizer={localizer} events={calendarEvents} startAccessor="start" endAccessor="end" style={{ height: 'calc(100% - 40px)' }} eventPropGetter={eventStyleGetter} onSelectEvent={handleSelectEvent} />
        </Paper>
        {/* Floating Action Button */}
        <Fab
          color="primary"
          aria-label="add"
          sx={{ position: 'fixed', bottom: 16, right: 16 }}
          onClick={() => setOpenDialog(true)}
        >
          <Add />
        </Fab>

        {/* Add/Edit Task Dialog */}
        <TaskFormDialog
          open={openDialog}
          onClose={handleCloseDialog}
          onSave={handleTaskSave}
          task={editingTask}
        />

        {/* Task Detail Dialog */}
        <TaskDetailDialog
          open={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
          task={selectedTask}
          onEdit={handleEditTask}
          onDelete={handleDeleteTask}
        />
      </Container>
    </LocalizationProvider>
  );
};

export default Dashboard;
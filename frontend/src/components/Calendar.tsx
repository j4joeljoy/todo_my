import React, { useState, useEffect } from 'react';
import { Calendar as BigCalendar, dateFnsLocalizer, Event } from 'react-big-calendar';
import { format, parse, startOfWeek, getDay } from 'date-fns';
import { enUS } from 'date-fns/locale';
import 'react-big-calendar/lib/css/react-big-calendar.css';
import { tasksAPI } from '../services/api';
import { Task } from '../types';
import { Container, Paper, Typography, Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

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

const Calendar: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCalendarTasks = async () => {
      try {
        const tasks = await tasksAPI.getTasks();
        const calendarEvents = tasks.map((task: Task) => {
          const start = new Date(task.due_date);
          if (task.due_time) {
            const [hours, minutes] = task.due_time.split(':');
            start.setHours(parseInt(hours, 10), parseInt(minutes, 10));
          }
          
          // For all-day events, Big Calendar expects the end date to be exclusive
          const end = new Date(start);
          if (!task.due_time) {
            end.setDate(start.getDate() + 1);
          } else {
            end.setHours(start.getHours() + 1); // Assume 1-hour duration for timed tasks
          }

          return {
            title: task.title,
            start,
            end,
            allDay: !task.due_time,
            resource: task, // Store original task object
          };
        });
        setEvents(calendarEvents);
      } catch (error) {
        console.error('Error fetching calendar tasks:', error);
      }
    };

    fetchCalendarTasks();
  }, []);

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
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        <Typography variant="h4" component="h1" fontWeight="bold">Task Calendar</Typography>
        <Button variant="outlined" onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
      </Box>
      <Paper sx={{ p: 2, height: '80vh' }}>
        <BigCalendar localizer={localizer} events={events} startAccessor="start" endAccessor="end" style={{ height: '100%' }} eventPropGetter={eventStyleGetter} />
      </Paper>
    </Container>
  );
};

export default Calendar;
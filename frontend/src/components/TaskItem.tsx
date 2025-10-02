import React from 'react';
import { Typography, Box, Card, IconButton, Chip } from '@mui/material';
import { CheckCircle, RadioButtonUnchecked, PriorityHigh, LowPriority, Delete, Edit, Warning } from '@mui/icons-material';
import { format } from 'date-fns';
import { Task } from '../types';

interface TaskItemProps {
  task: Task;
  onToggleComplete: (task: Task) => void;
  onDelete: (taskId: number) => void;
  onEdit: (task: Task) => void;
}

const getPriorityIcon = (priority: string) => {
  switch (priority) {
    case 'high': return <PriorityHigh fontSize="small" />;
    case 'medium': return <Warning fontSize="small" />;
    case 'low': return <LowPriority fontSize="small" />;
    default: return null;
  }
};

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high': return 'error';
    case 'medium': return 'warning';
    case 'low': return 'success';
    default: return 'default';
  }
};

const TaskItem: React.FC<TaskItemProps> = ({ task, onToggleComplete, onDelete, onEdit }) => {
  return (
    <Card
      variant="outlined"
      sx={{
        display: 'flex',
        alignItems: 'center',
        p: 2,
        opacity: task.is_completed ? 0.6 : 1,
        transition: 'opacity 0.3s',
      }}
    >
      <IconButton onClick={() => onToggleComplete(task)} sx={{ mr: 1 }}>
        {task.is_completed ? <CheckCircle color="success" /> : <RadioButtonUnchecked />}
      </IconButton>
      <Box sx={{ flexGrow: 1 }}>
        <Typography
          variant="body1"
          fontWeight="500"
          sx={{ textDecoration: task.is_completed ? 'line-through' : 'none' }}
        >
          {task.title}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {format(new Date(task.due_date), 'MMM dd, yyyy')}
          {task.due_time && ` at ${format(new Date(`2000-01-01T${task.due_time}`), 'p')}`}
        </Typography>
      </Box>
      <Chip
        label={task.priority}
        color={getPriorityColor(task.priority) as any}
        size="small"
        icon={getPriorityIcon(task.priority) || undefined}
        sx={{ mx: 2, textTransform: 'capitalize' }}
      />
      <Box>
        <IconButton size="small" onClick={() => onEdit(task)}>
          <Edit fontSize="small" />
        </IconButton>
        <IconButton size="small" onClick={() => onDelete(task.id)}>
          <Delete fontSize="small" />
        </IconButton>
      </Box>
    </Card>
  );
};

export default TaskItem;
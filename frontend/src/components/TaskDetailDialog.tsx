import React from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, Typography, Box, Chip, IconButton, Button, Divider
} from '@mui/material';
import {
  PriorityHigh, LowPriority, Warning, CalendarToday, AccessTime, Edit, Delete
} from '@mui/icons-material';
import { format } from 'date-fns';
import { Task } from '../types';

interface TaskDetailDialogProps {
  open: boolean;
  onClose: () => void;
  task: Task | null;
  onEdit: (task: Task) => void;
  onDelete: (taskId: number) => void;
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

const TaskDetailDialog: React.FC<TaskDetailDialogProps> = ({ open, onClose, task, onEdit, onDelete }) => {
  if (!task) return null;

  const handleEdit = () => {
    onEdit(task);
    onClose();
  };

  const handleDelete = () => {
    onDelete(task.id);
    onClose();
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" component="div" fontWeight="bold">{task.title}</Typography>
        <Chip
          label={task.priority}
          color={getPriorityColor(task.priority) as any}
          size="small"
          icon={getPriorityIcon(task.priority) || undefined}
          sx={{ textTransform: 'capitalize' }}
        />
      </DialogTitle>
      <DialogContent dividers>
        {task.description && (
          <Typography variant="body1" paragraph>
            {task.description}
          </Typography>
        )}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
          <CalendarToday fontSize="small" color="action" />
          <Typography variant="body2" color="text.secondary">
            Due: {format(new Date(task.due_date), 'EEEE, MMMM dd, yyyy')}
          </Typography>
        </Box>
        {task.due_time && (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <AccessTime fontSize="small" color="action" />
            <Typography variant="body2" color="text.secondary">
              Time: {format(new Date(`2000-01-01T${task.due_time}`), 'p')}
            </Typography>
          </Box>
        )}
      </DialogContent>
      <DialogActions sx={{ p: '16px 24px' }}>
        <Box sx={{ flexGrow: 1 }}>
          <IconButton onClick={handleEdit} color="primary">
            <Edit />
          </IconButton>
          <IconButton onClick={handleDelete} color="error">
            <Delete />
          </IconButton>
        </Box>
        <Button onClick={onClose}>Close</Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskDetailDialog;
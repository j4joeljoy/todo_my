import React, { useState, useEffect } from 'react';
import {
  Dialog, DialogTitle, DialogContent, DialogActions, TextField, Button,
  FormControl, InputLabel, Select, MenuItem, Checkbox, FormControlLabel, Box, Typography,
} from '@mui/material';
import { LocalizationProvider, DatePicker, TimePicker } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { format } from 'date-fns';
import { Task } from '../types';
import { tasksAPI } from '../services/api';

interface TaskFormDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: () => void;
  task: Task | null;
}

const weekdays = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];

const TaskFormDialog: React.FC<TaskFormDialogProps> = ({ open, onClose, onSave, task }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium' as 'high' | 'medium' | 'low',
    due_date: new Date(),
    due_time: null as Date | null,
    is_repeating: false,
    repeat_type: 'none' as 'none' | 'daily' | 'weekly' | 'custom',
    repeat_weekdays: [] as string[],
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        description: task.description || '',
        priority: task.priority,
        due_date: new Date(task.due_date),
        due_time: task.due_time ? new Date(`2000-01-01T${task.due_time}`) : null,
        is_repeating: task.is_repeating,
        repeat_type: task.repeat_type,
        repeat_weekdays: task.repeat_weekdays ? task.repeat_weekdays.split(',') : [],
      });
    } else {
      // Reset form for new task
      setFormData({
        title: '', description: '', priority: 'medium', due_date: new Date(),
        due_time: null, is_repeating: false, repeat_type: 'none', repeat_weekdays: [],
      });
    }
  }, [task, open]);

  const handleSave = async () => {
    try {
      const taskData = {
        ...formData,
        due_date: format(formData.due_date, 'yyyy-MM-dd'),
        due_time: formData.due_time ? format(formData.due_time, 'HH:mm:ss') : undefined,
        repeat_weekdays: formData.repeat_weekdays.join(','),
      };

      if (task) {
        await tasksAPI.updateTask(task.id, taskData);
      } else {
        await tasksAPI.createTask(taskData);
      }
      onSave();
    } catch (error) {
      console.error('Error saving task:', error);
    }
  };

  const handleWeekdayChange = (day: string, checked: boolean) => {
    if (checked) {
      setFormData({ ...formData, repeat_weekdays: [...formData.repeat_weekdays, day] });
    } else {
      setFormData({ ...formData, repeat_weekdays: formData.repeat_weekdays.filter((d) => d !== day) });
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>{task ? 'Edit Task' : 'Create New Task'}</DialogTitle>
      <DialogContent>
        <TextField autoFocus margin="dense" label="Task Title" fullWidth variant="outlined" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} sx={{ mb: 2, mt: 1 }} />
        <TextField margin="dense" label="Description" fullWidth multiline rows={3} variant="outlined" value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} sx={{ mb: 2 }} />
        <FormControl fullWidth sx={{ mb: 2 }}>
          <InputLabel>Priority</InputLabel>
          <Select value={formData.priority} label="Priority" onChange={(e) => setFormData({ ...formData, priority: e.target.value as any })}>
            <MenuItem value="high">High</MenuItem>
            <MenuItem value="medium">Medium</MenuItem>
            <MenuItem value="low">Low</MenuItem>
          </Select>
        </FormControl>
        <DatePicker label="Due Date" value={formData.due_date} onChange={(newValue) => setFormData({ ...formData, due_date: newValue || new Date() })} sx={{ mb: 2, width: '100%' }} />
        <TimePicker label="Due Time (Optional)" value={formData.due_time} onChange={(newValue) => setFormData({ ...formData, due_time: newValue })} sx={{ mb: 2, width: '100%' }} />
        
        <FormControlLabel
          control={<Checkbox checked={formData.is_repeating} onChange={(e) => setFormData({ ...formData, is_repeating: e.target.checked })} />}
          label="Repeating Task"
        />
        
        {formData.is_repeating && (
          <>
            <FormControl fullWidth sx={{ mt: 2, mb: 2 }}>
              <InputLabel>Repeat Type</InputLabel>
              <Select value={formData.repeat_type} label="Repeat Type" onChange={(e) => setFormData({ ...formData, repeat_type: e.target.value as any })}>
                <MenuItem value="daily">Daily</MenuItem>
                <MenuItem value="weekly">Weekly</MenuItem>
                <MenuItem value="custom">Custom</MenuItem>
              </Select>
            </FormControl>

            {formData.repeat_type === 'weekly' && (
              <Box>
                <Typography variant="body2" gutterBottom>Select weekdays:</Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap' }}>
                  {weekdays.map((day) => (
                    <FormControlLabel
                      key={day}
                      control={
                        <Checkbox
                          checked={formData.repeat_weekdays.includes(day)}
                          onChange={(e) => handleWeekdayChange(day, e.target.checked)}
                        />
                      }
                      label={day.charAt(0).toUpperCase() + day.slice(1)}
                      sx={{ minWidth: '120px' }}
                    />
                  ))}
                </Box>
              </Box>
            )}
          </>
        )}
      </DialogContent>
      <DialogActions sx={{ p: '0 24px 16px' }}>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSave} variant="contained">
          {task ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskFormDialog;
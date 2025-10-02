import React from 'react';
import { Paper, Typography, Box, LinearProgress } from '@mui/material';
import { TaskStatistics } from '../types';

interface PriorityBreakdownProps {
  stats: TaskStatistics | null;
}

const PriorityBreakdown: React.FC<PriorityBreakdownProps> = ({ stats }) => {
  if (!stats) {
    return null;
  }

  const totalPriority = stats.high_priority + stats.medium_priority + stats.low_priority || 1;

  return (
    <Paper sx={{ p: 3, height: '100%' }}>
      <Typography variant="h6" gutterBottom fontWeight="bold">
        Priority Breakdown
      </Typography>
      <Box>
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="error">High</Typography>
            <Typography variant="body2">{stats.high_priority}</Typography>
          </Box>
          <LinearProgress variant="determinate" value={(stats.high_priority / totalPriority) * 100} color="error" />
        </Box>
        <Box sx={{ mb: 2 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="warning.main">Medium</Typography>
            <Typography variant="body2">{stats.medium_priority}</Typography>
          </Box>
          <LinearProgress variant="determinate" value={(stats.medium_priority / totalPriority) * 100} color="warning" />
        </Box>
        <Box>
          <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Typography variant="body2" color="success.main">Low</Typography>
            <Typography variant="body2">{stats.low_priority}</Typography>
          </Box>
          <LinearProgress variant="determinate" value={(stats.low_priority / totalPriority) * 100} color="success" />
        </Box>
      </Box>
    </Paper>
  );
};

export default PriorityBreakdown;
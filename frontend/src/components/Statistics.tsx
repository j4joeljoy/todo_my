import React from 'react';
import { Typography, Box, Card, CardContent, Avatar } from '@mui/material';
import { Assignment, CheckCircle, TrendingUp, CalendarToday } from '@mui/icons-material';
import { TaskStatistics } from '../types';

interface StatCardProps {
  icon: React.ReactElement;
  title: string;
  value: string | number;
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ icon, title, value, color }) => (
  <Card sx={{ display: 'flex', alignItems: 'center', p: 2 }}>
    <Avatar sx={{ bgcolor: color, width: 56, height: 56, mr: 2 }}>{icon}</Avatar>
    <Box>
      <Typography variant="h5" component="div" fontWeight="bold">
        {value}
      </Typography>
      <Typography color="text.secondary">{title}</Typography>
    </Box>
  </Card>
);

interface StatisticsProps {
  stats: TaskStatistics | null;
}

const Statistics: React.FC<StatisticsProps> = ({ stats }) => {
  if (!stats) {
    return null; // Or a loading skeleton
  }

  return (
    <Box
      sx={{
        display: 'grid',
        gap: 3,
        gridTemplateColumns: {
          xs: 'repeat(1, 1fr)',
          sm: 'repeat(2, 1fr)',
          md: 'repeat(4, 1fr)',
        },
        mb: 4,
      }}
    >
      <StatCard
        icon={<Assignment />}
        title="Total Tasks"
        value={stats.total_tasks}
        color="primary.light"
      />
      <StatCard
        icon={<CheckCircle />}
        title="Completed"
        value={stats.completed_tasks}
        color="success.light"
      />
      <StatCard
        icon={<TrendingUp />}
        title="Completion Rate"
        value={`${stats.completion_rate}%`}
        color="info.light"
      />
      <StatCard
        icon={<CalendarToday />}
        title="Today's Tasks"
        value={stats.today_tasks}
        color="warning.light"
      />
    </Box>
  );
};

export default Statistics;
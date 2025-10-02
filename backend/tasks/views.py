from rest_framework import generics, permissions, status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Q, Count
from datetime import datetime, timedelta
from .models import Task, Reminder, Activity
from .serializers import TaskSerializer, ReminderSerializer, ActivitySerializer

class TaskListCreateView(generics.ListCreateAPIView):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        queryset = Task.objects.filter(user=self.request.user)
        
        # Filter by completion status
        completed = self.request.query_params.get('completed')
        if completed is not None:
            queryset = queryset.filter(is_completed=completed.lower() == 'true')
        
        # Filter by priority
        priority = self.request.query_params.get('priority')
        if priority:
            queryset = queryset.filter(priority=priority)
        
        # Filter by date range
        start_date = self.request.query_params.get('start_date')
        end_date = self.request.query_params.get('end_date')
        if start_date:
            queryset = queryset.filter(due_date__gte=start_date)
        if end_date:
            queryset = queryset.filter(due_date__lte=end_date)
        
        return queryset.order_by('due_date', 'due_time')
    
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

class TaskDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = TaskSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Task.objects.filter(user=self.request.user)
    
    def perform_update(self, serializer):
        task = serializer.save()
        
        # Log completion activity
        if 'is_completed' in serializer.validated_data:
            if task.is_completed:
                Activity.objects.create(
                    user=task.user,
                    task=task,
                    action='completed',
                    description=f'Completed task: {task.title}'
                )
    
    def perform_destroy(self, instance):
        # Log deletion activity
        Activity.objects.create(
            user=instance.user,
            action='deleted',
            description=f'Deleted task: {instance.title}'
        )
        instance.delete()

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def calendar_tasks(request):
    year = request.query_params.get('year', datetime.now().year)
    month = request.query_params.get('month', datetime.now().month)
    
    tasks = Task.objects.filter(
        user=request.user,
        due_date__year=year,
        due_date__month=month
    ).order_by('due_date', 'due_time')
    
    serializer = TaskSerializer(tasks, many=True)
    return Response(serializer.data)

@api_view(['GET'])
@permission_classes([permissions.IsAuthenticated])
def task_statistics(request):
    user = request.user
    today = datetime.now().date()
    week_ago = today - timedelta(days=7)
    month_ago = today - timedelta(days=30)
    
    # Task counts
    total_tasks = Task.objects.filter(user=user).count()
    completed_tasks = Task.objects.filter(user=user, is_completed=True).count()
    pending_tasks = total_tasks - completed_tasks
    
    # Recent activity
    recent_completed = Task.objects.filter(
        user=user,
        is_completed=True,
        updated_at__gte=week_ago
    ).count()
    
    # Priority breakdown
    high_priority = Task.objects.filter(user=user, priority='high', is_completed=False).count()
    medium_priority = Task.objects.filter(user=user, priority='medium', is_completed=False).count()
    low_priority = Task.objects.filter(user=user, priority='low', is_completed=False).count()
    
    # Today's tasks
    today_tasks = Task.objects.filter(user=user, due_date=today).count()
    today_completed = Task.objects.filter(user=user, due_date=today, is_completed=True).count()
    
    return Response({
        'total_tasks': total_tasks,
        'completed_tasks': completed_tasks,
        'pending_tasks': pending_tasks,
        'completion_rate': round((completed_tasks / total_tasks * 100) if total_tasks > 0 else 0, 2),
        'recent_completed': recent_completed,
        'high_priority': high_priority,
        'medium_priority': medium_priority,
        'low_priority': low_priority,
        'today_tasks': today_tasks,
        'today_completed': today_completed,
        'today_pending': today_tasks - today_completed,
    })

class ReminderListCreateView(generics.ListCreateAPIView):
    serializer_class = ReminderSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        task_id = self.request.query_params.get('task_id')
        if task_id:
            return Reminder.objects.filter(task_id=task_id, task__user=self.request.user)
        return Reminder.objects.filter(task__user=self.request.user)

class ReminderDetailView(generics.RetrieveUpdateDestroyAPIView):
    serializer_class = ReminderSerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Reminder.objects.filter(task__user=self.request.user)

class ActivityListView(generics.ListAPIView):
    serializer_class = ActivitySerializer
    permission_classes = [permissions.IsAuthenticated]
    
    def get_queryset(self):
        return Activity.objects.filter(user=self.request.user)[:50]  # Last 50 activities
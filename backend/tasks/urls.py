from django.urls import path
from . import views

urlpatterns = [
    path('', views.TaskListCreateView.as_view(), name='task-list-create'),
    path('<int:pk>/', views.TaskDetailView.as_view(), name='task-detail'),
    path('calendar/', views.calendar_tasks, name='calendar-tasks'),
    path('statistics/', views.task_statistics, name='task-statistics'),
    path('reminders/', views.ReminderListCreateView.as_view(), name='reminder-list-create'),
    path('reminders/<int:pk>/', views.ReminderDetailView.as_view(), name='reminder-detail'),
    path('activities/', views.ActivityListView.as_view(), name='activity-list'),
]
from django.db import models
from django.contrib.auth import get_user_model

User = get_user_model()

class Task(models.Model):
    PRIORITY_CHOICES = [
        ('high', 'High'),
        ('medium', 'Medium'),
        ('low', 'Low'),
    ]
    
    REPEAT_CHOICES = [
        ('none', 'None'),
        ('daily', 'Daily'),
        ('weekly', 'Weekly'),
        ('custom', 'Custom'),
    ]
    
    WEEKDAY_CHOICES = [
        ('monday', 'Monday'),
        ('tuesday', 'Tuesday'),
        ('wednesday', 'Wednesday'),
        ('thursday', 'Thursday'),
        ('friday', 'Friday'),
        ('saturday', 'Saturday'),
        ('sunday', 'Sunday'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField(blank=True, null=True)
    priority = models.CharField(max_length=10, choices=PRIORITY_CHOICES, default='medium')
    due_date = models.DateField()
    due_time = models.TimeField(blank=True, null=True)
    is_completed = models.BooleanField(default=False)
    is_repeating = models.BooleanField(default=False)
    repeat_type = models.CharField(max_length=10, choices=REPEAT_CHOICES, default='none')
    repeat_weekdays = models.CharField(max_length=100, blank=True, null=True)  # Comma-separated weekdays
    custom_repeat_dates = models.DateField(blank=True, null=True)
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='tasks')
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return self.title

class Reminder(models.Model):
    TIME_CHOICES = [
        ('morning', 'Morning (8:00 AM)'),
        ('afternoon', 'Afternoon (2:00 PM)'),
        ('evening', 'Evening (6:00 PM)'),
        ('night', 'Night (9:00 PM)'),
        ('custom', 'Custom Time'),
    ]
    
    task = models.ForeignKey(Task, on_delete=models.CASCADE, related_name='reminders')
    reminder_time = models.TimeField()
    reminder_type = models.CharField(max_length=10, choices=TIME_CHOICES, default='custom')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"Reminder for {self.task.title} at {self.reminder_time}"

class Activity(models.Model):
    ACTION_CHOICES = [
        ('created', 'Created'),
        ('completed', 'Completed'),
        ('updated', 'Updated'),
        ('deleted', 'Deleted'),
    ]
    
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='activities')
    task = models.ForeignKey(Task, on_delete=models.CASCADE, related_name='activities', blank=True, null=True)
    action = models.CharField(max_length=10, choices=ACTION_CHOICES)
    description = models.CharField(max_length=200)
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['-created_at']
    
    def __str__(self):
        return f"{self.user.email} - {self.action}: {self.description}"
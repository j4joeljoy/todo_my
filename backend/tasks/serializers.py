from rest_framework import serializers
from .models import Task, Reminder, Activity

class TaskSerializer(serializers.ModelSerializer):
    class Meta:
        model = Task
        fields = '__all__'
        read_only_fields = ('created_at', 'updated_at')
    
    def update(self, instance, validated_data):
        old_title = instance.title
        task = super().update(instance, validated_data)
        
        # Log activity if title changed
        if 'title' in validated_data and old_title != task.title:
            Activity.objects.create(
                user=task.user,
                task=task,
                action='updated',
                description=f'Updated task: {old_title} -> {task.title}'
            )
        
        return task

class ReminderSerializer(serializers.ModelSerializer):
    class Meta:
        model = Reminder
        fields = '__all__'
        read_only_fields = ('created_at',)

class ActivitySerializer(serializers.ModelSerializer):
    task_title = serializers.CharField(source='task.title', read_only=True)
    
    class Meta:
        model = Activity
        fields = ('id', 'task', 'task_title', 'action', 'description', 'created_at')
        read_only_fields = ('user', 'created_at')
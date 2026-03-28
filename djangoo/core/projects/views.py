from rest_framework.permissions import IsAuthenticated
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from django.db.models import Count
from rest_framework import viewsets
from .models import Project
from tasks.models import Task
from .serializers import ProjectSerializer
from tasks.serializers import TaskSerializer
from accounts.decorators import role_required




class ProjectViewSet(viewsets.ModelViewSet):
    queryset = Project.objects.all()
    serializer_class = ProjectSerializer
    permission_classes = [IsAuthenticated]

    def get_queryset(self):
        user = self.request.user

        
        if not user.is_authenticated:
            return Project.objects.all()

        
        if user.role == "admin":
            return Project.objects.all()

        elif user.role == "manager":
            return Project.objects.filter(created_by=user)

        elif user.role == "intern":
            return Project.objects.filter(tasks__assigned_to=user).distinct()

        return Project.objects.none()

    @role_required(['admin', 'manager'])
    def create(self, request, *args, **kwargs):
        return super().create(request, *args, **kwargs)

    @role_required(['admin', 'manager'])
    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)

    @role_required(['admin', 'manager'])
    def destroy(self, request, *args, **kwargs):
        return super().destroy(request, *args, **kwargs)

    def perform_create(self, serializer):
        if self.request.user.is_authenticated:
            serializer.save(created_by=self.request.user)
        else:
            serializer.save()  


@api_view(["GET"])
@permission_classes([IsAuthenticated])
@role_required(['admin', 'manager', 'intern'])
def dashboard(request):
    try:
        user = request.user
        
        
        if user.role == "admin":
            total_projects = Project.objects.count()
        elif user.role == "manager":
            total_projects = Project.objects.filter(created_by=user).count()
        elif user.role == "intern":
            total_projects = Project.objects.filter(task__assigned_to=user).distinct().count()
        else:
            total_projects = 0
        
        
        if user.role == "admin":
            total_tasks = Task.objects.count()
            completed_tasks = Task.objects.filter(status="completed").count()
            pending_tasks = Task.objects.filter(status="pending").count()
        elif user.role == "manager":
            total_tasks = Task.objects.filter(project__created_by=user).count()
            completed_tasks = Task.objects.filter(project__created_by=user, status="completed").count()
            pending_tasks = Task.objects.filter(project__created_by=user, status="pending").count()
        elif user.role == "intern":
            total_tasks = Task.objects.filter(assigned_to=user).count()
            completed_tasks = Task.objects.filter(assigned_to=user, status="completed").count()
            pending_tasks = Task.objects.filter(assigned_to=user, status="pending").count()
        else:
            total_tasks = completed_tasks = pending_tasks = 0

        return Response({
            "total_projects": total_projects,
            "total_tasks": total_tasks,
            "completed_tasks": completed_tasks,
            "pending_tasks": pending_tasks,
        })
    except Exception as e:
        
        import logging
        logger = logging.getLogger(__name__)
        logger.error(f"Dashboard error for user {user.username}: {str(e)}")
        return Response({
            "error": "Dashboard data could not be retrieved",
            "total_projects": 0,
            "total_tasks": 0,
            "completed_tasks": 0,
            "pending_tasks": 0,
        }, status=500)

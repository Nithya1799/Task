from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from .models import Task
from .serializers import TaskSerializer
from accounts.decorators import role_required

class TaskViewSet(ModelViewSet):
    queryset = Task.objects.all()
    serializer_class = TaskSerializer
    permission_classes = [IsAuthenticated]

    @role_required(['admin', 'manager', 'intern'])
    def list(self, request, *args, **kwargs):
        return super().list(request, *args, **kwargs)

    @role_required(['admin', 'manager'])
    def create(self, request, *args, **kwargs):
        return super().create(request, *args, **kwargs)

    @role_required(['admin', 'manager'])
    def update(self, request, *args, **kwargs):
        return super().update(request, *args, **kwargs)

    @role_required(['admin', 'manager'])
    def destroy(self, request, *args, **kwargs):
        return super().destroy(request, *args, **kwargs)

from rest_framework.routers import DefaultRouter
from django.urls import path, include
from .views import ProjectViewSet, LoginAPIView, dashboard
from tasks.views import TaskViewSet   # ✅ correct import

router = DefaultRouter()
router.register(r'projects', ProjectViewSet, basename='project')
router.register(r'tasks', TaskViewSet, basename='task')

urlpatterns = [
    path('', include(router.urls)),

    # ✅ LOGIN API (IMPORTANT)
    path('login/', LoginAPIView.as_view(), name='login'),

    # ✅ DASHBOARD API
    path('dashboard/', dashboard, name='dashboard'),
]
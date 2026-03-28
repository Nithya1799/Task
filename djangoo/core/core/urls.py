from django.contrib import admin
from django.urls import path, include
from rest_framework.routers import DefaultRouter
from projects.views import ProjectViewSet, dashboard
from tasks.views import TaskViewSet
from chatbot.views import chatbot

router = DefaultRouter()
router.register(r'projects', ProjectViewSet)
router.register(r'tasks', TaskViewSet)

urlpatterns = [
    path('admin/', admin.site.urls),

    path('api/', include(router.urls)),

    path('api/chatbot/', chatbot),

    path('api/', include('accounts.urls')),

    # ✅ ADD DASHBOARD URL
    path('api/dashboard/', dashboard, name='dashboard'),
]

from django.urls import path
from .views import LoginView, test_auth

urlpatterns = [
    path('login/', LoginView.as_view()),
    path('test-auth/', test_auth, name='test_auth'),
]

from django.contrib.auth import authenticate
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework.authtoken.models import Token
from .serializers import UserSerializer

class LoginView(APIView):
    permission_classes = [AllowAny]
    
    def post(self, request):
        username = request.data.get("username")
        password = request.data.get("password")

        user = authenticate(username=username, password=password)

        if user:
            # Get or create token for the user
            token, created = Token.objects.get_or_create(user=user)
            serializer = UserSerializer(user)
            return Response({
                "message": "Login Success",
                "user": serializer.data,
                "token": token.key
            }, status=status.HTTP_200_OK)
        else:
            return Response({
                "error": "Invalid Credentials ❌"
            }, status=status.HTTP_401_UNAUTHORIZED)

@api_view(["GET"])
@permission_classes([IsAuthenticated])
def test_auth(request):
    """Test endpoint to check if user is authenticated"""
    return Response({
        "authenticated": True,
        "user": {
            "username": request.user.username,
            "role": request.user.role,
            "id": request.user.id
        }
    })
from rest_framework.decorators import api_view, permission_classes
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from accounts.decorators import role_required

def get_bot_response(message):
    if "leave" in message.lower():
        return "Leave policy: 12 days per year."
    elif "task" in message.lower():
        return "You can manage tasks in dashboard."
    return "I don't understand."

@api_view(['POST'])
@permission_classes([IsAuthenticated])
@role_required(['admin', 'manager', 'intern'])
def chatbot(request):
    msg = request.data.get('message')
    reply = get_bot_response(msg)
    return Response({"reply": reply})

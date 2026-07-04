from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from rest_framework_simplejwt.views import TokenObtainPairView
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer
from django.contrib.auth import get_user_model
from django.shortcuts import get_object_or_404

from .models import FarmerProfile
from .serializers import RegisterSerializer, UserSerializer, FarmerProfileSerializer

User = get_user_model()

# Custom Token Obtain Pair Serializer to include user data in response
class CustomTokenObtainPairSerializer(TokenObtainPairSerializer):
    def validate(self, attrs):
        data = super().validate(attrs)
        data['user'] = UserSerializer(self.user).data
        return data


class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer


class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = [permissions.AllowAny]
    serializer_class = RegisterSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = serializer.save()
        user_serializer = UserSerializer(user)
        return Response({
            "message": "User registered successfully",
            "user": user_serializer.data
        }, status=status.HTTP_201_CREATED)


class UserProfileView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def get(self, request):
        user = request.user
        serializer = UserSerializer(user)
        return Response(serializer.data, status=status.HTTP_200_OK)

    def put(self, request):
        user = request.user
        serializer = UserSerializer(user, data=request.data, partial=True)
        serializer.is_valid(raise_exception=True)
        serializer.save()

        # Handle updating FarmerProfile fields too if user is Farmer
        if user.role == 'Farmer':
            profile_data = request.data.get('farmer_profile', None)
            if profile_data:
                try:
                    profile = user.farmer_profile
                    profile_serializer = FarmerProfileSerializer(profile, data=profile_data, partial=True)
                    profile_serializer.is_valid(raise_exception=True)
                    profile_serializer.save()
                except Exception:
                    # In case the profile doesn't exist yet, we create it
                    FarmerProfile.objects.create(user=user, **profile_data)

        # Re-fetch user to reflect updated profile details
        user.refresh_from_db()
        return Response(UserSerializer(user).data, status=status.HTTP_200_OK)

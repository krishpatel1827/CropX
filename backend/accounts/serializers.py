from rest_framework import serializers
from django.contrib.auth import get_user_model
from .models import FarmerProfile

User = get_user_model()


class FarmerProfileSerializer(serializers.ModelSerializer):
    class Meta:
        model = FarmerProfile
        fields = [
            'id', 'state', 'district', 'village',
            'address', 'land_area', 'soil_type', 'preferred_language'
        ]
        read_only_fields = ['id']


class UserSerializer(serializers.ModelSerializer):
    # Use SerializerMethodField to safely handle missing farmer_profile (non-Farmers)
    farmer_profile = serializers.SerializerMethodField()

    class Meta:
        model = User
        fields = [
            'id', 'email', 'full_name', 'phone', 'role',
            'language', 'farmer_profile', 'created_at', 'updated_at'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']

    def get_farmer_profile(self, obj):
        # Only return profile for Farmers, return None for Buyer/Expert/Admin
        try:
            profile = obj.farmer_profile
            return FarmerProfileSerializer(profile).data
        except FarmerProfile.DoesNotExist:
            return None


class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True, required=True, style={'input_type': 'password'})

    # Optional farmer profile fields — only used when role == 'Farmer'
    state = serializers.CharField(required=False, allow_blank=True, default="")
    district = serializers.CharField(required=False, allow_blank=True, default="")
    village = serializers.CharField(required=False, allow_blank=True, default="")
    address = serializers.CharField(required=False, allow_blank=True, default="")
    land_area = serializers.DecimalField(required=False, max_digits=10, decimal_places=2, default=0.00)
    soil_type = serializers.CharField(required=False, allow_blank=True, default="")

    class Meta:
        model = User
        fields = [
            'id', 'email', 'full_name', 'phone', 'password', 'role', 'language',
            'state', 'district', 'village', 'address', 'land_area', 'soil_type'
        ]
        read_only_fields = ['id']

    def create(self, validated_data):
        password = validated_data.pop('password')

        # Extract profile fields before creating User
        role = validated_data.get('role', 'Farmer')
        profile_data = {
            'state': validated_data.pop('state', ''),
            'district': validated_data.pop('district', ''),
            'village': validated_data.pop('village', ''),
            'address': validated_data.pop('address', ''),
            'land_area': validated_data.pop('land_area', 0.00),
            'soil_type': validated_data.pop('soil_type', ''),
            'preferred_language': validated_data.get('language', 'English'),
        }

        user = User.objects.create_user(password=password, **validated_data)

        # Create FarmerProfile only for Farmers
        if role == 'Farmer':
            FarmerProfile.objects.create(user=user, **profile_data)

        return user

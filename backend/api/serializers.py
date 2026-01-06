from rest_framework import serializers
from .models import Course, Blog, Consultation, Newsletter

class CourseSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()

    class Meta:
        model = Course
        fields = ['id', 'title', 'description', 'image', 'image_url', 'duration', 'mode', 'price', 'created_at']

    def get_image_url(self, obj):
        if obj.image:
            return obj.image.url
        return None

class BlogSerializer(serializers.ModelSerializer):
    image_url = serializers.SerializerMethodField()
    pdf_url = serializers.SerializerMethodField()

    class Meta:
        model = Blog
        fields = ['id', 'title', 'summary', 'content', 'image', 'image_url', 'pdf_file', 'pdf_url', 'published_date']

    def get_image_url(self, obj):
        if obj.image:
            return obj.image.url
        return None

    def get_pdf_url(self, obj):
        if obj.pdf_file:
            return obj.pdf_file.url
        return None

class ConsultationSerializer(serializers.ModelSerializer):
    class Meta:
        model = Consultation
        fields = '__all__'

class NewsletterSerializer(serializers.ModelSerializer):
    class Meta:
        model = Newsletter
        fields = '__all__'

from rest_framework import viewsets, mixins, status
from rest_framework.permissions import AllowAny, IsAdminUser
from rest_framework.decorators import action
from rest_framework.response import Response
from .models import Course, Blog, Consultation, Newsletter, Enrollment
from .serializers import CourseSerializer, BlogSerializer, ConsultationSerializer, NewsletterSerializer
from .utils import send_consultation_email, send_enrollment_email

class CourseViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows courses to be viewed.
    Supports filtering by ?featured=true
    """
    queryset = Course.objects.all().order_by('-created_at') # Required for basename
    serializer_class = CourseSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        queryset = Course.objects.all().order_by('-created_at')
        queryset = Course.objects.all().order_by('-created_at')
        is_featured = self.request.query_params.get('featured')
        if is_featured == 'true':
            queryset = queryset.filter(is_featured=True)
        return queryset

    @action(detail=True, methods=['post'])
    def enroll(self, request, pk=None):
        """
        Custom endpoint to handle course enrollment application.
        POST /api/courses/{id}/enroll/
        Body: { "name": "John", "email": "john@example.com" }
        """
        course = self.get_object()
        user_name = request.data.get('name')
        user_email = request.data.get('email')
        
        if not user_name or not user_email:
            return Response({'error': 'Name and Email are required'}, status=status.HTTP_400_BAD_REQUEST)
        
        # Save Enrollment to Database
        if not Enrollment.objects.filter(course=course, user_email=user_email).exists():
            Enrollment.objects.create(
                course=course,
                user_name=user_name,
                user_email=user_email
            )
        
        # Send Email
        # We wrap this in try-except to not block if email fails
        try:
            send_enrollment_email(user_name, user_email, course)
        except Exception as e:
            print(f"Email Error: {e}")
        
        return Response({'status': 'enrollment_received', 'message': 'Application submitted successfully'}, status=status.HTTP_200_OK)

    @action(detail=False, methods=['get'])
    def my_courses(self, request):
        """
        Get courses for a specific user.
        GET /api/courses/my_courses/?email=john@example.com
        """
        email = request.query_params.get('email')
        if not email:
            return Response({'error': 'Email parameter required'}, status=status.HTTP_400_BAD_REQUEST)
            
        enrollments = Enrollment.objects.filter(user_email=email)
        courses = [enrollment.course for enrollment in enrollments]
        serializer = self.get_serializer(courses, many=True)
        return Response(serializer.data)


class BlogViewSet(viewsets.ReadOnlyModelViewSet):
    """
    API endpoint that allows blogs to be viewed.
    """
    queryset = Blog.objects.all().order_by('-published_date')
    serializer_class = BlogSerializer
    permission_classes = [AllowAny]

class ConsultationViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    """
    API endpoint that allows creating consultation requests.
    """
    queryset = Consultation.objects.all()
    serializer_class = ConsultationSerializer
    permission_classes = [AllowAny]

    def perform_create(self, serializer):
        consultation = serializer.save()
        # Trigger Email
        send_consultation_email(consultation)

class NewsletterViewSet(mixins.CreateModelMixin, viewsets.GenericViewSet):
    """
    API endpoint for newsletter subscriptions.
    """
    queryset = Newsletter.objects.all()
    serializer_class = NewsletterSerializer
    permission_classes = [AllowAny]

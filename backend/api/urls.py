from django.urls import path, include
from rest_framework.routers import DefaultRouter
from .views import CourseViewSet, BlogViewSet, ConsultationViewSet, NewsletterViewSet

router = DefaultRouter()
router.register(r'courses', CourseViewSet)
router.register(r'blogs', BlogViewSet)
router.register(r'consultations', ConsultationViewSet)
router.register(r'newsletter', NewsletterViewSet)

urlpatterns = [
    path('', include(router.urls)),
]

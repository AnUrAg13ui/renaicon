from django.contrib import admin
from django.urls import path, include
from django.views.generic import TemplateView
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/', include('api.urls')),
    path('', TemplateView.as_view(template_name='index.html'), name='home'),
    path('index.html', TemplateView.as_view(template_name='index.html'), name='index'),
    path('about.html', TemplateView.as_view(template_name='about.html'), name='about'),
    path('courses.html', TemplateView.as_view(template_name='courses.html'), name='courses'),
    path('blogs.html', TemplateView.as_view(template_name='blogs.html'), name='blogs'),
    path('login.html', TemplateView.as_view(template_name='login.html'), name='login'),
    path('register.html', TemplateView.as_view(template_name='register.html'), name='register'),
    path('my-courses.html', TemplateView.as_view(template_name='my-courses.html'), name='my-courses'),
] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

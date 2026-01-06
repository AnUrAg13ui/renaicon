from django.db import models
from django.contrib.auth.models import User

class Course(models.Model):
    MODE_CHOICES = [
        ('Online', 'Online'),
        ('Offline', 'Offline'),
        ('Hybrid', 'Online + Offline'),
    ]
    
    title = models.CharField(max_length=200)
    description = models.TextField()
    image = models.ImageField(upload_to='courses/', null=True, blank=True)
    duration = models.CharField(max_length=50, help_text="e.g. 6 Months")
    mode = models.CharField(max_length=20, choices=MODE_CHOICES)
    price = models.CharField(max_length=50, help_text="e.g. ₹25,000")
    created_at = models.DateTimeField(auto_now_add=True)
    is_featured = models.BooleanField(default=False, help_text="Check to display on Homepage")
    
    def __str__(self):
        return self.title

class Blog(models.Model):
    title = models.CharField(max_length=200)
    summary = models.TextField()
    content = models.TextField(blank=True) # Full content just in case
    image = models.ImageField(upload_to='blogs/', null=True, blank=True)
    pdf_file = models.FileField(upload_to='blogs/pdfs/', null=True, blank=True)
    author = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    published_date = models.DateField(auto_now_add=True)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.title

class Consultation(models.Model):
    full_name = models.CharField(max_length=100)
    email = models.EmailField()
    phone = models.CharField(max_length=20)
    qualification = models.CharField(max_length=50)
    created_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return f"{self.full_name} - {self.phone}"

class Newsletter(models.Model):
    email = models.EmailField(unique=True)
    subscribed_at = models.DateTimeField(auto_now_add=True)
    
    def __str__(self):
        return self.email

class Enrollment(models.Model):
    course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='enrollments')
    user_name = models.CharField(max_length=100)
    user_email = models.EmailField()
    enrolled_at = models.DateTimeField(auto_now_add=True)
    status = models.CharField(max_length=20, default='active') # active, completed
    
    def __str__(self):
        return f"{self.user_email} - {self.course.title}"

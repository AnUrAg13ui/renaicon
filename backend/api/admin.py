from django.contrib import admin
from django.contrib.auth.models import Group
from .models import Course, Blog, Consultation, Newsletter, Enrollment

# Customize Admin Site Header and Title
admin.site.site_header = "Renaicon Administration"
admin.site.site_title = "Renaicon Admin Portal"
admin.site.index_title = "Welcome to Renaicon Management Dashboard"

# Unregister Groups since we don't need them for now
admin.site.unregister(Group)

@admin.register(Course)
class CourseAdmin(admin.ModelAdmin):
    list_display = ('title', 'mode', 'duration', 'price', 'is_featured', 'created_at')
    list_filter = ('mode', 'created_at', 'is_featured')
    search_fields = ('title', 'description')
    readonly_fields = ('created_at',)
    fieldsets = (
        ('Course Details', {
            'fields': ('title', 'description', 'image')
        }),
        ('Specifications', {
            'fields': ('duration', 'mode', 'price')
        }),
        ('Metadata', {
            'fields': ('created_at',),
            'classes': ('collapse',)
        }),
    )

@admin.register(Blog)
class BlogAdmin(admin.ModelAdmin):
    list_display = ('title', 'author', 'published_date')
    list_filter = ('published_date', 'author')
    search_fields = ('title', 'summary', 'content')
    date_hierarchy = 'published_date'
    fieldsets = (
        ('Blog Content', {
            'fields': ('title', 'summary', 'content', 'author')
        }),
        ('Media & Attachments', {
            'fields': ('image', 'pdf_file')
        }),
    )

@admin.register(Consultation)
class ConsultationAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'phone', 'qualification', 'created_at')
    list_filter = ('qualification', 'created_at')
    search_fields = ('full_name', 'email', 'phone')
    readonly_fields = ('full_name', 'email', 'phone', 'qualification', 'created_at')
    
    def has_add_permission(self, request):
        return False  # Consultations come from the website, admin shouldn't add them manually

@admin.register(Newsletter)
class NewsletterAdmin(admin.ModelAdmin):
    list_display = ('email', 'subscribed_at')
    search_fields = ('email',)
    readonly_fields = ('subscribed_at',)

@admin.register(Enrollment)
class EnrollmentAdmin(admin.ModelAdmin):
    list_display = ('user_name', 'user_email', 'course', 'enrolled_at', 'status')
    list_filter = ('course', 'status', 'enrolled_at')
    search_fields = ('user_name', 'user_email')

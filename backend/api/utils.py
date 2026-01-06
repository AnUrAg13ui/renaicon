from django.core.mail import send_mail
from django.template.loader import render_to_string
from django.utils.html import strip_tags
from django.conf import settings
import threading

class EmailThread(threading.Thread):
    def __init__(self, subject, html_content, recipient_list):
        self.subject = subject
        self.recipient_list = recipient_list
        self.html_content = html_content
        self.text_content = strip_tags(html_content)
        self.sender = settings.EMAIL_HOST_USER
        threading.Thread.__init__(self)

    def run(self):
        try:
            send_mail(
                self.subject,
                self.text_content,
                self.sender,
                self.recipient_list,
                html_message=self.html_content,
                fail_silently=False,
            )
        except Exception as e:
            print(f"Failed to send email: {e}")

def send_consultation_email(consultation):
    """
    Sends a confirmation email to the user who booked a consultation.
    """
    subject = f"Renaicon: Consultation Request Received (#{consultation.id})"
    
    context = {
        'full_name': consultation.full_name,
        'qualification': consultation.qualification,
        'phone': consultation.phone,
        'id': consultation.id
    }
    
    html_content = render_to_string('emails/consultation_email.html', context)
    
    # Send to User
    EmailThread(subject, html_content, [consultation.email]).start()
    
    # Send Notification to Admin
    admin_subject = f"New Consultation: {consultation.full_name} ({consultation.qualification})"
    admin_html = f"""
    <h2>New Consultation Request</h2>
    <p><strong>Name:</strong> {consultation.full_name}</p>
    <p><strong>Email:</strong> {consultation.email}</p>
    <p><strong>Phone:</strong> {consultation.phone}</p>
    <p><strong>Qualification:</strong> {consultation.qualification}</p>
    """
    EmailThread(admin_subject, admin_html, [settings.EMAIL_HOST_USER]).start()

def send_enrollment_email(user_name, user_email, course):
    """
    Sends a confirmation email when a user applies for a course.
    """
    subject = f"Renaicon: Application Received for {course.title}"
    
    context = {
        'user_name': user_name,
        'course_title': course.title,
        'course_mode': course.mode,
        'course_duration': course.duration,
        'course_price': course.price
    }
    
    html_content = render_to_string('emails/enrollment_email.html', context)
    
    # Send to User
    EmailThread(subject, html_content, [user_email]).start()
    
    # Send Notification to Admin
    admin_subject = f"New Course Application: {course.title}"
    admin_html = f"""
    <h2>New Course Application</h2>
    <p><strong>Student:</strong> {user_name}</p>
    <p><strong>Email:</strong> {user_email}</p>
    <p><strong>Course:</strong> {course.title}</p>
    """
    EmailThread(admin_subject, admin_html, [settings.EMAIL_HOST_USER]).start()

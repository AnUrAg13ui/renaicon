# Renaicon Backend

Django-based backend API for the Renaicon law consulting website.

## 🛠️ Setup & Installation

### 1. Prerequisites
- Python 3.8+
- Pip

### 2. Install Dependencies
```bash
cd backend
pip install django djangorestframework django-cors-headers
```

### 3. Run Migrations
```bash
python manage.py migrate
```

### 4. Create Superuser (Admin)
```bash
python check_superuser.py
# Default credentials: admin / admin123
```

### 5. Run Server
```bash
python manage.py runserver
```

The API will be available at: `http://localhost:8000/api/`
The Admin panel will be available at: `http://localhost:8000/admin/`

## 🔌 API Endpoints

### Courses
- **GET /api/courses/** - List all courses
- **GET /api/courses/{id}/** - Get course details
- **POST /api/courses/** - Create course (Admin only)

### Blogs
- **GET /api/blogs/** - List all blogs
- **GET /api/blogs/{id}/** - Get blog details
- **POST /api/blogs/** - Create blog (Admin only)

### Consultation
- **POST /api/consultations/** - Submit consultation form

### Newsletter
- **POST /api/newsletter/** - Subscribe to newsletter

## 🔗 Integration with Frontend

The frontend (HTML/JS) connects to these APIs. Ensure CORS is enabled if running on different ports (already configured in settings.py).

To fetch courses in `script.js`:
```javascript
async function loadCourses() {
    try {
        const response = await fetch('http://localhost:8000/api/courses/');
        const courses = await response.json();
        // Render courses...
    } catch (error) {
        console.error('Error loading courses:', error);
    }
}
```

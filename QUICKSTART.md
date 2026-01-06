# 🚀 Quick Start Guide - Renaicon Website

This project consists of a **Frontend** (HTML/JS) and a **Backend** (Django). You need to run both for the website to work correctly.

## ✅ One-Click Start (Windows)

1.  Navigate to the `G:\Renaicon` folder.
2.  Double-click **`run.bat`**.
3.  Two command windows will open (one for backend, one for frontend). **Do not close them.**
4.  Your browser may open automatically, or visit: `http://localhost:8000`

---

## 🛠️ Manual Start (If you prefer terminal)

You need **two** terminal windows open.

### Terminal 1: Backend (API & Admin)
```bash
cd G:\Renaicon\backend
python manage.py runserver 8001
```
*The backend is now running at `http://localhost:8001`*

### Terminal 2: Frontend (Website)
```bash
cd G:\Renaicon
python -m http.server 8000
```
*The website is now running at `http://localhost:8000`*

---

## 👨‍💼 Admin Panel Access

To manage Courses, Blogs, and see Consultations:

1.  Go to: `http://localhost:8001/admin/`
2.  **Username**: `admin`
3.  **Password**: `admin123`

---

## 🧪 Testing Checklist

### 1. Backend Check
- [ ] Visit `http://localhost:8001/api/courses/` - Should see JSON data (or empty list `[]`)
- [ ] Visit `http://localhost:8001/admin/` - Should see login page

### 2. Frontend Check
- [ ] Visit `http://localhost:8000` - Homepage should load
- [ ] Section "Featured Courses" should show courses (or "No courses available" if completely empty)
- [ ] Try submitting "Book Free Consultation" - Should show success toast

---

## 🆘 Troubleshooting

### "API not available" / "Backend offline"
- Ensure the Backend terminal is running and shows "Starting development server at http://127.0.0.1:8001/"
- Ensure you are running backend on port **8001**.
- Check if you installed requirements: `pip install django djangorestframework django-cors-headers`

### Images broken?
- If you uploaded images in Admin, ensure they appear. If using local images, ensure `media` folder is accessible.

### "Consultation Failed"
- Check the backend terminal for error logs.

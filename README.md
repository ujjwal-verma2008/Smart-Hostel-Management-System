# 🏨 Hostel Management System

A web application built with Flask to manage hostel operations, with separate logins for **Admins, Wardens and Students**.

## ✨ Features

- Role-based login with hashed passwords
- Hostel, room and floor management
- Student and warden records with photo uploads
- Room allocation and availability tracking
- Room change and exchange requests with approval or rejection
- Complaint system with status tracking and remarks
- Notice board for announcements
- Password change option

## 🛠️ Tech Stack

- **Backend:** Python, Flask
- **Database:** SQLite with Flask-SQLAlchemy
- **Security:** Flask-Bcrypt, Flask-WTF (CSRF protection)
- **Frontend:** HTML (Jinja2 templates)

## 📁 Project Structure

```
├── app.py              # Routes and application logic
├── config.py           # App configuration
├── database.py         # SQLAlchemy instance
├── models.py           # Database models
├── requirements.txt    # Dependencies
├── templates/          # HTML templates
├── static/             # Static files and uploads
└── database/           # SQLite database (hostel.db)
```

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. Create a virtual environment

```bash
python -m venv venv

# Windows
venv\Scripts\activate

# macOS / Linux
source venv/bin/activate
```

### 3. Install dependencies

```bash
pip install -r requirements.txt
```

### 4. Create the database folder (if it does not exist)

```bash
mkdir database
```

### 5. Set a secret key

```bash
# Windows (PowerShell)
$env:SECRET_KEY="your-random-secret-key"

# macOS / Linux
export SECRET_KEY="your-random-secret-key"
```

### 6. Run the app

```bash
python app.py
```

Open http://127.0.0.1:5000 in your browser.

## 🔑 Login

| Role    | URL              |
|---------|------------------|
| Admin   | `/login`         |
| Warden  | `/warden_login`  |
| Student | `/student_login` |

A default admin is created for local testing:

- **Username:** `admin`
- **Password:** `admin123`

> ⚠️ Change this password immediately after your first login.

## 👤 Author

Ujjwal Verma
[LinkedIn](linkedin.com/in/ujjwal-verma-5a9b7635a) · [GitHub](https://github.com/ujjwal-verma2008)

from flask import Flask, render_template, request, redirect, session, flash
from config import Config
from database import db
from models import Admin, Warden, Student
from flask_bcrypt import Bcrypt

app = Flask(__name__)

# Flask-Bcrypt
bcrypt = Bcrypt(app)

# Configuration
app.config.from_object(Config)

# Database Initialize
db.init_app(app)


# ---------------- HOME PAGE ---------------- #

@app.route("/")
def home():
    return render_template("index.html")


# ---------------- LOGIN ---------------- #

@app.route("/login", methods=["GET", "POST"])
def login():

    if request.method == "POST":

        username = request.form["username"]
        password = request.form["password"]

        admin = Admin.query.filter_by(username=username).first()

        if admin:
            if bcrypt.check_password_hash(admin.password, password):
                session["admin_id"] = admin.id
                session["admin_username"] = admin.username
                
                return redirect("/admin")

        flash("Invalid Username or Password", "danger")
        return redirect("/login")

    return render_template("login.html")


# ---------------- ADMIN PAGE ---------------- #

@app.route("/admin")
def admin_dashboard():

    if "admin_id" not in session:
        return redirect("/login")

    return render_template(
        "admin.html",
        username=session["admin_username"]
    )

# ---------------- LOGOUT ---------------- #

@app.route("/logout")
def logout():

    session.clear()

    return redirect("/login")


# ---------------- BOYS PAGE ---------------- #

@app.route("/boys")
def boys_dashboard():
    return render_template("boys.html")


# ---------------- GIRLS PAGE ---------------- #

@app.route("/girls")
def girls_dashboard():
    return render_template("girls.html")


# ---------------- WARDEN PAGE ---------------- #

@app.route("/warden")
def warden_dashboard():
    return render_template("warden.html")



# ---------------- CREATE DATABASE ---------------- #

if __name__ == "__main__":

    with app.app_context():

        db.create_all()

        # Create Default Admin
        if not Admin.query.filter_by(username="admin").first():

            admin = Admin(
                username="admin",
                password=bcrypt.generate_password_hash("admin123").decode("utf-8")
            )

            db.session.add(admin)
            db.session.commit()

            print("✅ Default Admin Created")

    app.run(debug=True)
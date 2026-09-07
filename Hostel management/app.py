from flask import Flask, render_template, request, redirect, session, flash, url_for
import os
from flask import Flask
from werkzeug.utils import secure_filename
from config import Config
from database import db
from models import Admin, Student, Warden, Room, Notice, Complaint, Hostel
from flask_bcrypt import Bcrypt
from flask_wtf.csrf import CSRFProtect
from flask_wtf.csrf import generate_csrf
from flask import jsonify
from sqlalchemy import func
from models import RoomChangeRequest
from werkzeug.security import generate_password_hash, check_password_hash


app = Flask(__name__)

# Flask-Bcrypt
bcrypt = Bcrypt(app)

# Configuration
app.config.from_object(Config)

csrf = CSRFProtect(app)

@app.context_processor
def inject_csrf_token():
    return dict(csrf_token=generate_csrf)


# Database Initialize
db.init_app(app)

STUDENT_UPLOAD_FOLDER = os.path.join(
    app.root_path,
    "static",
    "uploads",
    "students"
)

WARDEN_UPLOAD_FOLDER = os.path.join(
    app.root_path,
    "static",
    "uploads",
    "wardens"
)

os.makedirs(WARDEN_UPLOAD_FOLDER, exist_ok=True)

app.config["WARDEN_UPLOAD_FOLDER"] = WARDEN_UPLOAD_FOLDER


# ---------------- HOME PAGE ---------------- #

@app.route("/")
def home():
    return render_template("home.html")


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

# ==========================================
# Admin Change Password
# ==========================================

@app.route("/admin_change_password")
def admin_change_password():

    # ----------------------------
    # Admin Login Check
    # ----------------------------

    if "admin_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("login")
        )

    admin = Admin.query.get_or_404(
        session["admin_id"]
    )

    return render_template(
        "admin_change_password.html",
        admin=admin
    )

# ==========================================
# Update Admin Password
# ==========================================

@app.route("/update_admin_password", methods=["POST"])
def update_admin_password():

    # ----------------------------
    # Admin Login Check
    # ----------------------------

    if "admin_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
           url_for("login")
        )

    # ----------------------------
    # Get Admin
    # ----------------------------

    admin = Admin.query.get_or_404(
        session["admin_id"]
    )

    # ----------------------------
    # Form Data
    # ----------------------------

    current_password = request.form[
        "current_password"
    ]

    new_password = request.form[
        "new_password"
    ].strip()

    confirm_password = request.form[
        "confirm_password"
    ].strip()

    # ----------------------------
    # Current Password Check
    # ----------------------------

    if not bcrypt.check_password_hash(
       admin.password,
       current_password
    ):

        flash(
            "Current password is incorrect.",
            "danger"
        )

        return redirect(
            url_for("admin_change_password")
        )

    # ----------------------------
    # New Password Match
    # ----------------------------

    if new_password != confirm_password:

        flash(
            "New password and confirm password do not match.",
            "danger"
        )

        return redirect(
            url_for("admin_change_password")
        )

    # ----------------------------
    # Same Password Check
    # ----------------------------

    if bcrypt.check_password_hash(
       admin.password,
       new_password
    ):

        flash(
            "New password cannot be the same as the current password.",
            "warning"
        )

        return redirect(
            url_for("admin_change_password")
        )

    # ----------------------------
    # Empty Password Check
    # ----------------------------

    if len(new_password) < 8:

        flash(
            "Password must be at least 8 characters long.",
            "warning"
        )

        return redirect(
            url_for("admin_change_password")
        )

    # ----------------------------
    # Update Password
    # ----------------------------

    try:

        admin.password = bcrypt.generate_password_hash(
            new_password
        ).decode("utf-8")

        db.session.commit()

        session.clear()

        flash(
            "Password updated successfully. Please login again.",
            "success"
        )

        return redirect(
            url_for("login")
        )

    except Exception as e:

        db.session.rollback()

        flash(
            "Something went wrong while updating the password.",
            "danger"
        )

        return redirect(
            url_for("admin_change_password")
        )


# ---------------- LOGOUT ---------------- #

@app.route("/logout")
def logout():

    session.clear()

    return redirect("/login")

# ---------------- STUDENT LOGIN ---------------- #

@app.route("/student_login", methods=["GET", "POST"])
def student_login():

    if request.method == "POST":

        student_id = request.form["student_id"]
        password = request.form["password"]

        student = Student.query.filter_by(
            student_id=student_id
        ).first()

        if student and bcrypt.check_password_hash(
            student.password,
            password
        ):

            session["student_id"] = student.id
            session["student_name"] = student.name

            return redirect("/student_dashboard")

        flash(
            "Invalid Student ID or Password",
            "danger"
        )

        return redirect("/student_login")

    return render_template("student_login.html")

# ---------------- STUDENT DASHBOARD ---------------- #

@app.route("/student_dashboard")
def student_dashboard():

    if "student_id" not in session:
        return redirect("/student_login")

    student = Student.query.get_or_404(session["student_id"])

    notices = Notice.query.order_by(
        Notice.created_at.desc()
    ).limit(5).all()

    return render_template(
        "student_dashboard.html",
        student=student,
        room=student.room,
        notices=notices
    )

@app.route("/student_logout")
def student_logout():

    session.pop("student_id", None)

    return redirect("/student_login")

@app.route("/change_password", methods=["GET", "POST"])
def change_password():

    if "student_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("student_login")
        )

    student = Student.query.get_or_404(session["student_id"])

    if request.method == "POST":

        current_password = request.form["current_password"]
        new_password = request.form["new_password"]
        confirm_password = request.form["confirm_password"]

        # Verify current password
        if not bcrypt.check_password_hash(
            student.password,
            current_password
        ):

            flash(
                "Current password is incorrect!",
                "danger"
            )

            return redirect(
                url_for("change_password")
            )

        # Check new password match
        if new_password != confirm_password:

            flash(
                "New password and Confirm password do not match!",
                "danger"
            )

            return redirect(
                url_for("change_password")
            )

        # Prevent same password
        if bcrypt.check_password_hash(
            student.password,
            new_password
        ):

            flash(
                "New password cannot be the same as your current password!",
                "warning"
            )

            return redirect("/change_password")
        
        if len(new_password) < 8:

            flash(
                "Password must be at least 8 characters long.",
                "warning"
            )

            return redirect(
                url_for("change_password")
            )

        # Hash new password
        try:

            student.password = bcrypt.generate_password_hash(
                new_password
            ).decode("utf-8")

            db.session.commit()

        except Exception:

            db.session.rollback()

            flash(
                "Something went wrong while updating the password.",
                "danger"
            )

            return redirect(
                url_for("change_password")
            )

        session.clear()

        flash(
            "Password changed successfully. Please login again.",
            "success"
        )

        return redirect(
            url_for("student_login")
        )

    return render_template("change_password.html")


# ---------------- BOYS PAGE ---------------- #

@app.route("/boys")
def boys_dashboard():
    return render_template("boys.html")


# ---------------- GIRLS PAGE ---------------- #

@app.route("/girls")
def girls_dashboard():
    return render_template("girls.html")

@app.route("/add_notice", methods=["GET", "POST"])
def add_notice():

    if "admin_id" not in session:
        return redirect("/login")

    if request.method == "POST":

        title = request.form["title"]
        description = request.form["description"]

        notice = Notice(
            title=title,
            description=description
        )

        db.session.add(notice)
        db.session.commit()

        flash("Notice Added Successfully!", "success")

        return redirect("/view_notice")

    return render_template("add_notice.html")

@app.route("/view_notice")
def view_notice():

    if "admin_id" not in session:
        return redirect("/login")

    notices = Notice.query.order_by(
        Notice.created_at.desc()
    ).all()

    return render_template(
        "view_notice.html",
        notices=notices
    )

@app.route("/delete_notice/<int:id>")
def delete_notice(id):

    if "admin_id" not in session:
        return redirect("/login")

    notice = Notice.query.get_or_404(id)

    db.session.delete(notice)
    db.session.commit()

    flash("Notice Deleted Successfully!", "success")

    return redirect("/view_notice")

@app.route("/edit_notice/<int:id>", methods=["GET", "POST"])
def edit_notice(id):

    if "admin_id" not in session:
        return redirect("/login")

    notice = Notice.query.get_or_404(id)

    if request.method == "POST":

        notice.title = request.form["title"]
        notice.description = request.form["description"]

        db.session.commit()

        flash("Notice Updated Successfully!", "success")

        return redirect("/view_notice")

    return render_template(
        "edit_notice.html",
        notice=notice
    )
# ---------------- WARDEN PAGE ---------------- #

@app.route("/warden_login", methods=["GET", "POST"])
def warden_login():

    if request.method == "POST":

        username = request.form.get("username")
        password = request.form.get("password")

        warden = Warden.query.filter_by(
            username=username
        ).first()

        if warden and check_password_hash(
            warden.password,
            password
        ):

            session["warden_id"] = warden.id
            session["warden_name"] = warden.name
            session["hostel_name"] = warden.hostel_name
            session["hostel_type"] = warden.hostel_type

           

            flash(
                "Login Successful!",
                "success"
            )

            return redirect(url_for("warden_dashboard"))

        flash(
            "Invalid Username or Password.",
            "danger"
        )

    return render_template("warden_login.html")

@app.route("/warden_dashboard")
def warden_dashboard():

    # -------------------------------
    # Check Login
    # -------------------------------

    if "warden_id" not in session:

        flash("Please login first.", "warning")

        return redirect("/warden_login")

    hostel_name = session.get("hostel_name")
    hostel_type = session.get("hostel_type")

    # -------------------------------
    # Dashboard Counts
    # -------------------------------

    total_students = Student.query.filter_by(
        hostel_name=hostel_name
    ).count()

    total_rooms = Room.query.filter_by(
        hostel_name=hostel_name
    ).count()

    available_rooms = Room.query.filter_by(
        hostel_name=hostel_name,
        status="Available"
    ).count()

    occupied_rooms = Room.query.filter_by(
        hostel_name=hostel_name,
        status="Occupied"
    ).count()

    # -------------------------------
    # Temporary (Room Change Module)
    # -------------------------------

    # -------------------------------
    # Pending Room Change Requests
    # -------------------------------

    pending_requests = RoomChangeRequest.query.filter_by(
        current_hostel=hostel_name,
        status="Pending"
    ).count()

    pending_students = RoomChangeRequest.query.filter_by(
        current_hostel=hostel_name,
        status="Pending"
    ).order_by(
        RoomChangeRequest.created_at.desc()
    ).limit(5).all()



    # -------------------------------
    # Latest Notices
    # -------------------------------

    notices = Notice.query.order_by(
        Notice.created_at.desc()
    ).limit(5).all()

    # -------------------------------
    # Dashboard
    # -------------------------------

    return render_template(

        "warden_dashboard.html",

        total_students=total_students,

        total_rooms=total_rooms,

        available_rooms=available_rooms,

        occupied_rooms=occupied_rooms,

        pending_requests=pending_requests,

        pending_students=pending_students,

        notices=notices

    )

"""@app.route("/test_hostels")
def test_hostels():

    hostels = Hostel.query.all()

    for hostel in hostels:
        print(
            hostel.hostel_name,
            hostel.hostel_type,
            hostel.status
        )

    return "Done"""

@app.route("/warden_change_password", methods=["GET", "POST"])
def warden_change_password():

    if "warden_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("warden_login")
        )

    warden = Warden.query.get_or_404(
        session["warden_id"]
    )

    if request.method == "POST":

        old_password = request.form["old_password"]

        new_password = request.form["new_password"]

        confirm_password = request.form["confirm_password"]

        # Same Password Check

        if check_password_hash(
            warden.password,
            new_password
        ):

            flash(
                "New password cannot be the same as the old password.",
                "warning"
            )

            return redirect(
                url_for("warden_change_password")
            )

        # Old Password Check

        if not check_password_hash(
            warden.password,
            old_password
        ):

            flash(
                "Old Password is incorrect.",
                "danger"
            )

            return redirect(
                url_for("warden_change_password")
            )
        
        if len(new_password) < 8:

            flash(
                "Password must be at least 8 characters long.",
                "warning"
            )

            return redirect(
                url_for("warden_change_password")
            )

        # New Password Match

        if new_password != confirm_password:

            flash(
                "New Password and Confirm Password do not match.",
                "danger"
            )

            return redirect(
                url_for("warden_change_password")
            )

        try:

            warden.password = generate_password_hash(
                new_password
            )

            db.session.commit()

        except Exception:

            db.session.rollback()

            flash(
                "Something went wrong while updating the password.",
                "danger"
            )

            return redirect(
                url_for("warden_change_password")
            )

        session.clear()

        flash(
            "Password changed successfully. Please login again.",
            "success"
        )

        return redirect(
            url_for("warden_login")
        )

    return render_template(
        "warden_change_password.html"
    )



@app.route("/view_warden")
def view_warden():

    # Admin Login Check
    if "admin_id" not in session:
        flash("Please login first.", "warning")
        return redirect(url_for("login"))

    wardens = Warden.query.order_by(Warden.id.desc()).all()

    return render_template(
        "view_warden.html",
        wardens=wardens
    )

@app.route("/edit_warden/<int:id>", methods=["GET", "POST"])
def edit_warden(id):

    # Admin Login Check
    if "admin_id" not in session:
        flash("Please login first.", "warning")
        return redirect(url_for("login"))

    # Find Warden
    warden = Warden.query.get_or_404(id)

    if request.method == "POST":

        name = request.form["name"].strip()
        username = request.form["username"].strip()
        email = request.form["email"].strip()
        mobile = request.form["mobile"].strip()
        hostel_type = request.form["hostel_type"]
        hostel_name = request.form["hostel_name"]

        # ----------------------------
        # Duplicate Username Check
        # ----------------------------

        username_exist = Warden.query.filter(
            Warden.username == username,
            Warden.id != id
        ).first()

        if username_exist:
            flash("Username already exists.", "danger")
            return redirect(url_for("edit_warden", id=id))

        # ----------------------------
        # Duplicate Email Check
        # ----------------------------

        email_exist = Warden.query.filter(
            Warden.email == email,
            Warden.id != id
        ).first()

        if email_exist:
            flash("Email already exists.", "danger")
            return redirect(url_for("edit_warden", id=id))

        # ----------------------------
        # Update Details
        # ----------------------------

        warden.name = name
        warden.username = username
        warden.email = email
        warden.mobile = mobile
        warden.hostel_type = hostel_type
        warden.hostel_name = hostel_name

        db.session.commit()

        flash("Warden updated successfully!", "success")

        return redirect(url_for("view_warden"))

    return render_template(
        "edit_warden.html",
        warden=warden
    )

@app.route("/delete_warden/<int:id>")
def delete_warden(id):

    # ----------------------------
    # Admin Login Check
    # ----------------------------

    if "admin_id" not in session:

        flash("Please login first.", "warning")

        return redirect(url_for("login"))

    # ----------------------------
    # Find Warden
    # ----------------------------

    warden = Warden.query.get_or_404(id)

    # ----------------------------
    # Delete Warden
    # ----------------------------

    db.session.delete(warden)

    db.session.commit()

    flash(
        "Warden deleted successfully!",
        "success"
    )

    return redirect(url_for("view_warden"))

@app.route("/warden_logout")
def warden_logout():

    session.pop("warden_id", None)
    session.pop("warden_name", None)
    session.pop("hostel_name", None)
    session.pop("hostel_type", None)
    

    flash(
        "Logged out successfully.",
        "success"
    )

    return redirect(
        url_for("warden_login")
    )

@app.route("/view_complaints")
def view_complaints():

    # ----------------------------
    # Warden Login Check
    # ----------------------------

    if "warden_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("warden_login")
        )

    # ----------------------------
    # Get Warden
    # ----------------------------

    warden = Warden.query.get_or_404(
        session["warden_id"]
    )

    # ----------------------------
    # Get Complaints
    # ----------------------------

    complaints = (
        Complaint.query
        .join(Student)
        .filter(
            Student.hostel_name == warden.hostel_name,
            Complaint.assigned_to == "Warden",
            Complaint.complaint_against == "Hostel Facility"
        )
        .order_by(
            Complaint.created_at.desc()
        )
        .all()
    )

    # ----------------------------
    # Load Page
    # ----------------------------

    return render_template(

        "view_complaints.html",

        warden=warden,

        complaints=complaints

    )

@app.route("/view_complaint/<int:id>")
def view_complaint(id):

    # ----------------------------
    # Warden Login Check
    # ----------------------------

    if "warden_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("warden_login")
        )

    # ----------------------------
    # Get Warden
    # ----------------------------

    warden = Warden.query.get_or_404(
        session["warden_id"]
    )

    # ----------------------------
    # Get Complaint
    # ----------------------------

    complaint = Complaint.query.get_or_404(id)

    # ----------------------------
    # Security Check
    # ----------------------------

    if (

        complaint.assigned_to != "Warden"

        or

        complaint.student.hostel_name != warden.hostel_name

    ):

        flash(

            "You are not authorized to view this complaint.",

            "danger"

        )

        return redirect(
            url_for("view_complaints")
        )

    # ----------------------------
    # Load Page
    # ----------------------------

    return render_template(

        "complaint_details.html",

        warden=warden,

        complaint=complaint

    )

@app.route("/update_complaint_status/<int:id>",methods=["POST"])
def update_complaint_status(id):

    # ----------------------------
    # Warden Login Check
    # ----------------------------

    if "warden_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("warden_login")
        )

    # ----------------------------
    # Get Warden
    # ----------------------------

    warden = Warden.query.get_or_404(
        session["warden_id"]
    )

    # ----------------------------
    # Get Complaint
    # ----------------------------

    complaint = Complaint.query.get_or_404(id)

    # ------------------------------------
    # Lock Completed Complaint
    # ------------------------------------

    if complaint.status in ["Resolved", "Closed"]:

        flash(
            "This complaint has already been completed and cannot be updated.",
            "warning"
        )

        return redirect(
            url_for(
                "view_complaint",
                id=complaint.id
            )
        )

    # ----------------------------
    # Security Check
    # ----------------------------

    if (

        complaint.assigned_to != "Warden"

        or

        complaint.student.hostel_name != warden.hostel_name

    ):

        flash(
            "Unauthorized access.",
            "danger"
        )

        return redirect(
            url_for("view_complaints")
        )

    # ----------------------------
    # Update Complaint
    # ----------------------------

    complaint.status = request.form["status"]

    complaint.warden_remark = request.form[
        "warden_remark"
    ]

    db.session.commit()

    flash(

        "Complaint updated successfully.",

        "success"

    )

    return redirect(
        url_for(
            "view_complaint",
            id=complaint.id
        )
    )

# ==========================================
# Warden - View Students
# ==========================================

@app.route("/warden_students")
def warden_students():

    # -------------------------------
    # Check Login
    # -------------------------------

    if "warden_id" not in session:

        flash("Please login first.", "warning")
        return redirect(url_for("warden_login"))

    # -------------------------------
    # Warden Hostel
    # -------------------------------

    hostel_name = session.get("hostel_name")

    # -------------------------------
    # Students of Same Hostel
    # -------------------------------

    students = Student.query.filter_by(
        hostel_name=hostel_name
    ).order_by(
        Student.name
    ).all()

    # -------------------------------
    # Page
    # -------------------------------

    return render_template(

        "warden_students.html",

        students=students,

        hostel_name=hostel_name

    )

@app.route("/warden_rooms")
def warden_rooms():

    if "warden_id" not in session:
        flash("Please login first.", "warning")
        return redirect("/warden_login")

    hostel_name = session.get("hostel_name")

    rooms = Room.query.filter_by(
        hostel_name=hostel_name
    ).order_by(Room.room_no.asc()).all()

    for room in rooms:

        room.current_occupied = len(room.students)

        room.current_available = room.capacity - room.current_occupied

        if room.current_available <= 0:
            room.current_status = "Full"
        else:
            room.current_status = "Available"

    return render_template(
        "warden_rooms.html",
        rooms=rooms,
        hostel_name=hostel_name
    )


@app.route("/add_student", methods=["GET", "POST"])
def add_student():

    if "admin_id" not in session:
        return redirect("/login")

    if request.method == "POST":

        username = request.form["username"]
        name = request.form["fullname"]
        student_id = request.form["student_id"]
        email = request.form["email"]
        mobile = request.form["mobile"]

        gender = request.form["gender"]

        course = request.form["course"]
        branch = request.form["branch"]
        year = request.form["year"]



        parent_name = request.form["parent_name"]
        parent_mobile = request.form["parent_mobile"]

        address = request.form["address"]

        password = request.form["password"]

        # Duplicate Username

        if Student.query.filter_by(username=username).first():

            flash("Username already exists.", "danger")

            return redirect(url_for("add_student"))

        # Duplicate Student ID

        if Student.query.filter_by(student_id=student_id).first():

            flash("Student ID already exists.", "danger")

            return redirect(url_for("add_student"))

        # Duplicate Email

        if Student.query.filter_by(email=email).first():

            flash("Email already exists.", "danger")

            return redirect(url_for("add_student"))

        # Password Hash

        hashed_password = bcrypt.generate_password_hash(password).decode("utf-8")

        # Photo Upload

        filename = ""

        photo = request.files.get("photo")

        if photo and photo.filename != "":

            filename = secure_filename(photo.filename)

            photo.save(
                os.path.join(
                    STUDENT_UPLOAD_FOLDER,
                    filename
                )
            )

        student = Student(

            username=username,
            name=name,
            student_id=student_id,
            email=email,
            mobile=mobile,

            gender=gender,

            course=course,
            branch=branch,
            year=year,



            parent_name=parent_name,
            parent_mobile=parent_mobile,

            address=address,

            password=hashed_password,

            photo=filename

        )

        db.session.add(student)

        db.session.commit()

        flash("Student Added Successfully!", "success")

        return redirect(url_for("add_student"))

    return render_template("add_student.html")

@app.route("/room_change_request", methods=["GET", "POST"])
def room_change_request():

    # ----------------------------
    # Student Login Check
    # ----------------------------

    if "student_id" not in session:

        flash("Please login first.", "warning")

        return redirect(url_for("student_login"))

    # ----------------------------
    # Get Student
    # ----------------------------

    student = Student.query.get_or_404(
        session["student_id"]
    )

    if request.method == "POST":

        requested_hostel = request.form["requested_hostel"]
        requested_room = request.form["requested_room"]
        reason = request.form["reason"]

        # ----------------------------
        # Check Existing Pending Request
        # ----------------------------

        existing_request = RoomChangeRequest.query.filter_by(
            student_id=student.id,
            status="Pending"
        ).first()

        if existing_request:

            flash(
                "You already have a pending room change request.",
                "warning"
            )

            return redirect(
                url_for("room_change_request")
            )

        # ----------------------------
        # Save Request
        # ----------------------------

       

        requested_room_data = Room.query.filter_by(
            hostel_name=requested_hostel,
            room_no=requested_room
        ).first()

        new_request = RoomChangeRequest(

        student_id=student.id,

        current_hostel=student.hostel_name,

        current_room=student.room_no,

        current_room_id=student.room_id,

        requested_hostel=requested_hostel,

        exchange_student_id=request.form.get("exchange_student_id"),
        
        exchange_student_name=request.form.get("exchange_student_name"),

        requested_room=requested_room,

        request_type=request.form["request_type"],

        requested_room_id=(
            requested_room_data.id
            if requested_room_data
            else None
        ),

        reason=reason

    )

        db.session.add(new_request)

        db.session.commit()

        flash(
            "Room change request submitted successfully.",
            "success"
        )

        return redirect(
            url_for("student_dashboard")
        )

    # ----------------------------
    # Load Only Same Hostel Type
    # ----------------------------

    hostels = Hostel.query.filter_by(
        hostel_type=student.hostel_type,
        status="Active"
    ).order_by(
        Hostel.hostel_name.asc()
    ).all()

    return render_template(

        "room_change_request.html",

        student=student,

        hostels=hostels

    )

@app.route("/room_request_details/<int:id>")
def room_request_details(id):

    if "warden_id" not in session:
        return redirect(url_for("warden_login"))

    request_data = RoomChangeRequest.query.get_or_404(id)

    return render_template(
        "room_request_details.html",
        request=request_data
    )



@app.route("/view_students")
def view_students():

    if "admin_id" not in session:
        return redirect("/login")

    # ==========================
    # All Students
    # ==========================
    students = Student.query.order_by(
        Student.created_at.desc()
    ).all()

    # ==========================
    # Dashboard Counts
    # ==========================
    total_students = Student.query.count()

    available_rooms = Room.query.filter(
        Room.available > 0
    ).count()

    boys_students = Student.query.filter(
        func.lower(Student.hostel_type).contains("boy")
    ).count()

    girls_students = Student.query.filter(
        func.lower(Student.hostel_type).contains("girl")
    ).count()

    # Optional (Future Use)
    coed_students = Student.query.filter(
        func.lower(Student.hostel_type).contains("co")
    ).count()

    return render_template(
        "view_students.html",

        students=students,

        total_students=total_students,

        available_rooms=available_rooms,

        boys_students=boys_students,

        girls_students=girls_students,

        coed_students=coed_students
    )

@app.route("/delete_student/<int:id>")
def delete_student(id):

    if "admin_id" not in session:
        return redirect("/login")

    student = Student.query.get_or_404(id)

    # Delete photo from uploads folder
    if student.photo:

        photo_path = os.path.join(
            STUDENT_UPLOAD_FOLDER,
            student.photo
        )

        if os.path.exists(photo_path):
            os.remove(photo_path)

    # Delete student from database
    db.session.delete(student)
    db.session.commit()

    flash("Student deleted successfully!", "success")

    return redirect("/view_students")

@app.route("/student_details/<int:id>")
def student_details(id):

    # ----------------------------
    # Warden Login Check
    # ----------------------------

    if "warden_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("warden_login")
        )

    # ----------------------------
    # Get Student
    # ----------------------------

    student = Student.query.get_or_404(id)

    # ----------------------------
    # Security
    # Warden can only view students
    # of his own hostel
    # ----------------------------

    if student.hostel_name != session.get("hostel_name"):

        flash(
            "Access Denied.",
            "danger"
        )

        return redirect(
            url_for("warden_students")
        )

    # ----------------------------
    # Open Details Page
    # ----------------------------

    return render_template(

        "student_details.html",

        student=student

    )

@app.route("/edit_student/<int:id>", methods=["GET", "POST"])
def edit_student(id):

    if "admin_id" not in session:
        return redirect("/login")

    student = Student.query.get_or_404(id)

    if request.method == "POST":

        student.username = request.form["username"]
        student.name = request.form["name"]
        student.student_id = request.form["student_id"]
        student.email = request.form["email"]
        student.mobile = request.form["mobile"]
        student.course = request.form["course"]
        student.branch = request.form["branch"]
        student.year = request.form["year"]
        student.gender = request.form["gender"]
        student.hostel_type = request.form["hostel_type"]
        student.hostel_name = request.form["hostel_name"]
        student.room_no = request.form["room_no"]
        student.parent_name = request.form["parent_name"]
        student.parent_mobile = request.form["parent_mobile"]
        student.address = request.form["address"]

        # Password update (optional)
        password = request.form.get("password")

        if password:
            student.password = bcrypt.generate_password_hash(
                password
            ).decode("utf-8")

        # Photo update
        photo = request.files.get("photo")

        if photo and photo.filename != "":

            # Delete old photo
            if student.photo:

                old_photo = os.path.join(
                    STUDENT_UPLOAD_FOLDER,
                    student.photo
                )

                if os.path.exists(old_photo):
                    os.remove(old_photo)

            filename = secure_filename(photo.filename)

            photo.save(
                os.path.join(
                    STUDENT_UPLOAD_FOLDER,
                    filename
                )
            )

            student.photo = filename

        db.session.commit()

        flash(
            "Student updated successfully!",
            "success"
        )

        return redirect("/view_students")

    return render_template(
        "edit_student.html",
        student=student
    )

@app.route("/view_rooms")
def view_rooms():

    # ----------------------------
    # Admin Login Check
    # ----------------------------
    if "admin_id" not in session:
        return redirect("/login")

    # ----------------------------
    # Hostel Filter
    # ----------------------------
    selected_hostel = request.args.get("hostel")

    if selected_hostel:
        rooms = Room.query.filter_by(
            hostel_name=selected_hostel
        ).all()
    else:
        rooms = Room.query.all()

    # ----------------------------
    # Hostel Statistics
    # ----------------------------
    hostel_names = db.session.query(
        Room.hostel_name
    ).distinct().all()

    hostel_stats = []

    for hostel in hostel_names:

        hostel_name = hostel[0]

        hostel_rooms = Room.query.filter_by(
            hostel_name=hostel_name
        ).all()

        total = len(hostel_rooms)

        available = len([
            room for room in hostel_rooms
            if room.status == "Available"
        ])

        full = len([
            room for room in hostel_rooms
            if room.status == "Full"
        ])

        maintenance = len([
            room for room in hostel_rooms
            if room.status == "Maintenance"
        ])

        occupied = len([
            room for room in hostel_rooms
            if room.occupied > 0
        ])

        percent = 0

        if total > 0:

            percent = int(
                (occupied / total) * 100
            )

        hostel_stats.append({

            "name": hostel_name,

            "total": total,

            "available": available,

            "full": full,

            "maintenance": maintenance,

            "percent": percent

        })

    # ----------------------------
    # Overall Statistics
    # ----------------------------
    total_rooms = len(rooms)

    available_count = len([
        room for room in rooms
        if room.status == "Available"
    ])

    full_count = len([
        room for room in rooms
        if room.status == "Full"
    ])

    maintenance_count = len([
        room for room in rooms
        if room.status == "Maintenance"
    ])

    occupied_count = len([
        room for room in rooms
        if room.occupied > 0
    ])

    # ----------------------------
    # Render Page
    # ----------------------------
    return render_template(

        "view_rooms.html",

        rooms=rooms,

        hostel_stats=hostel_stats,

        selected_hostel=selected_hostel,

        total_rooms=total_rooms,

        available_count=available_count,

        full_count=full_count,

        maintenance_count=maintenance_count,

        occupied_count=occupied_count

    )

@app.route("/delete_room/<int:id>")
def delete_room(id):

    if "admin_id" not in session:
        return redirect("/login")

    room = Room.query.get_or_404(id)

    db.session.delete(room)

    db.session.commit()

    flash("Room deleted successfully!", "success")

    return redirect("/view_rooms")

@app.route("/edit_room/<int:id>", methods=["GET", "POST"])
def edit_room(id):

    if "admin_id" not in session:
        return redirect("/login")

    room = Room.query.get_or_404(id)

    if request.method == "POST":

        room.room_no = request.form["room_no"]
        room.hostel_type = request.form["hostel_type"]
        room.hostel_name = request.form["hostel_name"]
        room.floor = int(request.form["floor"])

        capacity = int(request.form["capacity"])
        occupied = room.occupied

        available = capacity - occupied

        room.capacity = capacity
        room.available = available

        # Automatic Status Update
        if available == 0:
            room.status = "Full"

        elif request.form["status"] == "Maintenance":
            room.status = "Maintenance"

        else:
            room.status = "Available"

        db.session.commit()

        flash("Room updated successfully!", "success")

        return redirect("/view_rooms")

    return render_template(
        "edit_room.html",
        room=room
    )

@app.route("/assign_room", methods=["GET", "POST"])
def assign_room():

    if "admin_id" not in session:
        return redirect("/login")

    students = Student.query.filter(
        Student.room_id == None
    ).all()

    rooms = Room.query.filter(
        Room.available > 0
    ).all()

    if request.method == "POST":

        student_id = request.form["student_id"]
        room_id = request.form["room_id"]

        student = Student.query.get(student_id)

        room = Room.query.get(room_id)

        # Student Already Has Room
        if student.room_id is not None:

            flash(
                "Student already has an allocated room.",
                "danger"
            )

            return redirect("/assign_room")

        # Room Full
        if room.available <= 0:

            flash(
                "Selected room is already full.",
                "danger"
            )

            return redirect("/assign_room")

         
        # ==========================
        # Assign Room To Student
        # ==========================

        student.room_id = room.id

        student.room_no = room.room_no

        student.hostel_name = room.hostel_name

        student.hostel_type = room.hostel_type

        # ==========================
        # Update Room
        # ==========================

        room.occupied += 1

        room.available -= 1

        if room.available <= 0:

            room.status = "Full"

        else:

            room.status = "Available"

        """print("Room Hostel Type :", room.hostel_type)
        print("Room Hostel Name :", room.hostel_name)

        print("Student Hostel Type :", student.hostel_type)
        print("Student Hostel Name :", student.hostel_name)"""

        db.session.commit()

        flash(
            "Room assigned successfully!",
            "success"
        )

        return redirect("/assign_room")

    return render_template(

        "assign_room.html",

        students=students,

        rooms=rooms

    )

@app.route("/get_assign_students/<gender>/<course>")
def get_assign_students(gender, course):

    query = Student.query.filter(
        Student.room_id == None
    )

    # ==========================================
    # Gender Filter
    # ==========================================

    if gender == "boys":

        query = query.filter(
            Student.gender == "Male"
        )

    elif gender == "girls":

        query = query.filter(
            Student.gender == "Female"
        )

    # both -> no filter

    # ==========================================
    # Course Filter
    # ==========================================

    if course == "mbbs":

        query = query.filter(
            Student.course == "MBBS"
        )

    elif course == "general":

        query = query.filter(
            Student.course != "MBBS"
        )

    students = query.order_by(
        Student.name.asc()
    ).all()

    return jsonify([
        {
            "id": student.id,
            "student_id": student.student_id,
            "name": student.name
        }
        for student in students
    ])

@app.route("/get_assign_rooms/<gender>")
def get_assign_rooms(gender):

    # ==========================================
    # Available Rooms
    # ==========================================

    query = Room.query.filter(
        Room.available > 0
    )

    # ==========================================
    # Gender Filter
    # ==========================================

    if gender == "boys":

        query = query.filter(
            Room.hostel_type == "boys"
        )

    elif gender == "girls":

        query = query.filter(
            Room.hostel_type == "girls"
        )

    # both -> no filter

    rooms = query.order_by(
        Room.hostel_name.asc(),
        Room.floor.asc(),
        Room.room_no.asc()
    ).all()

    return jsonify([
        {
            "id": room.id,
            "room_no": room.room_no,
            "hostel_name": room.hostel_name,
            "floor": room.floor,
            "available": room.available
        }
        for room in rooms
    ])


@app.route("/add_warden", methods=["GET", "POST"])
def add_warden():

    if "admin_id" not in session:
        return redirect("/login")

    if request.method == "POST":

        full_name = request.form["name"].strip()
        username = request.form["username"].strip()
        email = request.form["email"].strip()
        mobile = request.form["mobile"].strip()

        hostel_type = request.form["hostel_type"].strip().lower()
        hostel_name = request.form["hostel_name"].strip()

        password = request.form["password"]
        confirm_password = request.form["confirm_password"]

        # ==========================
        # Password Validation
        # ==========================

        if password != confirm_password:

            flash(
                "Passwords do not match.",
                "danger"
            )

            return redirect("/add_warden")

        # ==========================
        # Hostel Validation
        # ==========================

        hostel = Hostel.query.filter_by(
            hostel_name=hostel_name,
            hostel_type=hostel_type,
            status="Active"
        ).first()

        if not hostel:

            flash(
                "Selected hostel does not exist.",
                "danger"
            )

            return redirect("/add_warden")

        # ==========================
        # Username Already Exists
        # ==========================

        if Warden.query.filter_by(username=username).first():

            flash(
                "Username already exists.",
                "danger"
            )

            return redirect("/add_warden")

        # ==========================
        # Email Already Exists
        # ==========================

        if Warden.query.filter_by(email=email).first():

            flash(
                "Email already exists.",
                "danger"
            )

            return redirect("/add_warden")

        # ==========================
        # Upload Photo
        # ==========================

        photo = request.files["photo"]

        filename = "default.png"

        if photo and photo.filename != "":

            filename = secure_filename(photo.filename)

            photo.save(
                os.path.join(
                    WARDEN_UPLOAD_FOLDER,
                    filename
                )
            )

        # ==========================
        # Password Hash
        # ==========================

        hashed_password = generate_password_hash(password)

        # ==========================
        # Save Warden
        # ==========================

        new_warden = Warden(

            name=full_name,

            username=username,

            email=email,

            mobile=mobile,

            hostel_type=hostel_type,

            hostel_name=hostel_name,

            password=hashed_password,

            photo=filename

        )

        db.session.add(new_warden)

        db.session.commit()

        flash(
            "Warden added successfully!",
            "success"
        )

        return redirect("/view_warden")

    return render_template(
        "add_warden.html"
    )

@app.route("/warden_profile")
def warden_profile():

    if "warden_id" not in session:
        return redirect("/login")

    warden = Warden.query.get(session["warden_id"])

    total_students = Student.query.filter_by(
        hostel_name=warden.hostel_name
    ).count()

    total_rooms = Room.query.filter_by(
        hostel_name=warden.hostel_name
    ).count()

    return render_template(

        "warden_profile.html",

        warden=warden,

        total_students=total_students,

        total_rooms=total_rooms

    )

@app.route("/view_room_change_requests")
def view_room_change_requests():

    # ----------------------------
    # Warden Login Check
    # ----------------------------

    if "warden_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("warden_login")
        )

    # ----------------------------
    # Get Warden Hostel
    # ----------------------------

    hostel_name = session["hostel_name"]

    # ----------------------------
    # Get Requests
    # ----------------------------

    requests = RoomChangeRequest.query.filter_by(
        current_hostel=hostel_name
    ).order_by(
        RoomChangeRequest.created_at.desc()
    ).all()

    return render_template(
        "view_room_change_requests.html",
        requests=requests
    )


@app.route("/get_hostels/<hostel_type>")
def get_hostels(hostel_type):

    hostels = Hostel.query.filter(
        func.lower(Hostel.hostel_type) == hostel_type.lower(),
        Hostel.status == "Active"
    ).order_by(
        Hostel.hostel_name.asc()
    ).all()

    data = []

    for hostel in hostels:

        data.append({

            "id": hostel.id,

            "hostel_name": hostel.hostel_name,

            "hostel_type": hostel.hostel_type,

            "total_floors": hostel.total_floors

        })

    return jsonify(data)

@app.route("/add_hostel", methods=["GET", "POST"])
def add_hostel():

    # ==========================
    # Admin Login Check
    # ==========================

    if "admin_id" not in session:
        return redirect("/login")

    # ==========================
    # Add Hostel
    # ==========================

    if request.method == "POST":

        hostel_name = request.form["hostel_name"].strip()

        hostel_type = request.form["hostel_type"]

        total_floors = int(request.form["total_floors"])

        # --------------------------
        # Duplicate Check
        # --------------------------

        hostel = Hostel.query.filter_by(
            hostel_name=hostel_name
        ).first()

        if hostel:

            flash(
                "Hostel already exists!",
                "danger"
            )

            return redirect("/add_hostel")

        # --------------------------
        # Save Hostel
        # --------------------------

        new_hostel = Hostel(

            hostel_name=hostel_name,

            hostel_type=hostel_type,

            total_floors=total_floors

        )

        db.session.add(new_hostel)

        db.session.commit()

        flash(
            "Hostel Added Successfully!",
            "success"
        )

        return redirect("/add_hostel")

    # ==========================
    # Load Page
    # ==========================

    hostels = Hostel.query.order_by(
        Hostel.hostel_name.asc()
    ).all()

    return render_template(

        "add_hostel.html",

        hostels=hostels

    )



@app.route("/add_room", methods=["GET", "POST"])
def add_room():

    # ==========================
    # Admin Login Check
    # ==========================

    if "admin_id" not in session:
        return redirect("/login")

    # ==========================
    # Load All Active Hostels
    # ==========================

    hostels = Hostel.query.filter_by(
        status="Active"
    ).order_by(
        Hostel.hostel_name.asc()
    ).all()

    # ==========================
    # Add Room
    # ==========================

    if request.method == "POST":

        room_no = request.form["room_no"].strip()

        hostel_name = request.form["hostel_name"]

        floor = request.form["floor"]

        capacity = int(request.form["capacity"])

        status = request.form["status"]

        # ==========================
        # Hostel Check
        # ==========================

        hostel = Hostel.query.filter_by(
            hostel_name=hostel_name
        ).first()

        if hostel is None:

            flash(
                "Hostel not found.",
                "danger"
            )

            return redirect("/add_room")

        # ==========================
        # Duplicate Room Check
        # ==========================

        existing_room = Room.query.filter_by(

            hostel_name=hostel_name,

            floor=floor,

            room_no=room_no

        ).first()

        if existing_room:

            flash(

                "Room already exists in this hostel.",

                "danger"

            )

            return redirect("/add_room")

        # ==========================
        # Save Room
        # ==========================

        new_room = Room(

            room_no=room_no,

            hostel_type=hostel.hostel_type,

            hostel_name=hostel.hostel_name,

            floor=floor,

            capacity=capacity,

            occupied=0,

            available=capacity,

            status=status

        )

        db.session.add(new_room)

        db.session.commit()

        flash(

            "Room Added Successfully!",

            "success"

        )

        return redirect("/add_room")

    # ==========================
    # Page Load
    # ==========================

    return render_template(

        "add_room.html",

        hostels=hostels

    )



@app.route("/check_rooms")
def check_rooms():

    rooms = Room.query.all()

    data = []

    for room in rooms:
        data.append({
            "room_no": room.room_no,
            "hostel_type": room.hostel_type,
            "hostel_name": room.hostel_name
        })

    return jsonify(data)

"""@app.route("/get_floors/<hostel_name>")
def get_floors(hostel_name):

    rooms = Room.query.filter_by(
        hostel_name=hostel_name
    ).order_by(
        Room.floor.asc()
    ).all()

    floors = []

    for room in rooms:

        if room.floor not in floors:
            floors.append(room.floor)

    return jsonify(floors)"""

@app.route("/get_floors/<hostel_name>")
def get_floors(hostel_name):

    print("Hostel received:", hostel_name)

    rooms = Room.query.filter_by(
        hostel_name=hostel_name
    ).order_by(
        Room.floor.asc()
    ).all()

    print("Rooms Found:", len(rooms))

    for room in rooms:
        print(room.room_no, room.hostel_name, room.floor)

    floors = []

    for room in rooms:
        if room.floor not in floors:
            floors.append(room.floor)

    return jsonify(floors)

"""@app.route("/debug_rooms")
def debug_rooms():

    rooms = Room.query.all()

    for room in rooms:
        print(
            room.room_no,
            room.hostel_name,
            room.floor
        )

    return "Done"""

@app.route("/get_available_rooms/<hostel_name>/<floor>")
def get_available_rooms(hostel_name, floor):

    rooms = Room.query.filter_by(
        hostel_name=hostel_name,
        floor=floor,
        status="Available"
    ).order_by(
        Room.room_no.asc()
    ).all()

    return jsonify([
        {
            "room_no": room.room_no
        }
        for room in rooms
    ])

@app.route("/get_exchange_rooms/<hostel_name>/<floor>")
def get_exchange_rooms(hostel_name, floor):

    rooms = Room.query.filter(
        Room.hostel_name == hostel_name,
        Room.floor == floor,
        Room.occupied > 0
    ).order_by(
        Room.room_no.asc()
    ).all()

    return jsonify([
        {
            "room_no": room.room_no
        }
        for room in rooms
    ])

@app.route("/get_students/<hostel_name>/<room_no>")
def get_students(hostel_name, room_no):

    students = Student.query.filter_by(
        hostel_name=hostel_name,
        room_no=room_no
    ).order_by(
        Student.name.asc()
    ).all()

    return jsonify([
        {
            "id": student.id,
            "name": student.name,
            "student_id": student.student_id,
            "course": student.course,
            "branch": student.branch,
            "year": student.year,
            "room_no": student.room_no
        }
        for student in students
    ])

@app.route("/get_rooms/<hostel_name>")
def get_rooms(hostel_name):

    rooms = Room.query.filter(
        Room.hostel_name == hostel_name,
        Room.status == "Available",
        Room.available > 0
    ).order_by(Room.room_no).all()

    return jsonify([
        {
            "room_no": room.room_no
        }
        for room in rooms
    ])

@app.route("/my_room_requests")
def my_room_requests():

    # ----------------------------
    # Student Login Check
    # ----------------------------

    if "student_id" not in session:

        flash("Please login first.", "warning")

        return redirect(url_for("student_login"))

    # ----------------------------
    # Get Student Requests
    # ----------------------------

    requests = RoomChangeRequest.query.filter_by(
        student_id=session["student_id"]
    ).order_by(
        RoomChangeRequest.created_at.desc()
    ).all()

    return render_template(
        "my_room_requests.html",
        requests=requests
    )


"""@app.route("/complaints")
def complaints():
    return "<h1>Complaints Page</h1>"""

# ==========================================
# View All Hostels
# ==========================================

@app.route("/view_hostels")
def view_hostels():

    if "admin_id" not in session:
        return redirect(url_for("admin_login"))

    search = request.args.get("search", "").strip()

    if search:
        hostels = Hostel.query.filter(
            Hostel.hostel_name.ilike(f"%{search}%")
        ).order_by(
            Hostel.created_at.desc()
        ).all()
    else:
        hostels = Hostel.query.order_by(
            Hostel.created_at.desc()
        ).all()

    return render_template(
        "view_hostels.html",
        hostels=hostels,
        search=search
    )

# ==========================
# Edit Hostel (Open Form)
# ==========================

@app.route("/edit_hostel/<int:hostel_id>")
def edit_hostel(hostel_id):

    hostel = Hostel.query.get_or_404(hostel_id)

    return render_template(
        "edit_hostel.html",
        hostel=hostel
    )

# ==========================
# Update Hostel
# ==========================

@app.route("/update_hostel/<int:hostel_id>", methods=["POST"])
def update_hostel(hostel_id):

    hostel = Hostel.query.get_or_404(hostel_id)

    old_hostel_name = hostel.hostel_name

    new_hostel_name = request.form["hostel_name"].strip()
    existing_hostel = Hostel.query.filter(
        Hostel.hostel_name == new_hostel_name,
        Hostel.id != hostel.id
    ).first()

    if existing_hostel:
        flash("Hostel name already exists!", "danger")
        return redirect(url_for("view_hostels"))
    
    hostel.hostel_name = new_hostel_name
    hostel.hostel_type = request.form["hostel_type"]
    hostel.total_floors = int(request.form["total_floors"])
    hostel.status = request.form["status"]

    if old_hostel_name != new_hostel_name:
        Room.query.filter_by(
            hostel_name=old_hostel_name
        ).update(
            {
                "hostel_name": new_hostel_name
            },
            synchronize_session=False
        )

        Student.query.filter_by(
            hostel_name=old_hostel_name
        ).update(
            {
                "hostel_name": new_hostel_name
            },
            synchronize_session=False
        )

        Warden.query.filter_by(
            hostel_name=old_hostel_name
        ).update(
            {
                "hostel_name": new_hostel_name
            },
            synchronize_session=False
        )

        RoomChangeRequest.query.filter_by(
            current_hostel=old_hostel_name
        ).update(
            {
                "current_hostel": new_hostel_name
            },
            synchronize_session=False
        )

        RoomChangeRequest.query.filter_by(
            requested_hostel=old_hostel_name
        ).update(
            {
                "requested_hostel": new_hostel_name
            },
            synchronize_session=False
        )

    db.session.commit()

    flash("Hostel updated successfully!", "success")

    return redirect(url_for("view_hostels"))

@app.route("/delete_hostel/<int:hostel_id>", methods=["POST"])
def delete_hostel(hostel_id):

    hostel = Hostel.query.get_or_404(hostel_id)

    # Count related data

    room_count = Room.query.filter_by(
        hostel_name=hostel.hostel_name
    ).count()

    student_count = Student.query.filter_by(
        hostel_name=hostel.hostel_name
    ).count()

    warden_count = Warden.query.filter_by(
        hostel_name=hostel.hostel_name
    ).count()

    if room_count > 0 or student_count > 0 or warden_count > 0:

        flash(
            f"Cannot delete hostel. "
            f"Rooms: {room_count}, "
            f"Students: {student_count}, "
            f"Wardens: {warden_count}. "
            f"Please remove all related data first.",
            "danger"
        )

        return redirect(url_for("view_hostels"))

    db.session.delete(hostel)
    db.session.commit()

    flash("Hostel deleted successfully!", "success")

    return redirect(url_for("view_hostels"))

@app.route("/approve_room_request/<int:id>")
def approve_room_request(id):

    # ----------------------------
    # Warden Login Check
    # ----------------------------

    if "warden_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("warden_login")
        )

    # ----------------------------
    # Find Request
    # ----------------------------

    request_data = RoomChangeRequest.query.get_or_404(id)

    # ==========================================
    # Request Type
    # ==========================================

    request_type = request_data.request_type

    if request_data.status != "Pending":

        flash(
            "This request has already been processed.",
            "warning"
        )

        return redirect(
            url_for("view_room_change_requests")
        )

    # ----------------------------
    # Student
    # ----------------------------

    student = Student.query.get_or_404(
        request_data.student_id
    )

    # ==========================================
    # MOVE TO VACANT ROOM
    # ==========================================

    if request_type == "move":

       # ----------------------------
       # Old Room
       # ----------------------------

        old_room = Room.query.get(
            request_data.current_room_id
        )

       # ----------------------------
       # New Room
       # ----------------------------

        new_room = Room.query.get(
            request_data.requested_room_id
        )

        if not new_room:

            flash(
                "Requested room not found.",
                "danger"
            )

            return redirect(
                url_for("view_room_change_requests")
            )

        # ----------------------------
        # Room Full Check
        # ----------------------------

        if new_room.available <= 0:

            flash(
                "Selected room is already full.",
                "danger"
            )

            return redirect(
                url_for("view_room_change_requests")
            )

        try:

            # ----------------------------
            # Old Room Update
            # ----------------------------

            if old_room:

                old_room.occupied -= 1
                old_room.available += 1

                if old_room.available > 0:
                    old_room.status = "Available"

            # ----------------------------
            # New Room Update
            # ----------------------------

            new_room.occupied += 1
            new_room.available -= 1

            if new_room.available == 0:

                new_room.status = "Full"

            else:

                new_room.status = "Available"

            # ----------------------------
            # Student Update
            # ----------------------------

            student.hostel_name = new_room.hostel_name

            student.hostel_type = new_room.hostel_type

            student.room_no = new_room.room_no

            student.room_id = new_room.id

            # ----------------------------
            # Request Update
            # ----------------------------

            request_data.status = "Approved"

            request_data.warden_remark = "Approved by Warden"

            db.session.commit()

            flash(
                "Room change request approved successfully.",
                "success"
            )

            return redirect(
                url_for("view_room_change_requests")
            )

        except Exception as e:

            db.session.rollback()

            flash(
                f"Error : {e}",
                "danger"
            )

            return redirect(
                url_for("view_room_change_requests")
            )

    elif request_type == "exchange":

        # ==========================================
        # Student A (Request Sender)
        # ==========================================

        student_a = Student.query.get_or_404(
            request_data.student_id
        )

        # ==========================================
        # Student B (Selected Student)
        # ==========================================

        student_b = Student.query.get_or_404(
            request_data.exchange_student_id
        )

        # ==========================================
        # Current Rooms
        # ==========================================

        room_a = Room.query.get_or_404(
            student_a.room_id
        )

        room_b = Room.query.get_or_404(
            student_b.room_id
        )

        # Cannot exchange with yourself
        if student_a.id == student_b.id:

            flash(
                "You cannot exchange with yourself.",
                "danger"
            )

            return redirect(
                url_for("view_room_change_requests")
            )

        try:

            # ==========================================
            # Backup Student A
            # ==========================================

            hostel_a = student_a.hostel_name
            hostel_type_a = student_a.hostel_type
            room_no_a = student_a.room_no
            room_id_a = student_a.room_id

            # ==========================================
            # Backup Student B
            # ==========================================

            hostel_b = student_b.hostel_name
            hostel_type_b = student_b.hostel_type
            room_no_b = student_b.room_no
            room_id_b = student_b.room_id

            # ==========================================
            # Student A -> Student B Room
            # ==========================================

            student_a.hostel_name = hostel_b
            student_a.hostel_type = hostel_type_b
            student_a.room_no = room_no_b
            student_a.room_id = room_id_b

            # ==========================================
            # Student B -> Student A Room
            # ==========================================

            student_b.hostel_name = hostel_a
            student_b.hostel_type = hostel_type_a
            student_b.room_no = room_no_a
            student_b.room_id = room_id_a

            # ==========================================
            # Request Status
            # ==========================================

            request_data.status = "Approved"
            request_data.warden_remark = "Approved by Warden"

            db.session.commit()

            flash(
                "Room exchange completed successfully.",
                "success"
            )

            return redirect(
                url_for("view_room_change_requests")
            )

        except Exception as e:

            db.session.rollback()

            flash(
                f"Error : {e}",
                "danger"
            )

            return redirect(
                url_for("view_room_change_requests")
            )



@app.route("/reject_room_request/<int:id>")
def reject_room_request(id):

    if "warden_id" not in session:

        flash("Please login first.", "warning")

        return redirect(url_for("warden_login"))

    request_data = RoomChangeRequest.query.get_or_404(id)
    

    if request_data.status != "Pending":

        flash("This request has already been processed.", "warning")

        return redirect(url_for("view_room_change_requests"))

    request_data.status = "Rejected"

    request_data.warden_remark = "Rejected by Warden"

    db.session.commit()

    flash(
        "Room change request rejected.",
        "success"
    )

    return redirect(url_for("view_room_change_requests"))


@app.route("/raise_complaint", methods=["GET", "POST"])
def raise_complaint():

    

    # ----------------------------
    # Student Login Check
    # ----------------------------

    if "student_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("student_login")
        )

    # ----------------------------
    # Get Student
    # ----------------------------

    student = Student.query.get_or_404(
        session["student_id"]
    )

    # ----------------------------
    # Submit Complaint
    # ----------------------------

    if request.method == "POST":

        complaint_against = request.form["complaint_against"]

        category = request.form["category"]

        title = request.form["title"]

        description = request.form["description"]

        priority = request.form["priority"]


        # ----------------------------
        # Decide Complaint Assignment
        # ----------------------------

        if complaint_against == "Warden":

            assigned_to = "Admin"

        else:

            assigned_to = "Warden"


        # ----------------------------
        # Save Complaint
        # ----------------------------

        complaint = Complaint(

        student_id=student.id,

        complaint_against=complaint_against,

        category=category,

        title=title,

        description=description,

        priority=priority,

        assigned_to=assigned_to,

        )

        db.session.add(complaint)

        db.session.commit()

        flash(

            "Complaint submitted successfully.",

            "success"

        )

        return redirect(
            url_for("my_complaints")
        )

    # ----------------------------
    # Load Page
    # ----------------------------

    return render_template(
        "raise_complaint.html",
        student=student
    )

@app.route("/my_complaints")
def my_complaints():

    # ----------------------------
    # Student Login Check
    # ----------------------------

    if "student_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("student_login")
        )

    # ----------------------------
    # Get Student
    # ----------------------------

    student = Student.query.get_or_404(
        session["student_id"]
    )

    # ----------------------------
    # Get All Complaints
    # ----------------------------

    complaints = Complaint.query.filter_by(
        student_id=student.id
    ).order_by(
        Complaint.created_at.desc()
    ).all()

    # ----------------------------
    # Load Page
    # ----------------------------

    return render_template(

        "my_complaints.html",

        student=student,

        complaints=complaints

    )

@app.route("/view_all_complaints")
def view_all_complaints():

    # ------------------------------------
    # Admin Login Check
    # ------------------------------------

    if "admin_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("admin_login")
        )

    # ------------------------------------
    # Get Admin
    # ------------------------------------

    admin = Admin.query.get_or_404(
        session["admin_id"]
    )

    # ------------------------------------
    # Get All Complaints
    # ------------------------------------

    complaints = (

        Complaint.query

        .join(Student)

        .order_by(

            Complaint.created_at.desc()

        )

        .all()

    )

    # ------------------------------------
    # Load Page
    # ------------------------------------

    return render_template(

        "view_all_complaints.html",

        admin=admin,

        complaints=complaints

    )

@app.route("/admin_complaint_details/<int:id>")
def admin_complaint_details(id):

    # ------------------------------------
    # Admin Login Check
    # ------------------------------------

    if "admin_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("admin_login")
        )

    # ------------------------------------
    # Get Admin
    # ------------------------------------

    admin = Admin.query.get_or_404(
        session["admin_id"]
    )

    # ------------------------------------
    # Get Complaint
    # ------------------------------------

    complaint = Complaint.query.get_or_404(id)

    # ------------------------------------
    # Load Page
    # ------------------------------------

    return render_template(

        "admin_complaint_details.html",

        admin=admin,

        complaint=complaint

    )

@app.route("/update_admin_complaint/<int:id>",methods=["POST"])
def update_admin_complaint(id):

    # ------------------------------------
    # Admin Login Check
    # ------------------------------------

    if "admin_id" not in session:

        flash(
            "Please login first.",
            "warning"
        )

        return redirect(
            url_for("admin_login")
        )

    # ------------------------------------
    # Get Complaint
    # ------------------------------------

    complaint = Complaint.query.get_or_404(id)

    # ------------------------------------
    # Lock Completed Complaint
    # ------------------------------------

    if complaint.status in ["Resolved", "Closed"]:

        flash(
            "This complaint has already been completed and cannot be updated.",
            "warning"
        )

        return redirect(

            url_for(

                "admin_complaint_details",

                id=complaint.id

            )

        )

    # ------------------------------------
    # Update Complaint
    # ------------------------------------

    complaint.status = request.form["status"]

    complaint.admin_remark = request.form[
        "admin_remark"
    ]

    db.session.commit()

    flash(
        "Complaint updated successfully.",
        "success"
    )

    return redirect(

        url_for(

            "admin_complaint_details",

            id=complaint.id

        )

    )


"""@app.route("/check_photo")
def check_photo():

    students = Student.query.all()

    for s in students:
        print(
            "ID:", s.id,
            "Name:", s.name,
            "Photo:", s.photo
        )

    return "Check Terminal"""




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



















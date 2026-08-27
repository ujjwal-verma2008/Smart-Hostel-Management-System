from datetime import datetime
from database import db


class Admin(db.Model):
    __tablename__ = "admins"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)


class Warden(db.Model):
    __tablename__ = "wardens"

    id = db.Column(db.Integer, primary_key=True)

    photo = db.Column(db.String(255))

    name = db.Column(
        db.String(100),
        nullable=False
    )

    username = db.Column(
        db.String(100),
        unique=True,
        nullable=False
    )

    email = db.Column(
        db.String(100),
        unique=True,
        nullable=False
    )

    mobile = db.Column(
        db.String(15),
        nullable=False
    )

    password = db.Column(
        db.String(255),
        nullable=False
    )

    hostel_type = db.Column(
        db.String(20),
        nullable=False
    )

    hostel_name = db.Column(
        db.String(50),
        nullable=False
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):
        return f"<Warden {self.username}>"

class Hostel(db.Model):
    __tablename__ = "hostels"

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    # Hostel Name
    hostel_name = db.Column(
        db.String(100),
        unique=True,
        nullable=False
    )

    # boys / girls / co-ed
    hostel_type = db.Column(
        db.String(20),
        nullable=False
    )

    # Total Floors
    total_floors = db.Column(
        db.Integer,
        nullable=False
    )

    # Active / Inactive
    status = db.Column(
        db.String(20),
        default="Active"
    )

    # Created Date
    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):
        return f"<Hostel {self.hostel_name}>"

class Room(db.Model):
    __tablename__ = "rooms"

    id = db.Column(db.Integer, primary_key=True)

    room_no = db.Column(db.String(20),nullable=False)

    hostel_type = db.Column(db.String(20), nullable=True)

    hostel_name = db.Column(db.String(50), nullable=True)

    floor = db.Column(db.String(10), nullable=False)

    capacity = db.Column(db.Integer, nullable=False)

    occupied = db.Column(db.Integer, default=0)

    available = db.Column(db.Integer, nullable=False)

    status = db.Column(
        db.String(20),
        default="Available"
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    def __repr__(self):
        return f"<Room {self.room_no}>"


class Student(db.Model):

    __tablename__ = "students"

    id = db.Column(db.Integer, primary_key=True)

    username = db.Column(db.String(100), unique=True, nullable=False)

    name = db.Column(db.String(100), nullable=False)

    student_id = db.Column(db.String(30), unique=True, nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=False)

    mobile = db.Column(db.String(15), nullable=False)

    course = db.Column(db.String(100), nullable=False)

    branch = db.Column(db.String(100), nullable=False)

    year = db.Column(db.String(20), nullable=False)

    gender = db.Column(db.String(10), nullable=False)

    hostel_type = db.Column(db.String(20), nullable=True)

    hostel_name = db.Column(db.String(50), nullable=True)

    photo = db.Column(db.String(255))

    room_no = db.Column(db.String(20))

    parent_name = db.Column(db.String(100))

    parent_mobile = db.Column(db.String(15))

    address = db.Column(db.Text)

    password = db.Column(db.String(255), nullable=False)

    # Room Allocation
    room_id = db.Column(
        db.Integer,
        db.ForeignKey("rooms.id"),
        nullable=True
    )

    room = db.relationship(
        "Room",
        backref="students"
    )

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    
    
class Notice(db.Model):
    __tablename__ = "notices"

    id = db.Column(db.Integer, primary_key=True)

    title = db.Column(db.String(200), nullable=False)

    description = db.Column(db.Text, nullable=False)

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

# -------------------------------
# Room Change Request Model
# -------------------------------

class RoomChangeRequest(db.Model):

    __tablename__ = "room_change_requests"

    id = db.Column(db.Integer, primary_key=True)

    student_id = db.Column(
        db.Integer,
        db.ForeignKey("students.id"),
        nullable=False
    )

    # Current Details

    current_hostel = db.Column(
        db.String(100),
        nullable=False
    )

    current_room = db.Column(
        db.String(50),
        nullable=False
    )

    current_room_id = db.Column(
        db.Integer,
        db.ForeignKey("rooms.id"),
        nullable=True
    )

    # Requested Details

    requested_hostel = db.Column(
        db.String(100),
        nullable=False
    )

    requested_room = db.Column(
        db.String(50),
        nullable=False
    )

    requested_room_id = db.Column(
        db.Integer,
        db.ForeignKey("rooms.id"),
        nullable=True
    )

    request_type = db.Column(
        db.String(20),
        nullable=False,
        default="move"
    )

    exchange_student_id = db.Column(
        db.Integer,
        db.ForeignKey("students.id"),
        nullable=True
    )

    exchange_student_name = db.Column(
        db.String(100),
        nullable=True
    )

    # Reason
    reason = db.Column(
        db.Text,
        nullable=False
    )

    # Status
    status = db.Column(
        db.String(20),
        default="Pending"
    )

    # Warden Remark
    warden_remark = db.Column(
        db.Text,
        nullable=True
    )

    # Request Date
    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    # Relationship
    student = db.relationship(
        "Student",
        foreign_keys=[student_id],
        backref=db.backref(
            "room_change_requests",
            cascade="all, delete-orphan"
        )
    )

    exchange_student = db.relationship(
        "Student",
        foreign_keys=[exchange_student_id]
    )
    

    def __repr__(self):
        return f"<RoomChangeRequest {self.id}>"
    
class Complaint(db.Model):

    __tablename__ = "complaints"

    # ----------------------------
    # Primary Key
    # ----------------------------

    id = db.Column(
        db.Integer,
        primary_key=True
    )

    # ----------------------------
    # Student
    # ----------------------------

    student_id = db.Column(
        db.Integer,
        db.ForeignKey("students.id"),
        nullable=False
    )

    student = db.relationship(
        "Student",
        backref=db.backref(
            "complaints",
            cascade="all, delete-orphan"
        )
    )

    # ----------------------------
    # Complaint Information
    # ----------------------------

    category = db.Column(
        db.String(100),
        nullable=False
    )

    title = db.Column(
        db.String(200),
        nullable=False
    )

    description = db.Column(
        db.Text,
        nullable=False
    )

    priority = db.Column(
        db.String(20),
        default="Medium"
    )

    complaint_against = db.Column(
        db.String(30),
        nullable=False,
        default="Hostel Facility"
    )

    # ----------------------------
    # Complaint Routing
    # ----------------------------

    assigned_to = db.Column(
        db.String(20),
        nullable=False
    )
    # Warden / Admin

    # ----------------------------
    # Status
    # ----------------------------

    status = db.Column(
        db.String(30),
        default="Pending"
    )
    # Pending / In Progress / Resolved / Rejected

    # ----------------------------
    # Remarks
    # ----------------------------

    warden_remark = db.Column(
        db.Text,
        nullable=True
    )

    admin_remark = db.Column(
        db.Text,
        nullable=True
    )

    # ----------------------------
    # Date
    # ----------------------------

    created_at = db.Column(
        db.DateTime,
        default=datetime.utcnow
    )

    # ----------------------------
    # Display
    # ----------------------------

    def complaint_number(self):
        return f"CMP-{self.id:04d}"

    def __repr__(self):
        return f"<Complaint {self.id}>"
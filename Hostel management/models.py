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



class Room(db.Model):
    __tablename__ = "rooms"

    id = db.Column(db.Integer, primary_key=True)

    room_no = db.Column(db.String(20), unique=True, nullable=False)

    hostel_type = db.Column(db.String(20), nullable=False)
    hostel_name = db.Column(db.String(50), nullable=False)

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

    hostel_type = db.Column(db.String(20), nullable=False)

    hostel_name = db.Column(db.String(50), nullable=False)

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
from database import db


class Admin(db.Model):
    __tablename__ = "admins"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)


class Warden(db.Model):
    __tablename__ = "wardens"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(100), unique=True, nullable=False)
    password = db.Column(db.String(255), nullable=False)
    hostel_type = db.Column(db.String(20), nullable=False)   # Boys / Girls


class Student(db.Model):

    __tablename__ = "students"

    id = db.Column(db.Integer, primary_key=True)

    username = db.Column(db.String(100), unique=True, nullable=False)

    name = db.Column(db.String(100), nullable=False)

    roll_no = db.Column(db.String(30), unique=True, nullable=False)

    email = db.Column(db.String(120), unique=True, nullable=False)

    mobile = db.Column(db.String(15), nullable=False)

    course = db.Column(db.String(100), nullable=False)

    branch = db.Column(db.String(100), nullable=False)

    year = db.Column(db.String(20), nullable=False)

    gender = db.Column(db.String(10), nullable=False)

    hostel = db.Column(db.String(20), nullable=False)

    room_no = db.Column(db.String(20))

    parent_name = db.Column(db.String(100))

    parent_mobile = db.Column(db.String(15))

    address = db.Column(db.Text)

    password = db.Column(db.String(255), nullable=False)
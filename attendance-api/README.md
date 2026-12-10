# Employee Attendance API

Employee Attendance REST API built using Node.js, Express.js, MongoDB, JWT and bcryptjs.

## Features

- Faculty Registration
- Faculty Login
- Password Hashing
- JWT Authentication
- Protected Routes
- Mark Attendance
- Get Today's Attendance
- Date-Based Attendance Filtering

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- dotenv
- Postman

## Installation

Install all required packages:

```bash
npm install
```

Create a `.env` file:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/attendanceDB
JWT_SECRET=your_secret_key
```

## Run Project

Start MongoDB and run:

```bash
npm start
```

Server URL:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Home API |
| POST | `/register` | Faculty Registration |
| POST | `/login` | Faculty Login |
| POST | `/attendance` | Mark Attendance |
| GET | `/attendance/today` | Get Today's Attendance |
| GET | `/attendance?date=YYYY-MM-DD` | Filter Attendance by Date |

## Authentication

JWT Bearer Token is required for protected attendance APIs.

## Testing

All APIs are tested using Postman.

##📷 Screenshoots
![screenshot](assets/Register.png)
![screenshot](assets/Facultylogin.png)
![screenshot](assets/MarkAttendance.png)
![screenshot](assets/Today'sAttendance.png)
![screenshot](assets/Attendancefiltering.png)

## Project Demo Video

Video Link: [https://drive.google.com/file/d/1Fj-cB6WMb_-ZEVe-0EpxQjCTjxFwkmeN/view?usp=sharing]

## Author

Name: Krisha Sangani

Project: Employee Attendance API
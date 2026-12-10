const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const Faculty = require("./models/Faculty");
const Attendance = require("./models/Attendance");
const auth = require("./middleware/auth");

const app = express();

app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log("Database Error:", err));

// Home API
app.get("/", (req, res) => {
    res.send("Employee Attendance API Running");
});

// Register Faculty (for initial faculty creation)
app.post("/register", async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existing = await Faculty.findOne({ email });

        if (existing) {
            return res.status(400).json({
                message: "Faculty already exists"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const faculty = new Faculty({
            name,
            email,
            password: hashedPassword
        });

        await faculty.save();

        res.status(201).json({
            message: "Faculty Registered Successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Faculty Login API
app.post("/login", async (req, res) => {
    try {
        const { email, password } = req.body;

        const faculty = await Faculty.findOne({ email });

        if (!faculty) {
            return res.status(404).json({
                message: "Faculty not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            faculty.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid password"
            });
        }

        const token = jwt.sign(
            { id: faculty._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            message: "Login Successful",
            token: token,
            faculty: {
                id: faculty._id,
                name: faculty.name,
                email: faculty.email
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Mark Attendance API (Protected Route)
app.post("/attendance", auth, async (req, res) => {
    try {
        const { status } = req.body;

        if (status && !["Present", "Absent"].includes(status)) {
            return res.status(400).json({
                message: "Invalid attendance status"
            });
        }

        const today = new Date().toISOString().split("T")[0];

        const attendance = await Attendance.create({
            facultyId: req.facultyId,
            date: today,
            status: status || "Present"
        });

        res.status(201).json({
            message: "Attendance Marked Successfully",
            attendance
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                message: "Attendance already marked for today"
            });
        }

        res.status(500).json({
            message: error.message
        });
    }
});

// Get Today's Attendance API
app.get("/attendance/today", auth, async (req, res) => {
    try {
        const today = new Date().toISOString().split("T")[0];

        const attendance = await Attendance.find({
            facultyId: req.facultyId,
            date: today
        });

        res.json({
            message: "Today's Attendance",
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Date-Based Attendance Filtering API
app.get("/attendance", auth, async (req, res) => {
    try {
        const { date } = req.query;

        let filter = {
            facultyId: req.facultyId
        };

        if (date) {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(date) ||
                new Date(date).toISOString().split("T")[0] !== date) {
                return res.status(400).json({
                    message: "Enter date in YYYY-MM-DD format"
                });
            }

            filter.date = date;
        }

        const attendance = await Attendance.find(filter);

        res.json({
            message: "Attendance Records",
            attendance
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
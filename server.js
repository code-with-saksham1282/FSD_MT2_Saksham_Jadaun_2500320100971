const express = require("express");
const mongoose = require("mongoose");

const app = express();
const PORT = 3000;
const MONGO_URI = "mongodb://127.0.0.1:27017/studentDB";

// Middleware to parse incoming JSON payloads before defining routes
app.use(express.json());

// Handle malformed JSON request bodies
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  return next(err);
});

// Student Schema & Model (maps to the 'students' collection)
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  branch: {
    type: String,
    required: true,
  },
});

const Student = mongoose.model("Student", studentSchema);

// POST /students - Create and save a new student document
app.post("/students", async (req, res) => {
  try {
    const { name, age, course, branch } = req.body || {};
    const student = new Student({ name, age, course, branch });
    const savedStudent = await student.save();
    return res.status(201).json(savedStudent);
  } catch (error) {
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "Failed to create student", details: error.message });
  }
});

// GET /students - Retrieve all student documents
app.get("/students", async (req, res) => {
  try {
    const students = await Student.find();
    return res.status(200).json(students);
  } catch (error) {
    return res.status(500).json({ error: "Failed to retrieve students", details: error.message });
  }
});

// PUT /students/:id - Update a student document by ID
app.put("/students/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ error: "Student not found (invalid ID format)" });
    }

    if (!req.body || typeof req.body !== "object" || Array.isArray(req.body)) {
      return res.status(400).json({ error: "Invalid request body" });
    }

    const updatedStudent = await Student.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );

    if (!updatedStudent) {
      return res.status(404).json({ error: "Student not found" });
    }

    return res.status(200).json(updatedStudent);
  } catch (error) {
    if (error.name === "CastError" && error.path === "_id") {
      return res.status(404).json({ error: "Student not found (invalid ID format)" });
    }
    if (error.name === "ValidationError" || error.name === "CastError") {
      return res.status(400).json({ error: error.message });
    }
    return res.status(500).json({ error: "Failed to update student", details: error.message });
  }
});

// DELETE /students/:id - Delete a student document by ID
app.delete("/students/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ error: "Student not found (invalid ID format)" });
    }

    const deletedStudent = await Student.findByIdAndDelete(req.params.id);

    if (!deletedStudent) {
      return res.status(404).json({ error: "Student not found" });
    }

    return res.status(200).json({
      message: "Student deleted successfully",
      student: deletedStudent,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(404).json({ error: "Student not found (invalid ID format)" });
    }
    return res.status(500).json({ error: "Failed to delete student", details: error.message });
  }
});

// Connect to MongoDB and start the Express server only after successful connection
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log(`Connected to MongoDB at ${MONGO_URI}`);
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to MongoDB:", error.message);
    process.exit(1);
  });

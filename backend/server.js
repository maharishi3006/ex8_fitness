import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MongoDB connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch((err) => console.log("❌ MongoDB connection failed:", err));

// ===============================
// 👤 User Schema & Model
// ===============================
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});

const User = mongoose.model("User", userSchema);

// ===============================
// 🧍 User Registration & Login Routes
// ===============================

// ➕ Register new user
app.post("/api/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });

    await newUser.save();
    res.status(201).json({ message: "User registered successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 🔑 User Login
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user)
      return res.status(400).json({ message: "Invalid email or password" });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid email or password" });

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    });

    res.json({ message: "Login successful!", token, user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// 🏋️ Workout Schema & Routes
// ===============================
const workoutSchema = new mongoose.Schema({
  name: String,
  duration: Number,
  calories: Number,
});

const Workout = mongoose.model("Workout", workoutSchema);

app.post("/api/workouts", async (req, res) => {
  try {
    const { name, duration, calories } = req.body;
    const newWorkout = new Workout({ name, duration, calories });
    await newWorkout.save();
    res.status(201).json({ message: "Workout added successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/workouts", async (req, res) => {
  try {
    const workouts = await Workout.find();
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/workouts/:id", async (req, res) => {
  try {
    await Workout.findByIdAndDelete(req.params.id);
    res.json({ message: "Workout deleted successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// 🍽️ Meal Schema & Routes
// ===============================
const mealSchema = new mongoose.Schema({
  mealName: String,
  calories: Number,
  protein: Number,
  carbs: Number,
  fat: Number,
});

const Meal = mongoose.model("Meal", mealSchema);

app.post("/api/meals", async (req, res) => {
  try {
    const { mealName, calories, protein, carbs, fat } = req.body;
    const newMeal = new Meal({ mealName, calories, protein, carbs, fat });
    await newMeal.save();
    res.status(201).json({ message: "Meal added successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get("/api/meals", async (req, res) => {
  try {
    const meals = await Meal.find();
    res.json(meals);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete("/api/meals/:id", async (req, res) => {
  try {
    await Meal.findByIdAndDelete(req.params.id);
    res.json({ message: "Meal deleted successfully!" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Server setup
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

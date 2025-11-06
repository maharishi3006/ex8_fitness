import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [page, setPage] = useState("login");
  const [user, setUser] = useState(null);

  // ✅ Login/Register states
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  // ✅ Fitness states
  const [workouts, setWorkouts] = useState([]);
  const [meals, setMeals] = useState([]);
  const [workoutData, setWorkoutData] = useState({
    name: "",
    duration: "",
    calories: "",
  });
  const [mealData, setMealData] = useState({
    mealName: "",
    calories: "",
    protein: "",
    carbs: "",
    fat: "",
  });

  // =============================
  // 🔐 AUTH FUNCTIONS
  // =============================

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/register", formData);
      alert("Registration successful! Please log in.");
      setPage("login");
    } catch (err) {
      alert(err.response?.data?.message || "Registration failed");
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/login", {
        email: formData.email,
        password: formData.password,
      });
      localStorage.setItem("token", res.data.token);
      setUser(res.data.user);
      setPage("dashboard");
    } catch (err) {
      alert(err.response?.data?.message || "Login failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser(null);
    setPage("login");
  };

  // =============================
  // 🏋️ WORKOUT FUNCTIONS
  // =============================

  const fetchWorkouts = async () => {
    const res = await axios.get("http://localhost:5000/api/workouts");
    setWorkouts(res.data);
  };

  const addWorkout = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/workouts", workoutData);
    setWorkoutData({ name: "", duration: "", calories: "" });
    fetchWorkouts();
  };

  const deleteWorkout = async (id) => {
    await axios.delete(`http://localhost:5000/api/workouts/${id}`);
    fetchWorkouts();
  };

  // =============================
  // 🍽️ MEAL FUNCTIONS
  // =============================

  const fetchMeals = async () => {
    const res = await axios.get("http://localhost:5000/api/meals");
    setMeals(res.data);
  };

  const addMeal = async (e) => {
    e.preventDefault();
    await axios.post("http://localhost:5000/api/meals", mealData);
    setMealData({ mealName: "", calories: "", protein: "", carbs: "", fat: "" });
    fetchMeals();
  };

  const deleteMeal = async (id) => {
    await axios.delete(`http://localhost:5000/api/meals/${id}`);
    fetchMeals();
  };

  useEffect(() => {
    if (page === "dashboard") {
      fetchWorkouts();
      fetchMeals();
    }
  }, [page]);

  // =============================
  // 🌐 RENDERING
  // =============================

  if (page === "login") {
    return (
      <div className="auth-container">
        <h2>Login</h2>
        <form onSubmit={handleLogin}>
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />
          <button type="submit">Login</button>
        </form>
        <p onClick={() => setPage("register")}>Create new account</p>
      </div>
    );
  }

  if (page === "register") {
    return (
      <div className="auth-container">
        <h2>Create Account</h2>
        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Username"
            value={formData.username}
            onChange={(e) =>
              setFormData({ ...formData, username: e.target.value })
            }
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
          />
          <button type="submit">Register</button>
        </form>
        <p onClick={() => setPage("login")}>Back to Login</p>
      </div>
    );
  }

  // =============================
  // 🏋️ DASHBOARD
  // =============================

  return (
    <div className="App">
      <h1>🏋️ Fitness Training & Diet Planning App</h1>
      <button onClick={handleLogout} className="logout-btn">
        Logout
      </button>

      {/* ---------------- Workouts ---------------- */}
      <section>
        <h2>Workout Tracker</h2>
        <form onSubmit={addWorkout} className="form">
          <input
            type="text"
            placeholder="Workout Name"
            value={workoutData.name}
            onChange={(e) =>
              setWorkoutData({ ...workoutData, name: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Duration (min)"
            value={workoutData.duration}
            onChange={(e) =>
              setWorkoutData({ ...workoutData, duration: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Calories Burned"
            value={workoutData.calories}
            onChange={(e) =>
              setWorkoutData({ ...workoutData, calories: e.target.value })
            }
            required
          />
          <button type="submit">Add Workout</button>
        </form>

        <ul>
          {workouts.map((w) => (
            <li key={w._id}>
              <strong>{w.name}</strong> — {w.duration} min — {w.calories} cal
              <button onClick={() => deleteWorkout(w._id)}>❌</button>
            </li>
          ))}
        </ul>
      </section>

      {/* ---------------- Meals ---------------- */}
      <section>
        <h2>Meal Planner</h2>
        <form onSubmit={addMeal} className="form">
          <input
            type="text"
            placeholder="Meal Name"
            value={mealData.mealName}
            onChange={(e) =>
              setMealData({ ...mealData, mealName: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Calories"
            value={mealData.calories}
            onChange={(e) =>
              setMealData({ ...mealData, calories: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Protein (g)"
            value={mealData.protein}
            onChange={(e) =>
              setMealData({ ...mealData, protein: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Carbs (g)"
            value={mealData.carbs}
            onChange={(e) =>
              setMealData({ ...mealData, carbs: e.target.value })
            }
            required
          />
          <input
            type="number"
            placeholder="Fat (g)"
            value={mealData.fat}
            onChange={(e) =>
              setMealData({ ...mealData, fat: e.target.value })
            }
            required
          />
          <button type="submit">Add Meal</button>
        </form>

        <ul>
          {meals.map((m) => (
            <li key={m._id}>
              <strong>{m.mealName}</strong> — {m.calories} cal — P:{m.protein}g
              C:{m.carbs}g F:{m.fat}g
              <button onClick={() => deleteMeal(m._id)}>❌</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default App;

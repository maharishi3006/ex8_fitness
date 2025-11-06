const express = require('express');
const router = express.Router();


const Workout = require('../models/Workout');
const Meal = require('../models/Meal');


// --- Workouts ---
router.post('/workouts', async (req, res) => {
try {
const w = await Workout.create(req.body);
res.status(201).json(w);
} catch (err) {
res.status(400).json({ error: err.message });
}
});


router.get('/workouts', async (req, res) => {
const list = await Workout.find().sort({ date: -1 }).limit(100);
res.json(list);
});


router.delete('/workouts/:id', async (req, res) => {
try {
await Workout.findByIdAndDelete(req.params.id);
res.json({ ok: true });
} catch (err) {
res.status(400).json({ error: err.message });
}
});


// --- Meals ---
router.post('/meals', async (req, res) => {
try {
const m = await Meal.create(req.body);
res.status(201).json(m);
} catch (err) {
res.status(400).json({ error: err.message });
}
});


router.get('/meals', async (req, res) => {
const list = await Meal.find().sort({ date: -1 }).limit(100);
res.json(list);
});


router.delete('/meals/:id', async (req, res) => {
try {
await Meal.findByIdAndDelete(req.params.id);
res.json({ ok: true });
} catch (err) {
res.status(400).json({ error: err.message });
}
});


module.exports = router;


const mongoose = require('mongoose');


const WorkoutSchema = new mongoose.Schema({
title: { type: String, required: true },
durationMin: { type: Number, required: true },
date: { type: Date, default: Date.now }
});


module.exports = mongoose.model('Workout', WorkoutSchema);



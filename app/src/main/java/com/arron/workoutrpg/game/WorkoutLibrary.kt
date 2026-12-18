package com.arron.workoutrpg.game

data class Exercise(val name: String, val detail: String)

data class Workout(
    val id: String,
    val goal: Goal,
    val name: String,
    val minutes: Int,
    val exercises: List<Exercise>,
)

/**
 * Built-in workouts for each goal. Later stages can make these adapt to the
 * player's level; for now each goal has a short rotation.
 */
object WorkoutLibrary {
    val all: List<Workout> = listOf(
        // Cardio
        Workout(
            "cardio_walk_run", Goal.CARDIO, "Walk–run starter", 25,
            listOf(
                Exercise("Warm-up brisk walk", "5 min"),
                Exercise("Jog", "1 min, then walk 2 min — repeat 5 times"),
                Exercise("Cool-down walk", "5 min"),
                Exercise("Calf and hamstring stretch", "2 min"),
            ),
        ),
        Workout(
            "cardio_bike", Goal.CARDIO, "Steady bike ride", 30,
            listOf(
                Exercise("Easy pedalling warm-up", "5 min"),
                Exercise("Steady pace (can talk, but not sing)", "20 min"),
                Exercise("Easy cool-down", "5 min"),
            ),
        ),
        Workout(
            "cardio_intervals", Goal.CARDIO, "Rower intervals", 20,
            listOf(
                Exercise("Easy row warm-up", "4 min"),
                Exercise("Hard row", "1 min on, 1 min easy — 6 rounds"),
                Exercise("Easy row cool-down", "4 min"),
            ),
        ),
        // Weight loss
        Workout(
            "wl_circuit", Goal.WEIGHT_LOSS, "Full-body circuit", 30,
            listOf(
                Exercise("Jumping jacks", "3 × 40 sec"),
                Exercise("Bodyweight squats", "3 × 15"),
                Exercise("Push-ups (knees are fine)", "3 × 10"),
                Exercise("Mountain climbers", "3 × 30 sec"),
                Exercise("Plank", "3 × 30 sec"),
            ),
        ),
        Workout(
            "wl_incline_walk", Goal.WEIGHT_LOSS, "Incline treadmill walk", 35,
            listOf(
                Exercise("Flat walk warm-up", "5 min"),
                Exercise("Incline walk (level 6–10)", "25 min"),
                Exercise("Flat cool-down", "5 min"),
            ),
        ),
        Workout(
            "wl_dumbbell", Goal.WEIGHT_LOSS, "Dumbbell burner", 30,
            listOf(
                Exercise("Goblet squats", "3 × 12"),
                Exercise("Dumbbell rows", "3 × 12 each arm"),
                Exercise("Reverse lunges", "3 × 10 each leg"),
                Exercise("Shoulder press", "3 × 12"),
                Exercise("Burpees", "3 × 8"),
            ),
        ),
        // Strength
        Workout(
            "str_lower", Goal.STRENGTH, "Leg day", 45,
            listOf(
                Exercise("Barbell back squat", "4 × 6"),
                Exercise("Romanian deadlift", "3 × 8"),
                Exercise("Leg press", "3 × 10"),
                Exercise("Walking lunges", "3 × 10 each leg"),
                Exercise("Calf raises", "3 × 15"),
            ),
        ),
        Workout(
            "str_push", Goal.STRENGTH, "Push day", 45,
            listOf(
                Exercise("Bench press", "4 × 6"),
                Exercise("Overhead press", "3 × 8"),
                Exercise("Incline dumbbell press", "3 × 10"),
                Exercise("Triceps dips", "3 × 10"),
                Exercise("Lateral raises", "3 × 12"),
            ),
        ),
        Workout(
            "str_pull", Goal.STRENGTH, "Pull day", 45,
            listOf(
                Exercise("Deadlift", "4 × 5"),
                Exercise("Lat pulldown", "3 × 10"),
                Exercise("Seated cable row", "3 × 10"),
                Exercise("Face pulls", "3 × 15"),
                Exercise("Dumbbell curls", "3 × 12"),
            ),
        ),
    )

    fun forGoal(goal: Goal): List<Workout> = all.filter { it.goal == goal }

    fun byId(id: String): Workout? = all.firstOrNull { it.id == id }

    /** Today's suggested workout: rotate through the goal's list. */
    fun suggested(goal: Goal, workoutsCompletedForGoal: Int): Workout {
        val list = forGoal(goal)
        return list[workoutsCompletedForGoal.mod(list.size)]
    }
}

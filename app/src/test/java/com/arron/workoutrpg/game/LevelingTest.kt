package com.arron.workoutrpg.game

import org.junit.Assert.assertEquals
import org.junit.Test

class LevelingTest {
    @Test fun levelThresholds() {
        assertEquals(1, Leveling.levelFor(0))
        assertEquals(1, Leveling.levelFor(99))
        assertEquals(2, Leveling.levelFor(100))
        assertEquals(2, Leveling.levelFor(299))
        assertEquals(3, Leveling.levelFor(300))
        assertEquals(5, Leveling.levelFor(1000))
    }

    @Test fun progressAndRemaining() {
        assertEquals(0.5f, Leveling.progressInLevel(50), 0.001f)
        assertEquals(50, Leveling.xpToNextLevel(50))
        assertEquals(200, Leveling.xpToNextLevel(100))
    }

    @Test fun workoutXp() {
        assertEquals(0, Leveling.xpForWorkout(0, 5))
        assertEquals(30, Leveling.xpForWorkout(3, 5))
        assertEquals(100, Leveling.xpForWorkout(5, 5)) // 50 + 50 bonus
    }

    @Test fun firstFullWorkoutReachesLevelTwo() {
        // Finishing a 5-exercise workout gives 100 XP, exactly enough for level 2.
        assertEquals(2, Leveling.levelFor(Leveling.xpForWorkout(5, 5)))
    }

    @Test fun suggestionRotates() {
        val list = WorkoutLibrary.forGoal(Goal.STRENGTH)
        assertEquals(list[0], WorkoutLibrary.suggested(Goal.STRENGTH, 0))
        assertEquals(list[1], WorkoutLibrary.suggested(Goal.STRENGTH, 1))
        assertEquals(list[0], WorkoutLibrary.suggested(Goal.STRENGTH, list.size))
    }

    @Test fun everyGoalHasWorkouts() {
        Goal.entries.forEach { assert(WorkoutLibrary.forGoal(it).isNotEmpty()) }
    }
}

package com.arron.workoutrpg.game

/**
 * All the rules for XP and levels live here, so they are easy to tweak.
 *
 * Total XP needed to *reach* a level grows each time:
 * level 1 = 0, level 2 = 100, level 3 = 300, level 4 = 600, level 5 = 1000 ...
 */
object Leveling {
    const val XP_PER_EXERCISE = 10
    const val FINISH_BONUS = 50
    const val MAX_LEVEL = 99

    /** Total XP needed to reach [level]. */
    fun xpToReach(level: Int): Int {
        val l = level.coerceIn(1, MAX_LEVEL)
        return 50 * l * (l - 1)
    }

    /** The level a player is at with [totalXp]. */
    fun levelFor(totalXp: Int): Int {
        var level = 1
        while (level < MAX_LEVEL && totalXp >= xpToReach(level + 1)) level++
        return level
    }

    /** Fraction (0.0 to 1.0) of the way from the current level to the next. */
    fun progressInLevel(totalXp: Int): Float {
        val level = levelFor(totalXp)
        if (level >= MAX_LEVEL) return 1f
        val start = xpToReach(level)
        val end = xpToReach(level + 1)
        return ((totalXp - start).toFloat() / (end - start)).coerceIn(0f, 1f)
    }

    /** XP still needed for the next level. */
    fun xpToNextLevel(totalXp: Int): Int {
        val level = levelFor(totalXp)
        if (level >= MAX_LEVEL) return 0
        return xpToReach(level + 1) - totalXp
    }

    /** XP earned for a workout: 10 per exercise done, plus 50 for finishing everything. */
    fun xpForWorkout(exercisesDone: Int, exercisesTotal: Int): Int {
        if (exercisesDone <= 0) return 0
        val bonus = if (exercisesDone >= exercisesTotal) FINISH_BONUS else 0
        return exercisesDone * XP_PER_EXERCISE + bonus
    }

    /** A fun title for each band of levels. */
    fun rankFor(level: Int): String = when {
        level >= 30 -> "Legend"
        level >= 20 -> "Champion"
        level >= 15 -> "Elite"
        level >= 10 -> "Athlete"
        level >= 6 -> "Challenger"
        level >= 3 -> "Trainee"
        else -> "Rookie"
    }
}

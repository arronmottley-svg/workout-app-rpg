package com.arron.workoutrpg.data

import androidx.room.Entity
import androidx.room.PrimaryKey

/** The one player on this phone. Always stored with id = 1. */
@Entity(tableName = "player")
data class PlayerEntity(
    @PrimaryKey val id: Int = 1,
    val name: String,
    val goal: String,
    val totalXp: Int = 0,
    val createdAt: Long = System.currentTimeMillis(),
)

/** One finished workout. */
@Entity(tableName = "workout_log")
data class WorkoutLogEntity(
    @PrimaryKey(autoGenerate = true) val id: Long = 0,
    val workoutId: String,
    val workoutName: String,
    val goal: String,
    val exercisesDone: Int,
    val exercisesTotal: Int,
    val minutes: Int,
    val xpEarned: Int,
    val completedAt: Long = System.currentTimeMillis(),
)

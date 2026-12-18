package com.arron.workoutrpg.data

import androidx.room.Dao
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Transaction
import kotlinx.coroutines.flow.Flow

@Dao
interface GameDao {
    @Query("SELECT * FROM player WHERE id = 1")
    fun observePlayer(): Flow<PlayerEntity?>

    @Query("SELECT * FROM player WHERE id = 1")
    suspend fun getPlayer(): PlayerEntity?

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsertPlayer(player: PlayerEntity)

    @Query("UPDATE player SET goal = :goal WHERE id = 1")
    suspend fun setGoal(goal: String)

    @Query("UPDATE player SET totalXp = totalXp + :xp WHERE id = 1")
    suspend fun addXp(xp: Int)

    @Insert
    suspend fun insertLog(log: WorkoutLogEntity)

    @Query("SELECT * FROM workout_log ORDER BY completedAt DESC")
    fun observeLogs(): Flow<List<WorkoutLogEntity>>

    /** Saves the workout and adds its XP in one step, so they never get out of sync. */
    @Transaction
    suspend fun recordWorkout(log: WorkoutLogEntity) {
        insertLog(log)
        addXp(log.xpEarned)
    }
}

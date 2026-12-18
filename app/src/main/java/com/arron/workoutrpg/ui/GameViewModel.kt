package com.arron.workoutrpg.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.arron.workoutrpg.data.GameDatabase
import com.arron.workoutrpg.data.PlayerEntity
import com.arron.workoutrpg.data.WorkoutLogEntity
import com.arron.workoutrpg.game.Goal
import com.arron.workoutrpg.game.Leveling
import com.arron.workoutrpg.game.Workout
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch

/** Which screen is showing (once the player has signed up). */
sealed interface Screen {
    data object Home : Screen
    data class DoWorkout(val workoutId: String) : Screen
    data class Result(
        val workoutName: String,
        val xpEarned: Int,
        val oldLevel: Int,
        val newLevel: Int,
    ) : Screen
}

data class GameState(
    val loading: Boolean = true,
    val player: PlayerEntity? = null,
    val logs: List<WorkoutLogEntity> = emptyList(),
)

class GameViewModel(app: Application) : AndroidViewModel(app) {
    private val dao = GameDatabase.get(app).gameDao()

    val state: StateFlow<GameState> =
        combine(dao.observePlayer(), dao.observeLogs()) { player, logs ->
            GameState(loading = false, player = player, logs = logs)
        }.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), GameState())

    private val _screen = MutableStateFlow<Screen>(Screen.Home)
    val screen: StateFlow<Screen> = _screen.asStateFlow()

    fun signUp(name: String, goal: Goal) {
        viewModelScope.launch {
            dao.upsertPlayer(PlayerEntity(name = name.trim().ifEmpty { "Hero" }, goal = goal.name))
            _screen.value = Screen.Home
        }
    }

    fun changeGoal(goal: Goal) {
        viewModelScope.launch { dao.setGoal(goal.name) }
    }

    fun startWorkout(workout: Workout) {
        _screen.value = Screen.DoWorkout(workout.id)
    }

    fun goHome() {
        _screen.value = Screen.Home
    }

    fun finishWorkout(workout: Workout, exercisesDone: Int) {
        viewModelScope.launch {
            val before = dao.getPlayer()?.totalXp ?: 0
            val xp = Leveling.xpForWorkout(exercisesDone, workout.exercises.size)
            dao.recordWorkout(
                WorkoutLogEntity(
                    workoutId = workout.id,
                    workoutName = workout.name,
                    goal = workout.goal.name,
                    exercisesDone = exercisesDone,
                    exercisesTotal = workout.exercises.size,
                    minutes = workout.minutes,
                    xpEarned = xp,
                ),
            )
            _screen.value = Screen.Result(
                workoutName = workout.name,
                xpEarned = xp,
                oldLevel = Leveling.levelFor(before),
                newLevel = Leveling.levelFor(before + xp),
            )
        }
    }
}

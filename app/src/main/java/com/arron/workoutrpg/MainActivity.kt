package com.arron.workoutrpg

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Surface
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewmodel.compose.viewModel
import com.arron.workoutrpg.game.Goal
import com.arron.workoutrpg.game.WorkoutLibrary
import com.arron.workoutrpg.ui.GameViewModel
import com.arron.workoutrpg.ui.Screen
import com.arron.workoutrpg.ui.screens.HomeScreen
import com.arron.workoutrpg.ui.screens.ResultScreen
import com.arron.workoutrpg.ui.screens.SignUpScreen
import com.arron.workoutrpg.ui.screens.WorkoutScreen
import com.arron.workoutrpg.ui.theme.WorkoutRpgTheme

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContent {
            WorkoutRpgTheme {
                Surface(modifier = Modifier.fillMaxSize()) {
                    App()
                }
            }
        }
    }
}

@Composable
private fun App(vm: GameViewModel = viewModel()) {
    val state by vm.state.collectAsStateWithLifecycle()
    val screen by vm.screen.collectAsStateWithLifecycle()
    val player = state.player

    when {
        state.loading -> Box(Modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
            CircularProgressIndicator()
        }
        player == null -> SignUpScreen(onStart = vm::signUp)
        else -> {
            val goal = Goal.fromName(player.goal)
            when (val s = screen) {
                Screen.Home -> HomeScreen(
                    player = player,
                    goal = goal,
                    logs = state.logs,
                    onStartWorkout = vm::startWorkout,
                    onChangeGoal = vm::changeGoal,
                )
                is Screen.DoWorkout -> {
                    val workout = WorkoutLibrary.byId(s.workoutId)
                    if (workout == null) {
                        LaunchedEffect(s) { vm.goHome() }
                    } else {
                        BackHandler { vm.goHome() }
                        WorkoutScreen(
                            workout = workout,
                            onBack = vm::goHome,
                            onFinish = { done -> vm.finishWorkout(workout, done) },
                        )
                    }
                }
                is Screen.Result -> {
                    BackHandler { vm.goHome() }
                    ResultScreen(result = s, totalXp = player.totalXp, onDone = vm::goHome)
                }
            }
        }
    }
}

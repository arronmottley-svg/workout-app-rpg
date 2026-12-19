package com.arron.workoutrpg.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedCard
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.arron.workoutrpg.data.PlayerEntity
import com.arron.workoutrpg.data.WorkoutLogEntity
import com.arron.workoutrpg.game.Goal
import com.arron.workoutrpg.game.Workout
import com.arron.workoutrpg.game.WorkoutLibrary
import java.time.Instant
import java.time.ZoneId
import java.time.format.DateTimeFormatter

@Composable
fun HomeScreen(
    player: PlayerEntity,
    goal: Goal,
    logs: List<WorkoutLogEntity>,
    onStartWorkout: (Workout) -> Unit,
    onChangeGoal: (Goal) -> Unit,
) {
    var showGoalPicker by rememberSaveable { mutableStateOf(false) }
    val doneForGoal = logs.count { it.goal == goal.name }
    val suggested = WorkoutLibrary.suggested(goal, doneForGoal)
    val others = WorkoutLibrary.forGoal(goal).filter { it.id != suggested.id }

    LazyColumn(
        modifier = Modifier.fillMaxSize().safeDrawingPadding(),
        contentPadding = PaddingValues(16.dp),
        verticalArrangement = Arrangement.spacedBy(12.dp),
    ) {
        item {
            Text("Hi, ${player.name}!", fontSize = 24.sp, fontWeight = FontWeight.Black)
        }
        item { LevelCard(totalXp = player.totalXp) }
        item {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(
                    "Goal: ${goal.emoji} ${goal.title}",
                    style = MaterialTheme.typography.titleMedium,
                    modifier = Modifier.weight(1f),
                )
                TextButton(onClick = { showGoalPicker = true }) { Text("Change") }
            }
        }
        item { StatsRow(logs) }
        item { SectionTitle("Today's quest") }
        item { QuestCard(suggested, onStart = { onStartWorkout(suggested) }) }
        item { SectionTitle("Other ${goal.title.lowercase()} workouts") }
        items(others, key = { it.id }) { w ->
            WorkoutRow(w, onClick = { onStartWorkout(w) })
        }
        item { SectionTitle("Recent workouts") }
        if (logs.isEmpty()) {
            item {
                Text(
                    "No workouts yet. Finish your first quest to earn XP!",
                    style = MaterialTheme.typography.bodyMedium,
                    color = MaterialTheme.colorScheme.onSurfaceVariant,
                )
            }
        } else {
            items(logs.take(10), key = { it.id }) { log -> LogRow(log) }
        }
    }

    if (showGoalPicker) {
        AlertDialog(
            onDismissRequest = { showGoalPicker = false },
            title = { Text("Change goal") },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Goal.entries.forEach { g ->
                        GoalOption(goal = g, selected = g == goal, onClick = {
                            onChangeGoal(g)
                            showGoalPicker = false
                        })
                    }
                }
            },
            confirmButton = {
                TextButton(onClick = { showGoalPicker = false }) { Text("Close") }
            },
        )
    }
}

@Composable
private fun SectionTitle(text: String) {
    Text(text, style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold, modifier = Modifier.padding(top = 8.dp))
}

@Composable
private fun StatsRow(logs: List<WorkoutLogEntity>) {
    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
        StatBox("Workouts", "${logs.size}", Modifier.weight(1f))
        StatBox("Minutes", "${logs.sumOf { it.minutes }}", Modifier.weight(1f))
        StatBox("Exercises", "${logs.sumOf { it.exercisesDone }}", Modifier.weight(1f))
    }
}

@Composable
private fun StatBox(label: String, value: String, modifier: Modifier = Modifier) {
    OutlinedCard(modifier) {
        Column(Modifier.fillMaxWidth().padding(12.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            Text(value, fontSize = 22.sp, fontWeight = FontWeight.Bold)
            Text(label, style = MaterialTheme.typography.bodySmall, textAlign = TextAlign.Center)
        }
    }
}

@Composable
private fun QuestCard(workout: Workout, onStart: () -> Unit) {
    Card(
        modifier = Modifier.fillMaxWidth(),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.secondaryContainer),
    ) {
        Column(Modifier.padding(horizontal = 14.dp, vertical = 12.dp), verticalArrangement = Arrangement.spacedBy(3.dp)) {
            Text(workout.name, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.Bold)
            Text(
                "${workout.exercises.size} exercises · about ${workout.minutes} min",
                style = MaterialTheme.typography.bodySmall,
            )
            workout.exercises.forEach { Text("• ${it.name}", style = MaterialTheme.typography.bodySmall) }
            Button(
                onClick = onStart,
                modifier = Modifier.fillMaxWidth().padding(top = 6.dp).height(40.dp),
                contentPadding = PaddingValues(0.dp),
            ) { Text("Start quest") }
        }
    }
}

@Composable
private fun WorkoutRow(workout: Workout, onClick: () -> Unit) {
    OutlinedCard(onClick = onClick, modifier = Modifier.fillMaxWidth()) {
        Row(Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text(workout.name, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
                Text("${workout.exercises.size} exercises · ${workout.minutes} min", style = MaterialTheme.typography.bodySmall)
            }
            Spacer(Modifier.width(8.dp))
            Text("Start", color = MaterialTheme.colorScheme.primary, fontWeight = FontWeight.Bold)
        }
    }
}

@Composable
private fun LogRow(log: WorkoutLogEntity) {
    val formatter = remember { DateTimeFormatter.ofPattern("EEE d MMM, HH:mm") }
    val whenText = remember(log.completedAt) {
        formatter.format(Instant.ofEpochMilli(log.completedAt).atZone(ZoneId.systemDefault()))
    }
    Row(Modifier.fillMaxWidth().padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(Goal.fromName(log.goal).emoji, fontSize = 24.sp)
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(log.workoutName, fontWeight = FontWeight.SemiBold)
            Text("$whenText · ${log.exercisesDone}/${log.exercisesTotal} done", style = MaterialTheme.typography.bodySmall)
        }
        Text("+${log.xpEarned} XP", color = MaterialTheme.colorScheme.primary, fontWeight = FontWeight.Bold)
    }
}

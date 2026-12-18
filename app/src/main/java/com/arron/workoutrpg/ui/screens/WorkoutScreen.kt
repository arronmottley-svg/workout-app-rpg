package com.arron.workoutrpg.ui.screens

import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material3.Button
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Checkbox
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.runtime.Composable
import androidx.compose.runtime.toMutableStateList
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.saveable.listSaver
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.arron.workoutrpg.game.Leveling
import com.arron.workoutrpg.game.Workout

@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun WorkoutScreen(
    workout: Workout,
    onBack: () -> Unit,
    onFinish: (exercisesDone: Int) -> Unit,
) {
    val checked = rememberSaveable(
        workout.id,
        saver = listSaver(save = { it.toList() }, restore = { it.toMutableStateList() }),
    ) { List(workout.exercises.size) { false }.toMutableStateList() }
    val done = checked.count { it }
    val xp = Leveling.xpForWorkout(done, workout.exercises.size)

    Scaffold(
        topBar = {
            TopAppBar(
                title = { Text(workout.name) },
                navigationIcon = {
                    IconButton(onClick = onBack) {
                        Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back")
                    }
                },
            )
        },
        bottomBar = {
            Column(
                Modifier.fillMaxWidth().navigationBarsPadding().padding(16.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text(
                    if (done == workout.exercises.size) "All done! +$xp XP (includes +${Leveling.FINISH_BONUS} finish bonus)"
                    else "+$xp XP so far · finish everything for a +${Leveling.FINISH_BONUS} bonus",
                    style = MaterialTheme.typography.bodyMedium,
                )
                Spacer(Modifier.height(8.dp))
                Button(
                    onClick = { onFinish(done) },
                    enabled = done > 0,
                    modifier = Modifier.fillMaxWidth().height(52.dp),
                ) { Text("Finish workout", fontSize = 16.sp) }
            }
        },
    ) { padding ->
        LazyColumn(
            modifier = Modifier.fillMaxSize().padding(padding),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            item {
                Text("Tick each exercise as you finish it.", style = MaterialTheme.typography.bodyLarge)
            }
            itemsIndexed(workout.exercises) { i, ex ->
                Card(
                    onClick = { checked[i] = !checked[i] },
                    modifier = Modifier.fillMaxWidth(),
                    colors = CardDefaults.cardColors(
                        containerColor = if (checked[i]) MaterialTheme.colorScheme.secondaryContainer
                        else MaterialTheme.colorScheme.surfaceVariant,
                    ),
                ) {
                    Row(Modifier.padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
                        Checkbox(checked = checked[i], onCheckedChange = { checked[i] = it })
                        Spacer(Modifier.width(8.dp))
                        Column(Modifier.weight(1f)) {
                            Text(ex.name, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
                            Text(ex.detail, style = MaterialTheme.typography.bodyMedium)
                        }
                        Text("+${Leveling.XP_PER_EXERCISE}", color = MaterialTheme.colorScheme.primary)
                    }
                }
            }
        }
    }
}

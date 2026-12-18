package com.arron.workoutrpg.ui.screens

import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.material3.Button
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.scale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.arron.workoutrpg.game.Leveling
import com.arron.workoutrpg.ui.Screen
import com.arron.workoutrpg.ui.theme.XpGold

/** Shown after a workout: XP earned, and a celebration if you levelled up. */
@Composable
fun ResultScreen(result: Screen.Result, totalXp: Int, onDone: () -> Unit) {
    val levelledUp = result.newLevel > result.oldLevel
    var popped by remember { mutableStateOf(false) }
    LaunchedEffect(Unit) { popped = true }
    val scale by animateFloatAsState(
        targetValue = if (popped) 1f else 0.3f,
        animationSpec = spring(dampingRatio = Spring.DampingRatioMediumBouncy),
        label = "pop",
    )

    Column(
        Modifier.fillMaxSize().safeDrawingPadding().padding(24.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(16.dp, Alignment.CenterVertically),
    ) {
        Text(if (levelledUp) "🏆" else "⭐", fontSize = 96.sp, modifier = Modifier.scale(scale))
        Text(
            if (levelledUp) "LEVEL UP!" else "Quest complete!",
            fontSize = 34.sp,
            fontWeight = FontWeight.Black,
            color = if (levelledUp) XpGold else MaterialTheme.colorScheme.primary,
        )
        if (levelledUp) {
            Text(
                "You reached level ${result.newLevel}: ${Leveling.rankFor(result.newLevel)}",
                style = MaterialTheme.typography.titleMedium,
                textAlign = TextAlign.Center,
            )
        }
        Text(result.workoutName, style = MaterialTheme.typography.titleMedium)
        Text("+${result.xpEarned} XP", fontSize = 40.sp, fontWeight = FontWeight.Bold, color = XpGold)
        LevelCard(totalXp = totalXp)
        Button(onClick = onDone, modifier = Modifier.fillMaxWidth().height(52.dp)) {
            Text("Back to home", fontSize = 16.sp)
        }
    }
}

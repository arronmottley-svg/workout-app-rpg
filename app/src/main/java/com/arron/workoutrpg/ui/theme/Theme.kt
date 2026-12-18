package com.arron.workoutrpg.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.ui.graphics.Color

val XpGold = Color(0xFFFFB300)

private val Light = lightColorScheme(
    primary = Color(0xFF5B3CC4),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFE6DEFF),
    onPrimaryContainer = Color(0xFF1B0063),
    secondary = Color(0xFF00897B),
    secondaryContainer = Color(0xFFB2DFDB),
    tertiary = XpGold,
)

private val Dark = darkColorScheme(
    primary = Color(0xFFC9BEFF),
    onPrimary = Color(0xFF2E1A87),
    primaryContainer = Color(0xFF4428A8),
    onPrimaryContainer = Color(0xFFE6DEFF),
    secondary = Color(0xFF80CBC4),
    secondaryContainer = Color(0xFF00504A),
    tertiary = XpGold,
)

@Composable
fun WorkoutRpgTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = if (isSystemInDarkTheme()) Dark else Light,
        content = content,
    )
}

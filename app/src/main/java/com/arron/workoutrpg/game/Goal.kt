package com.arron.workoutrpg.game

/** The three training goals a player can choose. */
enum class Goal(val title: String, val tagline: String, val emoji: String) {
    CARDIO("Cardio", "Build stamina and run further", "🏃"),
    WEIGHT_LOSS("Weight loss", "Burn calories and get leaner", "🔥"),
    STRENGTH("Strength", "Lift heavier and build muscle", "💪");

    companion object {
        fun fromName(name: String?): Goal = entries.firstOrNull { it.name == name } ?: CARDIO
    }
}

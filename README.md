# Workout RPG

An Android gym app where every workout earns XP and you level up as you get fitter.

## What's in stage 1

- **Sign up**: pick a hero name and a goal (Cardio, Weight loss or Strength).
- **Today's quest**: a suggested workout for your goal, rotating each time you train.
- **Workout logging**: tick off exercises as you do them.
- **XP and levels**: +10 XP per exercise, +50 bonus for finishing the whole workout.
  Level 2 needs 100 XP, level 3 needs 300, level 4 needs 600, and so on.
  Ranks go Rookie → Trainee → Challenger → Athlete → Elite → Champion → Legend.
- **History and stats**: recent workouts, total minutes and exercises.
- Change your goal any time from the home screen.

Everything is saved on the phone (no account or internet needed yet).

## How to try it on your Android phone

Every time code is pushed, GitHub builds the app automatically.

1. Open the repository on GitHub and click the **Actions** tab.
2. Click the newest **Build app** run with a green tick.
3. Scroll to **Artifacts** and download **workout-rpg-apk** (it's a zip).
4. Unzip it on your phone to get `app-debug.apk`, then tap it to install.
   Android will ask you to allow installing from this source (your browser or Files app); say yes.

## Where things live (for the curious)

- `app/src/main/java/com/arron/workoutrpg/game/` — the rules: goals, workouts, XP and levels.
- `app/src/main/java/com/arron/workoutrpg/ui/screens/` — each screen you see.
- `app/src/main/java/com/arron/workoutrpg/data/` — saving progress on the phone (Room database).

Built with Kotlin and Jetpack Compose.

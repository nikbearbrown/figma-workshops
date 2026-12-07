# Worked example: Game UI

**Starter.** Pause menu mockup spec: Resume, Settings, Quit. Keyboard action starts on Resume, Escape returns to the game, and Quit asks for confirmation. No engine is required for the manual route.

**One possible result, not a live run.** Menu: Resume → Settings → Quit. Quit opens a confirm/cancel overlay; Cancel returns focus to Quit. Escape from the main menu resumes. Treat these as intended states unless actually run.

**Test before keeping it.** Cancel returns to the menu and Escape resumes; a canvas walk is not proof of engine behavior.

**Save.** Annotated frame plus a path check, with engine status explicitly marked run or not run.

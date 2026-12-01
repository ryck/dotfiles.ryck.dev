# Grey suggestions, accepted with the right arrow
Output public/features/suggestions.mp4

Source tapes/_settings.tape
Set FontSize 18
Set Width 800
Set Height 300
Source tapes/_start.tape

Type@1ms " cd ~/Projects/Repos/weather-app; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "git c"
Sleep 1.5s
Screenshot public/features/suggestions.png
Right
Sleep 1.5s
Ctrl+U
Sleep 500ms
Type "pnpm t"
Sleep 1.5s
Right
Sleep 2s

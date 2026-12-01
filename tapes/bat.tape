# A file with syntax highlighting
Output public/features/bat.mp4

Source tapes/_settings.tape
Set FontSize 20
Set Width 1000
Set Height 600
Source tapes/_start.tape

Type@1ms " cd ~/Projects/Repos/weather-app; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "cat src/forecast.js"
Sleep 500ms
Enter
Sleep 2.5s
Screenshot public/features/bat.png
Sleep 1s

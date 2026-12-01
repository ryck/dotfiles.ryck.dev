# Listing files with icons, then as a tree
Output public/features/eza.mp4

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

Type "ls"
Sleep 500ms
Enter
Sleep 2s
Type "lt"
Sleep 500ms
Enter
Sleep 2.5s
Screenshot public/features/eza.png
Sleep 1s

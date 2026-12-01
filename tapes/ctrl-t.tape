# Picking a file with fzf
Output public/features/ctrl-t.mp4

Source tapes/_settings.tape
Set FontSize 20
Set Width 900
Set Height 420
Source tapes/_start.tape

Type@1ms " cd ~/Projects/Repos/weather-app; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "cat "
Sleep 500ms
Ctrl+T
Sleep 1.5s
Screenshot public/features/ctrl-t.png
Type "fore"
Sleep 1.2s
Enter
Sleep 2s

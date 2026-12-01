# Live processor and memory graphs
Output public/features/btop.mp4

Source tapes/_settings.tape
Set FontSize 14
Set Width 1000
Set Height 600
Source tapes/_start.tape

Type@1ms " cd ~/Projects/Repos/weather-app; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "top"
Sleep 500ms
Enter
Sleep 8s
Screenshot public/features/btop.png
Sleep 1s

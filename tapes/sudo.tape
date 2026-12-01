# Esc twice adds sudo to the front
Output public/features/sudo.mp4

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

Type "mkdir /opt/tools"
Sleep 1.2s
Escape
Sleep 100ms
Escape
Sleep 1.5s
Screenshot public/features/sudo.png
Sleep 1s

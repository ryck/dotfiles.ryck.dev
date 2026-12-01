# Closing quotes and brackets appearing on their own
Output public/features/autopair.mp4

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

Type `echo "hello (world`
Sleep 2s
Screenshot public/features/autopair.png
Ctrl+U
Ctrl+K
Sleep 500ms
Type "echo [1, 2"
Sleep 2s

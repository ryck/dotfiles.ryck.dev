# The prompt: git changes, a red arrow after a failure, the time taken
Output public/features/prompt.mp4

Source tapes/_settings.tape
Set FontSize 22
Set Width 1200
Set Height 440
Source tapes/_start.tape

Type@1ms " cd ~/Projects/Repos/weather-app; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "git switch -c new-idea"
Sleep 500ms
Enter
Sleep 2s
Type "sleep 3 && false"
Sleep 500ms
Enter
Sleep 5s
Screenshot public/features/prompt.png
Sleep 1s

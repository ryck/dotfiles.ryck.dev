# Suspending vim and returning to it with the same key. Without its status line, which shows the sandbox path
Output public/features/ctrl-z.mp4

Source tapes/_settings.tape
Set FontSize 18
Set Width 800
Set Height 300
Source tapes/_start.tape

Type@1ms " export VIMINIT='source ~/.vimrc | set laststatus=0'"
Enter
Sleep 1s
Type@1ms " cd ~/Projects/Repos/weather-app; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "vim README.md"
Sleep 500ms
Enter
Sleep 1.5s
Ctrl+Z
Sleep 2s
Screenshot public/features/ctrl-z.png
Ctrl+Z
Sleep 2s

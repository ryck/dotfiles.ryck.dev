# Splitting a terminal into panes. Started first, as its status bar shows the Mac's name
Output public/features/tmux.mp4

Source tapes/_settings.tape
Set FontSize 14
Set Width 1200
Set Height 600
Source tapes/_start.tape

Type@1ms " command tmux new-session -d -s main -c ~/Projects/Repos/weather-app; sleep 2; command tmux set -g status-right ''"
Enter
Sleep 6s
Type@1ms " cd ~/Projects/Repos/weather-app; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "tmux"
Sleep 500ms
Enter
Sleep 2.5s
Type "lt src"
Sleep 500ms
Enter
Sleep 1.5s
Ctrl+A
Ctrl+V
Sleep 2s
Type "git s"
Sleep 500ms
Enter
Sleep 1.5s
Ctrl+A
Ctrl+H
Sleep 2s
Type "git l"
Sleep 500ms
Enter
Sleep 2s
Screenshot public/features/tmux.png
Sleep 1s

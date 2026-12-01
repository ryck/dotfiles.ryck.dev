# How long the shell takes to start, warm: the first start after a while is slower
Output public/features/startup.mp4

Source tapes/_settings.tape
Set FontSize 22
Set Width 800
Set Height 420
Source tapes/_start.tape

Type@1ms " repeat 3 zsh -i -c exit"
Enter
Sleep 6s
Type@1ms " cd ~; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "time zsh -i -c exit"
Sleep 500ms
Enter
Sleep 3s
Screenshot public/features/startup.png
Sleep 1s

# Creating a folder and entering it
Output public/features/mkd.mp4

Source tapes/_settings.tape
Set FontSize 20
Set Width 1000
Set Height 600
Source tapes/_start.tape

Type@1ms " cd ~/Projects/Repos; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "mkd holiday-plans"
Sleep 500ms
Enter
Sleep 2.5s
Screenshot public/features/mkd.png
Sleep 1s

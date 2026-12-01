# Generating a .gitignore for Node
Output public/features/gitignore.mp4

Source tapes/_settings.tape
Set FontSize 18
Set Width 800
Set Height 420
Source tapes/_start.tape

Type@1ms " cd ~/Projects/Playground/shop; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "gi node > .gitignore"
Sleep 500ms
Enter
Sleep 3s
Type "head -8 .gitignore"
Sleep 500ms
Enter
Sleep 2.5s
Screenshot public/features/gitignore.png
Sleep 1s

# Unpacking an archive and listing what was inside
Output public/features/extract.mp4

Source tapes/_settings.tape
Set FontSize 20
Set Width 1000
Set Height 600
Source tapes/_start.tape

Type@1ms " cd ~/Downloads; clear"
Enter
Sleep 1s
Show
Sleep 1s

Type "extract road-trip.tar.gz"
Sleep 500ms
Enter
Sleep 2s
Type "lt road-trip"
Sleep 500ms
Enter
Sleep 2.5s
Screenshot public/features/extract.png
Sleep 1s

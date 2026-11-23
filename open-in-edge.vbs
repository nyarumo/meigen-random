Option Explicit
Dim sh, fso, http, root, edge, python, url, html, ready, i, cmd
Set sh = CreateObject("WScript.Shell")
Set fso = CreateObject("Scripting.FileSystemObject")

root = fso.GetParentFolderName(WScript.ScriptFullName)
html = root & "\index.html"
url = "http://127.0.0.1:8765/"

edge = "C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
If Not fso.FileExists(edge) Then
  edge = "C:\Program Files\Microsoft\Edge\Application\msedge.exe"
End If

python = ""
If fso.FileExists("C:\Users\motoo\AppData\Local\Programs\Python\Python312\python.exe") Then
  python = "C:\Users\motoo\AppData\Local\Programs\Python\Python312\python.exe"
ElseIf fso.FileExists("C:\Users\motoo\AppData\Local\Programs\Python\Python311\python.exe") Then
  python = "C:\Users\motoo\AppData\Local\Programs\Python\Python311\python.exe"
End If

Function IsUp()
  On Error Resume Next
  Set http = CreateObject("MSXML2.XMLHTTP")
  http.Open "GET", url, False
  http.setRequestHeader "Cache-Control", "no-cache"
  http.Send
  If Err.Number = 0 Then
    If http.Status = 200 Then
      IsUp = True
      Exit Function
    End If
  End If
  Err.Clear
  IsUp = False
End Function

ready = IsUp()
If Not ready Then
  sh.CurrentDirectory = root
  If python <> "" Then
    sh.Run """" & python & """ -m http.server 8765", 0, False
  Else
    cmd = "powershell.exe -NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File """ & root & "\serve-local.ps1"""
    sh.Run cmd, 0, False
  End If
  For i = 1 To 25
    WScript.Sleep 200
    If IsUp() Then
      ready = True
      Exit For
    End If
  Next
End If

If ready Then
  sh.Run """" & edge & """ --app=" & url, 1, False
Else
  sh.Run """" & edge & """ """ & html & """", 1, False
End If

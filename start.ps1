$env:AGENT_TOKEN = [guid]::NewGuid().ToString("N")
$r = $PSScriptRoot
Start-Process powershell -WorkingDirectory "$r\local-backend" -ArgumentList "-NoExit","-Command","npm.cmd run dev"
Start-Process powershell -WorkingDirectory "$r\monitoring-agent" -ArgumentList "-NoExit","-Command",".\.venv\Scripts\python.exe main.py"
Start-Process powershell -WorkingDirectory "$r\frontend" -ArgumentList "-NoExit","-Command","npm.cmd run dev"
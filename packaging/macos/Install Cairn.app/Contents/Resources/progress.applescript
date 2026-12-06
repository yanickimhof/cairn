-- Shows the system's native progress window while install.sh runs in the background,
-- by reading the step lines ("==> ...") it writes to a log file. No Terminal window opens.
-- Arguments: 1) path to the install log, 2) the process id of the running installer.

on run argv
	set logPath to item 1 of argv
	set theLog to POSIX file logPath
	set shellPID to item 2 of argv as text

	set progress total steps to 8
	set progress completed steps to 0
	set progress description to "Installing Cairn"
	set progress additional description to "Starting…"

	set lastLine to "Starting…"
	set isError to false

	repeat
		set stillRunning to my isRunning(shellPID)
		set logText to my readLog(theLog)

		if logText contains "Error:" then set isError to true

		set lastStep to my lastStepLine(logText)
		if lastStep is not "" then set lastLine to lastStep

		set n to my countSteps(logText)
		if n > 8 then set n to 8
		set progress completed steps to n
		set progress additional description to lastLine

		if not stillRunning then exit repeat
		delay 0.4
	end repeat

	set progress completed steps to 8
	if isError then
		set progress additional description to "The installation stopped."
		return "1"
	else
		set progress additional description to "Done."
		delay 0.6
		return "0"
	end if
end run

on isRunning(pid)
	try
		do shell script "kill -0 " & pid
		return true
	on error
		return false
	end try
end isRunning

on readLog(theLog)
	try
		return (read theLog as «class utf8»)
	on error
		return ""
	end try
end readLog

on lastStepLine(logText)
	set result to ""
	if logText contains "==>" then
		set saveTID to AppleScript's text item delimiters
		set AppleScript's text item delimiters to linefeed
		set theLines to text items of logText
		set AppleScript's text item delimiters to saveTID
		repeat with aLine in theLines
			set aLine to aLine as text
			if aLine contains "==>" then
				set result to my trimArrow(aLine)
			end if
		end repeat
	end if
	return result
end lastStepLine

on trimArrow(s)
	if s starts with "==> " then
		return text 5 thru -1 of s
	else
		return s
	end if
end trimArrow

on countSteps(logText)
	set saveTID to AppleScript's text item delimiters
	set AppleScript's text item delimiters to "==>"
	set n to (count of text items of logText) - 1
	set AppleScript's text item delimiters to saveTID
	if n < 0 then set n to 0
	return n
end countSteps

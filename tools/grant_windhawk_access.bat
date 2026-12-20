@echo off
echo ========================================================
echo  Granting Windhawk Access for Theme Customization
echo ========================================================
echo.

icacls "C:\ProgramData\Windhawk" /grant "Steklish:(OI)(CI)F" /T
powershell -NoProfile -Command "$acl = Get-Acl 'HKLM:\Software\Windhawk'; $rule = New-Object System.Security.AccessControl.RegistryAccessRule('Steklish','FullControl','ContainerInherit,ObjectInherit','None','Allow'); $acl.AddAccessRule($rule); Set-Acl 'HKLM:\Software\Windhawk' $acl"

echo SUCCESS > "d:\Duty\walpappers\scratch\permissions_granted.flag"
echo.
echo ========================================================
echo  Permissions granted successfully!
echo  You can close this window now.
echo ========================================================
pause

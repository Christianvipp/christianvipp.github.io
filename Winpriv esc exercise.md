>Insecure Service permission

![[Pasted image 20230717200915.png]]
cool we can see `user` has permission over this service

![[Pasted image 20230717201419.png]]
next query this service and we can see some info about this service.

![[Pasted image 20230717201525.png]]
then reconfigure the service path and direct it to our reverse shell payload. fire ncat listener and then start the service with `net start daclsvc`. 

![[Pasted image 20230717201819.png]]
check back ncat listener and boom got a reverse shell as `nt authority\system`.



>Unquoted Service Path 

![[Pasted image 20230717205544.png]]
using winpeas.exe to check for juicy info, got an unquoted service path.

![[Pasted image 20230717205637.png]]
query the service, and there we got the PATH `C:\Program Files\Unquoted Path Service\Common Files\unquotedpathservice.exe`.

![[Pasted image 20230717205820.png]]
copy the reverse shell payload exe file to the PATH of the unquoted service path. fire up ncat listener.

![[Pasted image 20230717210014.png]]
start the service using `net start unquotedsvc` and boom got shell as system.


 > Weak Registry Persmissions 

![[Pasted image 20230718140251.png]]
checking for weak reg key as we can see `regsvc` service has the `RW NT AUTHORITY\INTERACTIVE` for user `user`. let's escalate using this.

![[Pasted image 20230718140645.png]]
next we query the registry key to know the PATH, 

![[Pasted image 20230718140926.png]]
then we Overwrite the ImagePath registry key to point to the reverse.exe executable that was created. fire up ncat listener.

![[Pasted image 20230718141034.png]]
start the service and check back ncat listener, got shell as `nt authority\system`



>Insecure Service Executables

![[Pasted image 20230718144042.png]]
found a service exec using winpeas.exe

![[Pasted image 20230718193148.png]]
next query the service `filepermsvc`. and we can see the PATH to the exe file.

![[Pasted image 20230718193308.png]]
replace the service exe file with our reverse shell payload. fire up ncat listener 

![[Pasted image 20230718193423.png]]
start d service and boom got a reverse shell as `nt authority\system`.


>Registry - AutoRuns

![[Pasted image 20230719150441.png]]
first query the auto registry.

![[Pasted image 20230719150612.png]]
using access check to see the permissions for the registry path, we can see we have full access to the registry file.

![[Pasted image 20230719151150.png]]
replace the program.exe file with our reverse shell exe payload. fireup ncat listener and wait for a reboot to trigger the shell.

![[Pasted image 20230719151545.png]]
restart rdp and boom, triggered the payload and got shell as `win-qba94kb3iof\admin `.


>Registry - AlwaysInstallElevated

![[Pasted image 20230719152736.png]]
first query the registry for alwaysinstalledelevated and we can see both keys are set to `1 (0x1)`.

![[Pasted image 20230719152918.png]]
generate a microsoft installer reverse shell payload with msfvenom and send to the target.

![[Pasted image 20230719153151.png]]
fire ncat listener and install the payload to trigger the shell. boom we got shell as `nt authority\system`.


>Password Saved Creds

![[Pasted image 20230723191113.png]]
first run `cmdkey /list` we can see the stored admin cred.

![[Pasted image 20230723191527.png]]
ran tthe `runas` command and for a reason, the shell did not work, let's run the `C:\PrivEsc\savecred.bat`  file.



>Passwords - Security Account Manager (SAM)

![[Pasted image 20230723190825.png]]
first tried to copy the file to our attacking machine, got a blocked access priv

![[Pasted image 20230723195722.png]]
auth to our smb server and we are able to copy file froma and to the target.

![[Pasted image 20230723200453.png]]
cool we copied the `SAM & SYSTEM` files from the target to our attacking machine.

```python
┌──(n16hth4wk㉿n16hth4wk-sec)-[~/Documents/THM/Privesc/Windows]
└─$ python ~/Documents/Tools/creddump7/pwdump.py 
usage: /home/n16hth4wk/Documents/Tools/creddump7/pwdump.py <system hive> <SAM hive>

┌──(n16hth4wk㉿n16hth4wk-sec)-[~/Documents/THM/Privesc/Windows]
└─$ python ~/Documents/Tools/creddump7/pwdump.py  SYSTEM SAM > hash.txt

┌──(n16hth4wk㉿n16hth4wk-sec)-[~/Documents/THM/Privesc/Windows]
└─$ cat hash.txt                                 
Administrator:500:aad3b435b51404eeaad3b435b51404ee:fc525c9683e8fe067095ba2ddc971889:::
Guest:501:aad3b435b51404eeaad3b435b51404ee:31d6cfe0d16ae931b73c59d7e0c089c0:::
DefaultAccount:503:aad3b435b51404eeaad3b435b51404ee:31d6cfe0d16ae931b73c59d7e0c089c0:::
WDAGUtilityAccount:504:aad3b435b51404eeaad3b435b51404ee:6ebaa6d5e6e601996eefe4b6048834c2:::
user:1000:aad3b435b51404eeaad3b435b51404ee:91ef1073f6ae95f5ea6ace91c09a963a:::
admin:1001:aad3b435b51404eeaad3b435b51404ee:a9fdfa038c4b75ebc76dc855dd74f0da:::
```
cool we can see the hashes. let's crack them.

![[Pasted image 20230723200833.png]]
cool we cracked 3 passwords successfully.
```
a9fdfa038c4b75ebc76dc855dd74f0da:password123 (admin)               
31d6cfe0d16ae931b73c59d7e0c089c0: (DefaultAccount)                         
91ef1073f6ae95f5ea6ace91c09a963a:password321 (user)  
fc525c9683e8fe067095ba2ddc971889:Passw0rd! (Administrator)
```
there we have the passwords


> Passwords - Passing the Hash

![[Pasted image 20230723204145.png]]
login using `evil-winrm`


>Scheduled Tasks

![[Pasted image 20230723211052.png]]
first check the content of the task, we can see it is running a task to clean all log files in gthe `\devtools\` dir. let's check the permission 

![[Pasted image 20230723211230.png]]
cool we have read, write access to the file, let's add our reverse shell powershell payload to the task.

![[Pasted image 20230723213242.png]]
used a based64 powershell revershell payload and wait for 1min boom got reverse shell as `NT authority\system`.




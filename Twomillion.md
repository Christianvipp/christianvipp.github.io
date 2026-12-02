Rust scan to find open ports 
![[Twomillion/2024-01-06_08-57.png]]

Nmap scan to identify services and versions on the found ports.

![[2024-01-06_11-29.png]]

Adding the hostname to the hosts file![[2024-01-06_11-31.png]]

Visting webite hosted on port 80.

![[2024-01-06_11-32.png]]

there is a mock type of hackthebox site the way it looked like in 2017

After fuzzing, we got couple directories and endpoints back.

In /register, we cant create an account if we dont have an invite code, in /invite we dont have a invite code so technically stuck. inspecting the source shows a javascript.![[2024-01-06_12-44.png]]

..........................

navigate to the /js/inviteapi.min.js and we have a minified code, we can use any online javascript beautifier to format it.
![[2024-01-06_12-50.png]]

will make a request to the endpoint  /api/v1/invite/how/to/generate

![[2024-01-06_12-52.png]]

we have the json format body response and seems like the data is been encrypted and we need to decrpyt, you can usecyberchef or dcodefr to decrypt since it shows in the json response it is rot13, i will use dcode fr

![[2024-01-06_13-00.png]]

we see the decrypted message, we would make a request to the /api/v1/invite/generate endpoint.

![[2024-01-06_13-02.png]]

we get the response back and we get the code data and seems to be encoded (not encrypted). we can go ahead and identify which encoding format was used and decode it.

![[2024-01-06_13-04.png]]

Appears to be base64 and it is an invite code, we can go ahead and use it to register an account. navigate to /invite, use the code and signup. 

After we would get redirected to /register.![[2024-01-06_13-08.png]]

then redirected to /login

![[2024-01-06_13-10.png]]

then to /home 

![[2024-01-06_13-11.png]]

After skimming through the site, In the lab section, only the access links works which leads to /home/access. Clicking on connection pack or regenerate will both attempt to download a .ovpn file just like in htb but doesn't work.

Let's keep testing the api endpoints as that the only option now.

Making a request to /api gives version info.![[2024-01-06_19-15.png]]

let's also make a GET request to that endpoint.

![[2024-01-06_19-18.png]]

we have information back and it does some checks to see if the user is admin, generate a type of .ovpn file. we will also request that endpoint and try to enumerate admin api

requesting /api/v1/admin/auth gives false message ![[2024-01-06_19-31.png]]

requesting a the /api/v1/admin/vpn/generate returns 405 (method not allowed) change to POST and we have 401 (unathorized). 

Let's make a POST Request to /api/v1/admin/settings/update, same error(405). we could try another HTTP verb (PUT) to the endpoint. ![[2024-01-06_19-34.png]]

A response came back but with an invalid content type error. we could mess with the headers and see if we could get anything back. 


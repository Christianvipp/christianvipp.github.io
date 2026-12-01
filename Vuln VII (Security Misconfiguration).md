Security misconfiguration depicts an implementation of **incorrect and poorly configured security controls** that put the security of the whole API at stake. Several factors can result in security misconfiguration, including improper/incomplete default configuration, publically accessible cloud storage, [Cross-Origin Resource Sharing (CORS)](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS), and error messages displayed with sensitive data. Intruders can take advantage of these misconfigurations to perform detailed reconnaissance and get unauthorised access to the system.

Security misconfigurations are usually detected by vulnerability scanners or auditing tools and thus can be curtailed at the initial level. API documentation, a list of endpoints, error logs etc., **must not be publically accessible** to ensure safety against security misconfigurations. Typically, companies deploy security controls like web application firewalls, which are not configured to block undesired requests and attacks.

### Impact 

Security misconfiguration can give intruders complete knowledge of API components. Firstly, it allows intruders to bypass security mechanisms. **Stack trace or other detailed errors** can provide the malicious actor access to confidential data and essential system details, further aiding the intruder in profiling the system and gaining entry.


### Practice 

![[Pasted image 20230403013428.png]]

-   What is the issue here? In case of an unsuccessful call, the server sends a complete stack trace in response, containing function names, controller and route information, file path etc. An attacker can use the information for profiling and preparing specific attacks on the environment.  
-   The solution to the issue is pretty simple. Bob will create an API endpoint `/apirule7/ping_s` that will carry out error handling and only share desired information with the user (as shown below).

![[Pasted image 20230403013630.png]]


### Mitigation 

-   Limit access to the administrative interfaces for authorised users and disable them for other users. 
-   Disable default usernames and passwords for public-facing devices (routers, Web Application Firewall etc.).
-   Disable directory listing and set proper permissions for every file and folder. 
-   Remove unnecessary pieces of code snippets, error logs etc. and turn off debugging while the code is in production.


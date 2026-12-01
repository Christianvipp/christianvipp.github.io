Injection attacks are probably among the oldest API/web-based attacks and are still being carried out by hackers on real-world applications. Injection flaws occur when user input is **not filtered and is directly processed by an API**; thus enabling the attacker to perform unintended API actions without authorisation. An injection may come from [Structure Query Language (SQL)](https://tryhackme.com/room/sqlinjectionlm), operating system (OS) commands, Extensible Markup Language (XML) etc. Nowadays, frameworks offer functionality to protect against this attack through automatic sanitisation of data; however, applications built in custom frameworks like core PHP are still susceptible to such attacks.


### Impact

Injection flaws may lead to **information disclosure, data loss, DoS, and complete account takeover**. The successful injection attacks may also cause the intruders to access the sensitive data or even create new functionality and perform remote code execution.


### Practice 

![[Pasted image 20230403014154.png]]

-   Bob immediately realised his mistake; he updated the API endpoint to `/apirule8/user/login_s` and used parameterised queries and built-in filters of Laravel to sanitise user input.
-   As a result, all malicious payloads on username and password parameters were effectively mitigated (as shown below)

![[Pasted image 20230403014216.png]]


### Mitigation

-   Ensure to use a well-known library for client-side input validation.
-   If a framework is not used, all client-provided data must be validated first and then filtered and sanitised. 
-   Add necessary security rules to the Web Application Firewall (WAF). Most of the time, injection flaws can be mitigated at the network level.
-   Make use of built-in filters in frameworks like Laravel, Code Ignitor etc., to validate and filter data.


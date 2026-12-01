
Lack of resources and rate limiting means that **APIs do not enforce any restriction on** the frequency of clients' requested resources or the files' size, which badly affects the API server performance and leads to the DoS (Denial of Service) or non-availability of service. Consider a scenario where an API limit is not enforced, thus allowing a user (usually an intruder) to upload several GB files simultaneously or make any number of requests per second. Such API endpoints will result in excessive resource utilisation in network, storage, compute etc.

Nowadays, attackers are using such attacks to **ensure the non-availability of service for an organisation**, thus tarnishing the brand reputation through increased downtime. A simple example is non-compliance with the Captcha system on the login form, allowing anyone to make numerous queries to the database through a small script written in Python.

### Impact

The attack primarily targets the **Availability** principles of security; however, it can tarnish the brand's reputation and cause financial loss.

### Practice

![[Pasted image 20230403003024.png]]

-   What is the issue here? Bob has not enabled any rate limiting in the endpoint. A malicious actor can write a small script and brute force the endpoint, sending many emails in a few seconds and using the company's recently purchased email marketing plan (financial loss).
-   Finally, Bob came up with an intelligent solution `(/apirule4/sendOTP_s)` and enabled rate limiting such that the user has to wait 2 minutes to request an OTP token again.

![[Pasted image 20230403003323.png]]

### Mitigation 
-   Ensure using a captcha to avoid requests from automated scripts and bots.
-   Ensure implementation of a limit, i.e., how often a client can call an API within a specified time and notify instantly when the limit is exceeded. 
-   Ensure to define the maximum data size on all parameters and payloads, i.e., max string length and max number of array elements.

Excessive data exposure occurs when applications tend to **disclose more than desired information** to the user through an API response. The application developers tend to expose all object properties (considering the generic implementations) without considering their sensitivity level. They leave the filtration task to the front-end developer before it is displayed to the user. Consequently, an attacker can intercept the response through the API and quickly extract the desired confidential data. The runtime detection tools or the general security scanning tools can give an alert on this kind of vulnerability. However, it cannot differentiate between legitimate data that is supposed to be returned or sensitive data.

### Impact 

A malicious actor can successfully sniff the traffic and easily access confidential data, including personal details, such as account numbers, phone numbers, access tokens and much more. Typically, APIs respond with sensitive tokens that can be later on used to make calls to other critical endpoints.

### Practice 

![[Pasted image 20230403002341.png]]

-   What is the issue here? The API is sending more data than desired. Instead of relying on a front-end engineer to filter out data, only relevant data must be sent from the database.
-   Bob realising his mistake, updated the endpoint and created a valid endpoint `/apirule3/comment_s/{id}` that returns only the necessary information to the developer (as shown below).

![[Pasted image 20230403002404.png]]

### Mitigation 

-   Never leave sensitive data filtration tasks to the front-end developer. 
-   Ensure time-to-time review of the response from the API to guarantee it returns only legitimate data and checks if it poses any security issue. 
-   Avoid using generic methods such as `to_string() and to_json()`. 
-   Use API endpoint testing through various test cases and verify through automated and manual tests if the API leaks additional data.

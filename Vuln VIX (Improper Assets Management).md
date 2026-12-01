Inappropriate Asset Management refers to a scenario where we have **two versions of an API available in our system**; let's name them APIv1 and APIv2. Everything is wholly switched to APIv2, but the previous version, APIv1, has not been deleted yet. Considering this, one might easily guess that the older version of the API, i.e., APIv1, doesn't have the updated or the latest security features. Plenty of other obsolete features of APIv1 make it possible to find vulnerable scenarios, which may lead to data leakage and server takeover via a shared database amongst API versions.

It is essentially about not properly tracking API endpoints. The potential reasons could be incomplete API documentation or absence of compliance with the [Software Development Life Cycle](https://tryhackme.com/room/securesdlc). A properly maintained, up-to-date API inventory and proper documentation are more critical than hardware-based security control for an organisation.


### Impact 

The older or the **unpatched API versions** can allow the intruders to get unauthorised access to confidential data or even complete control of the system.


### Practice

Consequently, it was found that old API calls like `apirule9/v1/user/login` return more information like balance, address etc., against the user (as shown below)

![[Pasted image 20230403014523.png]]

-   Bob being the developer of the endpoint, realised that he must immediately deactivate old and unused assets so that users can only access limited and desired information from the new endpoint `/apirul9/v2/user/login` (as shown below)

![[Pasted image 20230403014548.png]]


### Mitigation

-   Access to previously developed sensitive and deprecated API calls must be blocked at the network level.
-   APIs developed for R&D, QA, production etc., must be segregated and hosted on separate servers.
-   Ensure documentation of all API aspects, including authentication, redirects, errors, CORS policy, and rate limiting. 
-   Adopt open standards to generate documentation automatically.



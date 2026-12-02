---
title: "Include"
date: 2026-01-06T21:46:30+00:00
draft: false
categories: ["TryHackMe"]
tags: ["Medium"]
---


# Include: lab write-up

This TryHackMe lab combined web authorization flaws, an internal URL fetch, local file disclosure, and SSH access. The following steps reflect the recorded evidence.

## Reconnaissance

The first step involved network scanning to identify open ports and services.

-   **Rustscan:** Used for initial rapid port scanning.
    ![Pasted image 20260106142820.png](/images/Pasted%2520image%252020260106142820.png)

-   **Nmap:** Followed up with a more detailed Nmap scan to enumerate services and versions.
    ![Pasted image 20260106143356.png](/images/Pasted%2520image%252020260106143356.png)

    ![Pasted image 20260106143411.png](/images/Pasted%2520image%252020260106143411.png)

**Observed services:**
-   Mail services were present but were not explored in this write-up.
-   Web services were identified on ports `4000` and `50000`.

## Web application on port 4000

### Authentication and object access

-   **Login:** Visiting port `4000` revealed a login page. The lab login provided an authenticated session; the credential values were not preserved in the notes.
    ![Pasted image 20260106143621.png](/images/Pasted%2520image%252020260106143621.png)

    ![Pasted image 20260106143643.png](/images/Pasted%2520image%252020260106143643.png)

-   **Insecure direct object reference (IDOR):** Changing a user ID in the URL displayed other profiles. Burp Intruder tested additional IDs; this step did not identify a privileged account.
    ![Pasted image 20260106144049.png](/images/Pasted%2520image%252020260106144049.png)

-   Attempting to log in as 'admin' with various passwords after signing out was unsuccessful.
    ![Pasted image 20260106144212.png](/images/Pasted%2520image%252020260106144212.png)

### Unauthorized profile modification

-   **Modifying User Information:** The application had a "recommend an activity" functionality.
    ![Pasted image 20260106155642.png](/images/Pasted%2520image%252020260106155642.png)

    ![Pasted image 20260106155838.png](/images/Pasted%2520image%252020260106155838.png)

-   It was discovered that user information, such as age, could be modified.
    -   Changed age from 25 to 30:
        ![Pasted image 20260106160000.png](/images/Pasted%2520image%252020260106160000.png)

        ![Pasted image 20260106160016.png](/images/Pasted%2520image%252020260106160016.png)

        ![Pasted image 20260106160051.png](/images/Pasted%2520image%252020260106160051.png)

-   **Role change:** I tested whether the same update mechanism accepted an `IsAdmin` value of `true`.
    ![Pasted image 20260106160313.png](/images/Pasted%2520image%252020260106160313.png)

    ![Pasted image 20260106160356.png](/images/Pasted%2520image%252020260106160356.png)

-   The update succeeded and the interface exposed “API” and “Settings.” This was an application-level privilege escalation.
    ![Pasted image 20260106185831.png](/images/Pasted%2520image%252020260106185831.png)

### Server-side request forgery (SSRF)

-   **API Section:** The API section revealed a URL to an endpoint `/internal-api` on port `5000`.
    ![Pasted image 20260106192519.png](/images/Pasted%2520image%252020260106192519.png)

-   **Settings Section - Update Banner Image URL:** The "Settings" section contained a functionality to update the banner image, which received calls from external domains. This suggested a possible server-side URL fetch.
-   **Exploiting SSRF:** The internal endpoint `/getAllAdmins101099991` was supplied to the "Update Banner Image URL" field.
    ![Pasted image 20260106192919.png](/images/Pasted%2520image%252020260106192919.png)

-   The response contained a Base64-encoded data URI with the fetched content.
    ![Pasted image 20260106193121.png](/images/Pasted%2520image%252020260106193121.png)

-   **Credential Disclosure:** Decoding the Base64 string in Burp Decoder revealed credentials for the `sysmon` instance running on port `50000`.
    ![Pasted image 20260106193547.png](/images/Pasted%2520image%252020260106193547.png)

## Sysmon on port 50000

### Authenticated access

-   **Login:** Using the credentials obtained via SSRF, successful login to the `sysmon` instance on port `50000` was achieved.
    ![Pasted image 20260106201421.png](/images/Pasted%2520image%252020260106201421.png)

-   A flag was found immediately upon login.

### Local file disclosure

-   **Vulnerability Discovery:** An empty input produced an error suggesting that a user-supplied path reached a file-reading operation.
    ![Pasted image 20260106195439.png](/images/Pasted%2520image%252020260106195439.png)

-   **Path traversal:** Fuzzing confirmed that the field could read a local file outside its intended location. The payload `....//....//....//....//....//....//....//....//....//etc/passwd` was used to retrieve the contents of `/etc/passwd`.
    ![Pasted image 20260106213513.png](/images/Pasted%2520image%252020260106213513.png)

    ![Pasted image 20260106211818.png](/images/Pasted%2520image%252020260106211818.png)

-   The user list from `/etc/passwd` was extracted and saved for further brute-forcing attempts.

## SSH access and final flag

-   **SSH Brute-forcing:** I used the usernames from `/etc/passwd` to test SSH with candidate passwords. The original notes do not preserve the full candidate list.
    ![Pasted image 20260106211957.png](/images/Pasted%2520image%252020260106211957.png)

-   **Successful SSH Login:** Valid credentials were found, allowing successful SSH access to the server.
-   **Final Flag:** The last required flag was located in the `/var/www/html/` directory.
    ![Pasted image 20260106212145.png](/images/Pasted%2520image%252020260106212145.png)

## Outcome

The recorded chain was unauthorized profile access and role modification, SSRF-based credential disclosure, file read through path traversal, and a successful SSH login. The final flag was found under `/var/www/html/`.


## What happens when you open a website or app?

### App API & DNS Request Flowchart

```mermaid
flowchart TD
    A["Step 1: User taps app"] --> B["OS loads app code into RAM"]
    B --> C["Step 2: App sends API request<br/>(GET [api.hotstar.com/homefeed](https://api.hotstar.com/homefeed))"]
    C --> D["Step 3: Phone asks DNS server<br/>(What is the IP of api.hotstar.com?)"]
    D --> E["Step 4: DNS replies with IP<br/>(142.250.xxx.xxx)"]
    E --> F["Step 5: App connects to IP & loads feed<br/>(videos, posts, recommendations, notifications)"]
```

## Step 1: User taps app
- Opens the app on the device.
- The Operating System loads the app's code into RAM.
- All of this happens on the **Client** (the user's phone or computer).

## Step 2: App sends API request
- The app makes an HTTP request to fetch data: `GET api.hotstar.com/homefeed`

## Step 3: Phone asks DNS server
- Because computers communicate using IP addresses rather than domain names, the phone asks a DNS server: *"What is the IP address of `api.hotstar.com`?"*

## Step 4: DNS replies
- The DNS server resolves the domain name and returns the server's IP address (e.g., `142.250.xxx.xxx`).

## Step 5: App connects to the server
- Using that IP address, the app establishes a connection to the backend server and retrieves the home feed data (videos, posts, recommendations, notifications, etc.).

## DNS (Domain Name System)
- **What it is:** The phonebook of the internet that translates human-readable domain names (like `api.hotstar.com`) into machine-readable IP addresses (like `142.250.xxx.xxx`).
- **Why it matters:** Without DNS, users and apps would have to memorize numeric IP addresses for every service they connect to.

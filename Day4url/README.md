A URL (Uniform Resource Locator) is the full address of a resource on the internet. It tells the browser how to reach it, where it lives, and what exactly to fetch.

Full anatomy

https://user:pass@www.example.com:8080/blog/posts/42?sort=latest&page=2#comments
└─┬──┘   └──┬───┘ └──────┬──────┘└─┬─┘└─────┬─────┘└──────┬────────┘└───┬───┘
scheme  userinfo        host     port     path          query        fragment
1. Scheme (protocol)

https://

Defines the rules used to communicate with the server.

http: plain, unencrypted
https: encrypted using TLS (the padlock)
ftp: file transfer
mailto:, tel:, file:, ws:// / wss:// (WebSockets)
2. Userinfo (optional, rare)

user:pass@

Credentials embedded in the URL. Almost never used today because it's insecure (visible in history and logs).

3. Host (domain or IP)

www.example.com

Which server to contact. It has its own structure, read right to left:

www . example . com
 │       │       └── TLD (top-level domain): .com, .in, .org
 │       └────────── Second-level domain: the brand/name
 └────────────────── Subdomain: www, api, blog, mail

The browser asks DNS to convert this name into an IP address (like 93.184.216.34). A host can also be an IP directly (http://192.168.1.1) or localhost.

4. Port (optional)

:8080

The "door number" on the server. If omitted, defaults apply:

Scheme	Default port
http	80
https	443
ftp	21

In development you see it often: http://localhost:3000 (React), localhost:5000 (Express).

5. Path

/blog/posts/42

Identifies which resource on the server. It looks like folders, but in modern apps it's usually a route, not an actual file. In Express, this maps to something like app.get('/blog/posts/:id'). Here 42 is a path parameter.

6. Query string

?sort=latest&page=2

Extra key=value options, separated by &, starting after ? (covered in your previous question). Used for filtering, sorting, pagination, tracking.

7. Fragment (hash)

#comments

Points to a section inside the page. Key fact: the fragment is never sent to the server. The browser handles it locally (scrolls to the element with id="comments"). Single-page apps also use it for client-side routing (/#/dashboard).

What the browser does with a URL
1. Parse the URL into parts
2. DNS lookup: host → IP address
3. Open a TCP connection to IP:port
4. TLS handshake (if https)
5. Send request: GET /blog/posts/42?sort=latest&page=2
6. Server responds → browser renders → jumps to #comments
Parsing a URL in JavaScript
js
const url = new URL(
  'https://www.example.com:8080/blog/posts/42?sort=latest&page=2#comments'
);

console.log(url.protocol); // "https:"
console.log(url.hostname); // "www.example.com"
console.log(url.port);     // "8080"
console.log(url.pathname); // "/blog/posts/42"
console.log(url.search);   // "?sort=latest&page=2"
console.log(url.hash);     // "#comments"
console.log(url.origin);   // "https://www.example.com:8080"
console.log(url.searchParams.get('sort')); // "latest"
Important related concepts
Origin = scheme + host + port. This is the basis of CORS and the same-origin policy. http://localhost:3000 and http://localhost:5000 are different origins, which is why your React frontend needs CORS enabled on the Express backend.
URL encoding: unsafe characters become %XX (space → %20, & → %26). Use encodeURIComponent().
Absolute vs relative URL: https://example.com/about is absolute; /about or ../about is relative to the current page.
URL vs URI vs URN: URI is the umbrella term (identifies a resource). A URL is a URI that also says how to locate it. A URN is a name only (urn:isbn:9780141036144).
Mnemonic

"Some Users Hardly Pay Pathetic Quiet Fees"

Scheme → Userinfo → Host → Port → Path → Query → Fragment
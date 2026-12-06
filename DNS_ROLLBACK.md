# amiraktrading.com DNS: before/after (2026-12-06)

Only the website records change. Email records (MX, SPF TXT, DMARC, DKIM selector1/2, autodiscover, msoid, lyncdiscover) are untouched.

| Record | Before (ChatGPT site) | After (GitHub Pages) |
|---|---|---|
| A @ | 162.159.143.30 | 185.199.108.153 |
| A @ | 172.66.3.26 | 185.199.109.153 |
| A @ | n/a | 185.199.110.153 |
| A @ | n/a | 185.199.111.153 |
| CNAME www | custom-domains.chatgpt.site | mmmholy.github.io |

To roll back: restore the "Before" values in GoDaddy → amiraktrading.com → DNS.

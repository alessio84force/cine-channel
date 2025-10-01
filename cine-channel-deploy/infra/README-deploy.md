Deployment steps:

1) Push the repo to GitHub.
2) Connect the frontend folder to Vercel (create new project -> import path 'frontend').
3) Add domain cine-channel.com to Vercel -> follow DNS instructions (A record + CNAME).
4) Deploy backend to Railway / Render / VPS and set environment variables.
5) Configure Stripe, SendGrid and storage (Mux / CloudFront) via env vars.

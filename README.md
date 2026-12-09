# demo-auth-api

A tiny demo project for showing Claude + GitHub code changes with approval.

## Run tests
```
npm test
```

Before the demo change, the `invalid login` test FAILS (it expects 401, the code returns 500).
After the approved change, all tests PASS.

## Demo request for Claude
> In src/controllers/auth.controller.js, change the invalid login response from HTTP 500 to HTTP 401. Show the diff and wait for my approval before changing anything.

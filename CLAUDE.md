# Rules for Claude in this repo

- Show a diff and WAIT for my approval before editing any file.
- Make the smallest change. Do not touch unrelated files.
- Never push to main. Always use a new branch and a Pull Request.
- Run the tests (`npm test`) if they exist. Report real results only.
- If tests fail, say so. Never claim a change is verified when it is not.
- Never read or print .env files, keys or passwords.

# JWT Auth Core Study Material

## Big Picture

Authentication proves who a user is. Authorization decides what that user can do.

Never store plain-text passwords. Store only slow password hashes produced by libraries such as bcrypt or Argon2.

A JWT is signed data. The server can verify the signature to know the token was not changed. A signed token is not encrypted unless you explicitly use encrypted token formats.

Short-lived access tokens reduce damage if a token is stolen. Refresh tokens can issue new access tokens but must be protected more carefully.

Authorization checks should happen on the server for every protected action. Frontend route protection is only a user experience layer.

## Main Concepts

- Identity, authentication, and authorization
- Password hashing with bcrypt or Argon2
- JWT structure: header, payload, signature
- Access tokens and refresh tokens
- Claims such as sub, exp, iat, iss, aud
- Auth middleware and role-based access control
- Token storage, revocation, rotation, and logout

## Practical Workflow

1. Create a users table or collection.
2. Hash passwords during registration.
3. Verify the password during login.
4. Issue a short-lived access token with a stable user id in sub.
5. Add middleware that verifies the token and attaches the user to the request.
6. Check roles or ownership inside protected routes.

## Commands and Examples

```bash
npm install jsonwebtoken bcrypt
openssl rand -base64 32
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{}"
curl http://localhost:3000/me -H "Authorization: Bearer TOKEN"
```

## Common Mistakes

- Treating JWT payload data as secret.
- Using weak signing secrets.
- Never expiring tokens.
- Trusting user roles sent from the client.
- Skipping rate limiting on login.

## Mini Notes

- Learn the vocabulary first, then build a small example.
- Keep commands in your own notes with the exact flags you used.
- After every lab, write what failed and how you fixed it.
- Prefer small repeatable steps over large manual changes.

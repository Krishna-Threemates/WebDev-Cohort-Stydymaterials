# JWT Auth Cheatsheet, Quiz, and Sources

## Cheatsheet

```bash
npm install jsonwebtoken bcrypt
openssl rand -base64 32
curl -X POST http://localhost:3000/auth/login -H "Content-Type: application/json" -d "{}"
curl http://localhost:3000/me -H "Authorization: Bearer TOKEN"
```

## Quick Rules

- Authentication proves who a user is. Authorization decides what that user can do.
- Never store plain-text passwords. Store only slow password hashes produced by libraries such as bcrypt or Argon2.
- A JWT is signed data. The server can verify the signature to know the token was not changed. A signed token is not encrypted unless you explicitly use encrypted token formats.
- Short-lived access tokens reduce damage if a token is stolen. Refresh tokens can issue new access tokens but must be protected more carefully.
- Authorization checks should happen on the server for every protected action. Frontend route protection is only a user experience layer.

## Interview and Revision Questions

1. What is the difference between authentication and authorization?
2. Why should passwords be salted and hashed?
3. What does the exp claim do?
4. Why should access tokens be short-lived?
5. Where should authorization checks happen?

## Official and Trusted Sources

- [JWT RFC 7519](https://www.rfc-editor.org/rfc/rfc7519)
- [OWASP JWT Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html)
- [OWASP Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [jsonwebtoken npm Package](https://www.npmjs.com/package/jsonwebtoken)

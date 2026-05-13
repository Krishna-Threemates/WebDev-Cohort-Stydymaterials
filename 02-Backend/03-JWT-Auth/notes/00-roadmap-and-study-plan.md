# JWT Auth Roadmap and Study Plan

## Goal

Implement authentication and authorization with password hashing, signed tokens, role checks, and practical security rules.

## Topic Map

- Identity, authentication, and authorization
- Password hashing with bcrypt or Argon2
- JWT structure: header, payload, signature
- Access tokens and refresh tokens
- Claims such as sub, exp, iat, iss, aud
- Auth middleware and role-based access control
- Token storage, revocation, rotation, and logout

## Study Plan

Day 1: Authentication vs authorization, sessions, cookies, and tokens.

Day 2: Password hashing, registration, login, and account lookup.

Day 3: JWT claims, signing, verification, expiry, and middleware.

Day 4: Access tokens, refresh tokens, logout, revocation, and rotation.

Day 5: Role-based access, secure storage, CSRF/XSS concerns, and testing.

## Learning Order

1. Create a users table or collection.
2. Hash passwords during registration.
3. Verify the password during login.
4. Issue a short-lived access token with a stable user id in sub.
5. Add middleware that verifies the token and attaches the user to the request.
6. Check roles or ownership inside protected routes.

## Mastery Checklist

- I can explain and use identity, authentication, and authorization.
- I can explain and use password hashing with bcrypt or argon2.
- I can explain and use jwt structure: header, payload, signature.
- I can explain and use access tokens and refresh tokens.
- I can explain and use claims such as sub, exp, iat, iss, aud.
- I can explain and use auth middleware and role-based access control.
- I can explain and use token storage, revocation, rotation, and logout.

## Exit Project

Add JWT auth to the task manager API. Users should only see their own tasks, while admins can view all tasks.

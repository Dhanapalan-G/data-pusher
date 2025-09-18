# Data Pusher (Node.js Assessment)

This is a ready-to-run implementation of the Data Pusher assessment.

## Quick start
2. Start MongoDB and Redis locally.
3. Install deps: `npm install`
4. Create roles: `npm run create-roles`
5. Start app: `npm run dev`
6. Start worker in another terminal: `npm run worker`

## Features implemented (minimal but functional)
- User signup/login (JWT)
- Account, Destination, AccountMember, Role, Log models
- `/server/incoming_data` endpoint with header checks, validation, rate-limit (5 req/sec per account)
- Bull queue + worker to deliver events to destinations and update logs
- Redis caching placeholder
- Basic tests (Jest + Supertest)
- Swagger docs placeholder

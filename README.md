 
# Lovaction Ministries

Membership and community management platform with a React client and an Express/Mongoose API.

## MongoDB Atlas

The server loads its database connection from `server/.env`. The real environment file is ignored by Git; use `server/.env.example` as the template when setting up another machine.

The current configuration uses the MongoDB Atlas cluster and stores application data in the `lovaction` database. Do not commit `server/.env` or share its credentials.

## Run locally

```bash
npm install
npm run install:all
npm run dev
```

The API runs at `http://localhost:5000/api` and the client at `http://localhost:5173`.

Set `SEED_DEMO_DATA=false` in `server/.env` to disable demo-data seeding.

## Local demo accounts

These accounts are for local/demo environments only. Change or remove them before using the application in production.

| Role | Email | Password |
| --- | --- | --- |
| Founder | `founder@lovaction.org` | `Founder@2026` |
| Administrator | `admin@lovaction.org` | `Admin@2026` |
| Member | `jean.mugisha@lovaction.org` | `Member@2026` |

# Government Technical And Vocational Centre(Women) Paroa

Vercel project name suggestion: government-technical-and-vocational-centre-women-paroa
The deployment URL is assigned by Vercel and must be verified after import.

1. Import the GitHub repository GTVC-Parvo into Vercel. Framework: Next.js; build: npm run build.
2. Connect a public Vercel Blob store to the project, with a read-write token in BLOB_READ_WRITE_TOKEN. Only an authenticated admin can request a restricted upload token. Photos/PDFs upload up to 4 MB and videos up to 50 MB directly from browser to Blob; the function does not receive large media.
3. Configure a hosted MySQL DB: DB_HOST, DB_PORT, DB_USER, DB_PASSWORD, DB_NAME (existing schema is MySQL), and DB_SSL=true if required. Set a strong unique JWT_SECRET in Vercel. Never put secrets in GitHub.
4. Initialize an empty database using database/schema.sql after selecting your database (adjust the initial CREATE DATABASE/USE statements to match provider permissions). Existing DBs: run only the non-destructive migrations in database/migrations, including the official name update.
5. Create the admin user using scripts/create-admin.mjs against the remote DB. Verify /admin/login, uploads and post publication. Without these settings the public site can render bundled content but admin writes are not production-ready.
6. Deploy and check the actual assigned URL. A custom domain needs an owned registered hostname and DNS setup.

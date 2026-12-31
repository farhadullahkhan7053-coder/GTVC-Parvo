# GTVC Parova website upgrade
This archive contains changed/new files only, intended to overlay the existing GTVC-Parvo repository at main commit 9b4f82c03a7523c085c1e49724b6430eb606b03f. Back up the current project and review changes before replacing files. Do not delete existing public assets.
1. Extract the archive at the repository root, preserving directories.
2. Run npm ci, then node --test tests/media.test.mjs and npm run build.
3. For an existing MySQL installation, back up the database and run database/migrations/20261231_campus_photos.sql against the configured database. Do not rerun schema.sql for existing data.
4. Configure a real database admin, strong JWT_SECRET (32+ random characters), HTTPS and a persistent MEDIA_DIRECTORY. For local dev without MySQL, configure LOCAL_ADMIN_EMAIL and LOCAL_ADMIN_PASSWORD.
5. Start the website and visit /admin/login. Verify photo/video upload and publication, deletion, post drafts and publication.
6. Commit the changed files to a feature branch and review before merging to main.
Note: deleting a gallery record removes it from public views; original media is retained for recovery. Video upload maximum is 50 MB on a server that allows it. Serverless hosts need durable object storage and may have smaller request limits.
The upload helper unit test passed here; the full Next.js build and browser integration tests were not possible because dependencies were not cached. GitHub integration declined repository writes.

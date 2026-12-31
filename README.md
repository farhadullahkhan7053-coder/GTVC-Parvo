# Government Technical And Vocational Centre For Girls Parova

Complete Next.js website for an official educational institute with public pages, REST APIs, MySQL database, image uploads, authentication, and an admin dashboard.

## Features

- Responsive public website with Home, About, Courses, Announcements, Gallery, Admission, Facilities, Alumni Portal, and Contact pages
- MySQL-backed courses, announcements, gallery, alumni, contact messages, and site settings
- Secure admin login with JWT cookie authentication and bcrypt password hashes
- Admin dashboard for managing courses, announcements, gallery images, alumni approvals, contact messages, site settings, and admin profile
- Safe upload endpoint for gallery/course images and attachments
- Tailwind CSS institutional theme using deep green, white, and gold

## Setup

1. Install Node.js 20+ and MySQL.
2. Install dependencies:

```bash
npm install
```

3. Create `.env` from `.env.example` and update database credentials:

```bash
cp .env.example .env
```

4. Create the database and seed starter content:

```bash
mysql -u root -p < database/schema.sql
```

5. Create or update an admin user:

```bash
node scripts/create-admin.mjs admin@gtvcgparova.edu.pk StrongPassword123 "Administrator"
```

6. Start the development server:

```bash
npm run dev
```

Open `http://localhost:3000` for the website and `http://localhost:3000/admin/login` for the admin dashboard.

## Important Paths

- Public pages: `app/`
- API routes: `app/api/`
- Reusable UI: `components/`
- Database/auth/upload helpers: `lib/`
- MySQL schema: `database/schema.sql`
- Uploaded files: `public/uploads/`

## Production Notes

- Set a long random `JWT_SECRET`.
- Configure MySQL backups.
- Put uploaded files on durable storage for production hosting.
- Replace placeholder phone/email/address and map embed with verified institute details.
- Use HTTPS so admin cookies are transmitted securely.


## Website and media upgrade

Eight original campus photographs are provided under `public/campus/`. The homepage, gallery and contact page use actual institute images rather than generic artwork or an unverified map pin. For an existing MySQL installation run **only** `database/migrations/20261231_campus_photos.sql` (do not rerun the seed schema, which truncates tables).

Visit `/admin/login` and sign in using a database administrator account. Open **Photos & videos**, select a file, add title and category, preview, and publish. Edit or delete records there; deleting removes the public gallery record but keeps the uploaded file for recovery. **Posts & announcements** supports published/draft status, optional image/PDF attachment and editing/deleting. Images max 4 MB; MP4/WebM video max 50 MB, subject to hosting limits.

Production requires a real MySQL administrator account, HTTPS, a JWT_SECRET of at least 32 random characters, and MEDIA_DIRECTORY on a durable writable filesystem. The file API serves uploaded media including HTTP byte ranges for videos. Back up the database and media directory together. Serverless read-only or ephemeral filesystems (including default Vercel deployments) need a durable object-storage integration before uploads can work reliably; do not deploy this filesystem upload implementation there as-is. For local development without MySQL, explicitly configure LOCAL_ADMIN_EMAIL and LOCAL_ADMIN_PASSWORD and leave DB_HOST/DB_NAME unset. No default demo password is accepted.

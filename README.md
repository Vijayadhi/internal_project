# Team Daily Report

A web application for team members to submit daily reports through an interactive chatbot with voice input support. Admins can manage users and view/download reports.

## Features

- User authentication with role-based access (user/admin)
- Interactive chatbot for daily task reporting
- Voice-to-text transcription using Web Speech API
- Editable report forms
- Admin panel for user management and report oversight
- PDF download for combined team reports
- Report freezing by admin

## Getting Started

First, install dependencies:

```bash
npm install
```

Set up the database:

```bash
npx prisma migrate dev
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser.

## Environment Variables

Create a `.env` file with:

```
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret"
NEXTAUTH_URL="http://localhost:3000"
```

## Usage

1. Register or login as admin to create users.
2. Users can start chat to submit daily reports.
3. Admins can view all reports, freeze them, and download PDFs.

## Tech Stack

- Next.js
- Prisma with SQLite
- NextAuth.js
- Tailwind CSS
- React Speech Recognition

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

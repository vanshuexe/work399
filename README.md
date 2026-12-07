# Vijay Contracting Ltd.

A custom Next.js App Router website with responsive layouts, six main pages, filterable capability gallery, accessible navigation and a quote form.

## Run
```sh
npm install
npm run dev
```
Production: `npm run build` then `npm start`.

## Enquiry delivery
Copy `.env.example` to `.env.local`. Configure Resend with a verified sender and the destination company email. Configure the four Twilio variables to send direct SMS summaries. Twilio usage is charged by the provider. Without email configuration, the form explicitly reports that delivery is unavailable. SMS failure does not discard an email-delivered enquiry; server logs record notification failures.

Optional attachments are limited to 5 MB and sent with the email. Configure deployment-level rate limiting before public launch. No database or persistent upload storage is required. Test email/SMS delivery with real credentials before launch.

## Content
Edit `lib/content.ts` for service and gallery content; page copy is in `app/page.tsx` and `app/[slug]/page.tsx`. Set public phone/email variables to show real contact details. Service geography has deliberately not been invented. All gallery imagery is illustrative Unsplash photography and is labeled accordingly. Replace it with licensed company project photography and approved case studies when available. Company updates are a truthful empty state, ready for real news.

# Supabase Setup

This website is wired to store appointment form submissions in Supabase.

## Project

The Supabase project has been created:

```text
Apna Surgical Clinic & Operation Ghar website
```

Project ID:

```text
nlhxixqmgqwasbcgxxzc
```

Project URL:

```text
https://nlhxixqmgqwasbcgxxzc.supabase.co
```

## Table

The table `public.appointment_requests` has been created using `supabase-schema.sql`.

It has Row Level Security enabled and allows public website visitors to insert appointment requests without being able to read stored submissions.

## Website Config

The website config has been updated in `assets/js/supabase-config.js` with the project URL and a public publishable key.

Do not put a service role key in this website. Service role keys must stay private.

## Test

A REST insert test with the public key succeeded, and the dummy test row was removed afterward. Open `index.html`, fill the appointment form, and submit it. A new row should appear in `appointment_requests`.

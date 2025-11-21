@middleware.ts
DB hits on every route

Not “wrong”, but be aware: you’re doing up to 3 DB queries (job_seekers, employers, admin_users) for every non-static request. For now that might be okay, but eventually you may want:

to encode role in JWT custom claims or

only run this logic under certain path prefixes via matcher.

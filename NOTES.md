# Teaching Notes & Preferences

- **Language**: English.
- **Session length**: ~1 hour per lesson (short reading + clear diagram/comparison + retrieval quiz + hands-on exercise).
- **Pedagogy**: Always pair **how `crm-benhvienjw-com` solved it in WordPress** with **how Symfony 7.4 solves it natively** (e.g., WP hooks vs `HttpKernel` events, custom `Plugin::$dept_containers` vs Symfony DI autowiring, `template_redirect` gating vs Security Voters / request listeners).
- **Domain terminology**: Strictly follow `GLOSSARY.md` (`Staff Account`, `Department`, `Active Department`, `Google Link`, `Admin Verification`, `Onboarding`, etc.).
- **Local environment verified**: PHP `8.5.12` (`/opt/homebrew/bin/php`), Composer (`/usr/local/bin/composer`), Symfony CLI (`/opt/homebrew/bin/symfony`).
- **Workspace hygiene**: Target Symfony code will live in `/Users/antonio/symfony-php/crm-benhvienjw`. Keep teaching files (`MISSION.md`, `RESOURCES.md`, `NOTES.md`, `assets/`, `lessons/`, `reference/`, `learning-records/`) cleanly separated from `src/`, `config/`, `templates/` (and gitignore teaching artifacts when initializing git for the Symfony app).

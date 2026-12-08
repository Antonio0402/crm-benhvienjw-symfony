# Teaching Notes & Preferences

- **Language**: English.
- **Session length**: ~1 hour per lesson (short reading + clear diagram/comparison + retrieval quiz + hands-on exercise).
- **Pedagogy**: Always pair **how `crm.benhvienjw.com` solved it in WordPress** with **how Symfony 7.4 solves it natively** (e.g., WP hooks vs `HttpKernel` events, custom `Plugin::$dept_containers` vs Symfony DI autowiring, `template_redirect` gating vs Security Voters / request listeners).
- **Domain terminology**: Strictly follow `GLOSSARY.md` (`Staff Account`, `Department`, `Active Department`, `Google Link`, `Admin Verification`, `Onboarding`, etc.).
- **Local environment verified**: PHP `8.4.27` (`D:\laragon\bin\php\php-8.4.27-Win32-vs17-x64`), Composer (`C:\composer\composer.bat`), Symfony CLI (`C:\Users\BENHVIENJW\scoop\shims\symfony.exe`).
- **Workspace hygiene**: Target Symfony code will live in `D:\symfony\crm-benhvienjw-symfony`. Keep teaching files (`MISSION.md`, `RESOURCES.md`, `NOTES.md`, `assets/`, `lessons/`, `reference/`, `learning-records/`) cleanly separated from `src/`, `config/`, `templates/` (and gitignore teaching artifacts when initializing git for the Symfony app).

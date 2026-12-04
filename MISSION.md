# Mission: Master Symfony 7 by Migrating CRM Bệnh viện JW

## Why
Migrate the hospital's internal WordPress CRM (`crm-benhvienjw-com`) into a production-ready Symfony 7.4 application in `/Users/antonio/symfony-php/crm-benhvienjw` while deeply understanding both how Symfony 7 works end-to-end and why the existing WordPress codebase used advanced OOP patterns (PSR-4 services, value objects, backed enums, custom DI containers, and capability/department guards).

## Success looks like
- Scaffold, configure, and run the Symfony 7.4 LTS application locally using Symfony CLI, `HttpKernel`, autowired services, and environment configuration.
- Re-implement **Auth & Departments** natively in Symfony (`AbstractAuthenticator` + Google OIDC, `UriSigner` admin verification, pre-session onboarding, `Department` enum, and Security Voters).
- Re-implement **Quotation CRM & PDF** with normalized Doctrine ORM entities, `QuotationCalculator`, immutable snapshots, and streamed `mpdf/mpdf` exports.
- Re-implement **Customer CRM, Analytics & Cutover** using Twig + Symfony UX (`TwigComponent`, `LiveComponent`, `Turbo`, `Stimulus`), Chart.js, and an idempotent Doctrine DBAL ETL command.
- Articulate the architectural trade-offs between WordPress hook-driven plugins/themes and Symfony's container-driven request-response pipeline.

## Constraints
- Language: English.
- Pacing: ~1 hour per lesson, tightly scoped to one concept and one tangible win, paired 1:1 with migration slices.
- Pedagogy: Always contrast how the source WordPress codebase solved a problem against how Symfony 7.4 solves it natively.
- Target stack: Symfony 7.4 LTS, PHP 8.3+ (local PHP 8.5.12), Doctrine ORM, Twig, Symfony UX, MySQL/MariaDB.

## Out of scope
- WordPress core (`wp-admin`, `wp-includes`), third-party WordPress plugins, and unused `voucher` routes/columns.
- Google Sheets export (`send-khachhang-to-ggsheet`, `google/apiclient` Sheets sync) for V1.
- Having the agent write the entire target application without you building and verifying each slice.

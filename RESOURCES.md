# Symfony 7 & CRM Migration Resources

## Knowledge

### Symfony 7.4 LTS Core & Architecture
- [Symfony 7.4 Setup & Installation](https://symfony.com/doc/7.4/setup.html)
  Official guide for Symfony CLI, PHP requirements, and `--webapp` skeleton creation. Use for: bootstrapping the workspace and checking environment requirements.
- [The HttpKernel Component (7.4)](https://symfony.com/doc/7.4/components/http_kernel.html)
  Primary reference for the Request-to-Response lifecycle (`kernel.request`, `kernel.controller`, `kernel.view`, `kernel.response`, `kernel.exception`, `kernel.terminate`). Use for: Lesson 0001 and every lifecycle/middleware task.
- [Service Container & Autowiring (7.4)](https://symfony.com/doc/7.4/service_container.html)
  Official docs on `services.yaml`, constructor injection, autowiring, autoconfiguration, and service tags. Use for: replacing custom WordPress singletons/container factories with Symfony DI.
- [Events and Event Listeners (7.4)](https://symfony.com/doc/7.4/event_dispatcher.html)
  Primary guide for `EventDispatcher`, `EventSubscriberInterface`, and `#[AsEventListener]`. Use for: mapping WordPress `add_action`/`add_filter` hooks to Symfony lifecycle events.
- [Controller (7.4)](https://symfony.com/doc/7.4/controller.html)
  Official guide for `AbstractController`, `Response`, `JsonResponse`, and injecting services into controllers. Use for: Lesson 0002 and replacing WordPress AJAX/template endpoints.
- [Routing (7.4)](https://symfony.com/doc/7.4/routing.html)
  Official guide for PHP `#[Route]` attributes, route parameters, HTTP methods, and `debug:router`. Use for: Lesson 0002 and replacing `add_rewrite_rule()`/`wp_ajax_*`.
- [Configuration & Environments (7.4)](https://symfony.com/doc/7.4/configuration.html)
  Covers `.env`, `config/packages/*.yaml`, parameters, and environment overrides. Use for: Lesson 0003 and replacing `wp-config.php` constants and `wp_options`.
- [Creating and Using Templates (7.4)](https://symfony.com/doc/7.4/templates.html)
  Official guide for Twig syntax, template inheritance (`base.html.twig`), auto-escaping, and rendering from `AbstractController`. Use for: Lesson 0003 and replacing WordPress PHP template files.

### Security, Doctrine, Twig & Symfony UX
- [Symfony Security (7.4)](https://symfony.com/doc/7.4/security.html)
  Official guide for firewalls, `UserInterface`, custom `AbstractAuthenticator`, `Passport`, and Security Voters. Use for: Auth & Departments migration.
- [Doctrine ORM & Migrations (7.4)](https://symfony.com/doc/7.4/doctrine.html)
  Official integration guide for Entities, Repositories, DQL, `make:migration`, and DBAL. Use for: Quotation & Customer schema + legacy SQL ETL.
- [Symfony UX Documentation](https://ux.symfony.com)
  Official hub for AssetMapper, TwigComponent, LiveComponent, Turbo, Stimulus, and Chart.js. Use for: interactive quotation builder and CRM UI slices.
- [Book: _Symfony: The Fast Track_](https://symfony.com/doc/current/the-fast-track/en/index.html)
  Official end-to-end project book by Fabien Potencier. Use for: seeing how real Symfony apps connect routing, DB, UX, and testing.
- [SymfonyCasts](https://symfonycasts.com/)
  High-trust screencast tutorials created by core Symfony educators (Ryan Weaver et al.). Use for: deeper visual walkthroughs of Security, Doctrine, and UX.

### Source WordPress Architecture (Local Reference)
- [Wayfinder Migration Map](file:///D:\laragon\www\crm.benhvienjw.com/.scratch/symfony-migration/MAP.md)
  Master decision log across Auth, Quotations, Customer CRM, Analytics, and Data Cutover.
- [CRM Domain Glossary](file:///D:\laragon\www\crm.benhvienjw.com/wp-content/themes/crm_benhvienjw/GLOSSARY.md)
  Canonical ubiquitous language (`Staff Account`, `Department`, `Active Department`, `Google Link`, `Admin Verification`, `Onboarding`, `Region`, `Location`, `Lead Source`, `Practitioner`, `Treatment Service`).
- [Research 001: WP Auth & Department Rules](file:///D:\laragon\www\crm.benhvienjw.com/.scratch/symfony-migration/research/001-wp-auth-and-department-rules.md)
  Exact user meta keys, transients, error codes, and `template_redirect` rules to preserve.
- [Research 002: Quotation Domain & PDF](file:///D:\laragon\www\crm.benhvienjw.com/.scratch/symfony-migration/research/002-quotation-domain-and-pdf.md)
  Calculation rules, immutable `groups_json` snapshots, and mPDF layout constraints.

## Wisdom (Communities)
- [Symfony Slack](https://symfony.com/slack)
  Official real-time Symfony community channels (`#support`, `#doctrine`, `#security`, `#ux`). Use for: real-world architecture sanity checks and debugging edge cases.
- [Symfony Discussions on GitHub](https://github.com/symfony/symfony/discussions)
  Official Q&A and RFC-adjacent discussions maintained by Symfony contributors. Use for: idiomatic Symfony 7.4 patterns.
- [r/symfony](https://www.reddit.com/r/symfony/)
  Active practitioner subreddit for Symfony architecture questions and ecosystem updates.

## Gaps
- Need exact `knpuniversity/oauth2-client-bundle` and `symfony/ux-live-component` version/API docs verified via `search_web` before writing the Auth and Quotation Builder lessons.

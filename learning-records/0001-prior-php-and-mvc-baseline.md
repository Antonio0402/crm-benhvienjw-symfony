# Prior PHP 8+ and MVC Baseline

The learner is already comfortable with PHP 8+ (classes, interfaces, backed enums, PSR-4 namespaces, Composer), MVC separation, basic Dependency Injection, and the Repository pattern as implemented in `crm-benhvienjw-com` (`jw-quotation-crm/src/` and `inc/auth/`).

## Evidence
- Confirmed via initial handoff (`TEACH-HANDOFF.md`) from the `crm-benhvienjw-com` WordPress codebase, which uses PSR-4 autoloading, custom per-department DI containers (`Plugin::get_container()`), backed enums (`AuthErrorCode`, `AuthOutcomeStatus`), and value objects (`GoogleProfile`, `AuthOutcome`).

## Implications
- Skip introductory PHP syntax, OOP basics, and what MVC or Composer autoloading mean.
- Anchor new Symfony 7.4 concepts (`Kernel`, `ServiceContainer` autowiring, `HttpKernel` lifecycle, Doctrine ORM, Security `AbstractAuthenticator`/Voters, Twig/UX) directly against the learner's existing WordPress OOP implementations.

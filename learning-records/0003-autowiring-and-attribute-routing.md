# Constructor Autowiring and `#[Route]` Attribute Controllers

The learner built a stateless domain service (`App\Service\DepartmentDirectory`) and wired it into `App\Controller\StatusController` via constructor autowiring, exposing `app_status` (`GET /status`) and `api_department_show` (`GET /api/departments/{slug}`) using PHP 8 `#[Route]` attributes and `MakerBundle` (`make:controller --no-template`).

## Evidence
- Implemented `src/Service/DepartmentDirectory.php` and `src/Controller/StatusController.php` in `D:\symfony\crm-benhvienjw-symfony`.
- Verified live route registration via `php bin/console debug:router`, observing both custom routes alongside Symfony's dev profiler routes.

## Implications
- Comfortable with `src/` service auto-registration, stateless service design, `AbstractController`, and CLI route inspection.
- Ready for **Lesson 0003** (Configuration, `.env` environments, and Twig templates) before moving on to Doctrine ORM entities and Security authentication.

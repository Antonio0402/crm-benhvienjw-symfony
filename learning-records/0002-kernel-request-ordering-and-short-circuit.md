# `kernel.request` Priority Order and Short-Circuiting

The learner correctly identified `TraceableFirewallListener` as the authentication gate that depends on routing and session setup, and identified `$this->stopPropagation()` inside `RequestEvent::setResponse()` as what halts subsequent `kernel.request` listeners. Two nuances were sharpened: (1) any listener depending on both route and user must use priority `<= 7` (strictly below `TraceableFirewallListener` at `8`), because Symfony dispatches highest-to-lowest priority; and (2) returning an early `Response` via `setResponse()` still passes through `HttpKernel::filterResponse()` (`kernel.response`) before sending output and triggering `kernel.terminate`.

## Evidence
- Answered retrieval check after inspecting `php bin/console debug:event-dispatcher kernel.request`, naming `TraceableFirewallListener` and `$this->stopPropagation()`.

## Implications
- Ready for **Lesson 0002** (Service Container, Autowiring & Controllers) and future Security/Department listener work, while keeping an eye on `kernel.response` vs `kernel.terminate` distinctions when migrating headers, cookies, and async cleanup.

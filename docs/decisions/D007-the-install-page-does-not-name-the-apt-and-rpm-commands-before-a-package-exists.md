# D7. The install page waits for the first package before it names the apt and RPM commands

Status: Decided.

On 2026-12-14 the maintainers made `apt.xoxo.sh` and `rpm.xoxo.sh` for the packages of `iv`, `hail`, `dbtpl` and `transit`. No package of `iv` is in them yet, so a command that adds the source would fail.
The install page says that the repositories exist and that no package is there yet. It gets the commands when the first package is published (W5).

On 2026-12-19 the first packages of `iv` were published, from v0.24.3 to v0.24.5, and the install page got the commands (W5).

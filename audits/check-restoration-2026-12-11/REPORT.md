# Automated check restoration

Updated three stale guide audit tests for the current presentation:

- Army foundations checks the specific Pain-token, Observer, Gate of Infinity and Miracle-die action names in their proper windows, excludes wrong-turn actions, and checks one Code Chivalric full reference under Any time.
- Chaos Knights checks the Harbingers round-opening action using its canonical Workshop source link instead of expecting the full rule card's former ID.
- Chaos Daemons checks that the Poxbringer scope repair reaches one phase-start Shadow action and one full Any time reference, with no reminder before the scope repair.

The standard `npm test` command now discovers all `tests/*.test.cjs` files instead of maintaining a hard-coded list. It uses isolated Node test processes with at most two concurrent files. Browser/Python and database SQL integration checks remain separate. README documents this behavior.

Verification: all 112 locally available test files passed, syntax checks passed, and the build produced no docs/ drift. Existing unrelated untracked faction audit tests were included locally but are not added to this change. A clean archive contains 85 tracked test files and is checked separately with Node 22, the GitHub Actions version family.

Clean-checkout verification completed: Node v22.24.0 passed all 974 test cases across the 85 tracked test files. Rebuilding the clean checkout also left every docs/ file byte-for-byte unchanged. No app behavior or published files changed. The remote Checks workflow will rerun after these changes are published.

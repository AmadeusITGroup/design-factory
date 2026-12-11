# Contributing to Design Factory

This guide covers how to report bugs, propose features, submit pull requests, and format commit messages.

## Bug fixes

1. **Report the bug**: Use the form for the [code library](https://github.com/AmadeusITGroup/design-factory/issues/new?template=1-bug_dev.yml), [Figma library](https://github.com/AmadeusITGroup/design-factory/issues/new?template=2-bug_figma.yml), or [portal](https://github.com/AmadeusITGroup/design-factory/issues/new?template=3-bug_portal.yml). Describe the issue and include steps to reproduce it. For code library bugs, we strongly recommend including a minimal StackBlitz reproduction.

   For security vulnerabilities, follow [SECURITY.md](SECURITY.md) instead of opening a public GitHub issue.

2. **Align on scope**: Discuss the scope and implementation of the fix with the core team through the GitHub issue.
3. **Fix the bug**:
   - Fork the repository and create a new branch from the `main` branch.
   - Read [DEVELOPER.md](DEVELOPER.md) to set up the local development environment and learn how to build and test Design Factory.
   - Implement the bug fix, ensuring that your code adheres to the project's coding standards.
   - Write tests to cover the bug fix.
   - Submit a pull request (PR) to the `main` branch and link the GitHub issue in the PR description using `closes #<issue-number>`. The core team will review the PR and handle any backports.

## Feature requests

1. **Create a feature request**: Open a [GitHub issue](https://github.com/AmadeusITGroup/design-factory/issues/new?template=4-feature.yml) describing the problem and your proposed solution.
2. **Discuss the feature**: Engage with the community and core team to discuss the feature. This helps ensure that the feature aligns with the project's goals and avoids duplication of effort.
3. **Submit the feature**:
   - Fork the repository and create a new branch from the `main` branch.
   - Read [DEVELOPER.md](DEVELOPER.md) to set up the local development environment and learn how to build and test Design Factory.
   - Implement the feature, ensuring that your code adheres to the project's coding standards.
   - Write tests to cover the new feature.
   - Submit a pull request (PR) to the `main` branch. Describe the changes and link the GitHub issue in the PR description using `closes #<issue-number>`.

## Commit Message Syntax

We follow the ([conventional commits convention](https://www.conventionalcommits.org/en/v1.0.0/)). Please use the following format for your commit messages:

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation only changes
- **style**: Changes that do not affect the meaning of the code (white-space, formatting, missing semi-colons, etc)
- **refactor**: A code change that neither fixes a bug nor adds a feature
- **perf**: A code change that improves performance
- **test**: Adding missing tests or correcting existing tests
- **chore**: Changes to the build process or auxiliary tools and libraries such as documentation generation

Example:

```
fix(tooltip): allow 'null' and 'undefined' as values for tooltip

The documentation says that falsy values are accepted,
but in strict mode, only the empty string could actually be passed.

```

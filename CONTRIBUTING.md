# Contributing to DanceConnect

Thank you for your interest in contributing to DanceConnect! This document provides guidelines and instructions for contributing.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Branching Strategy](#branching-strategy)
- [Commit Messages](#commit-messages)
- [Pull Request Process](#pull-request-process)
- [Code Style](#code-style)

## 📜 Code of Conduct

Please be respectful and constructive in all interactions. We're building a community for dancers!

## 🚀 Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/YOUR_USERNAME/danceconnect.git
   cd danceconnect
   ```
3. **Add upstream remote**:
   ```bash
   git remote add upstream https://github.com/ORIGINAL_OWNER/danceconnect.git
   ```
4. **Install dependencies**:
   ```bash
   npm install
   ```
5. **Create a branch** for your work:
   ```bash
   git checkout -b feature/your-feature-name
   ```

## 🔄 Development Workflow

1. **Sync with upstream** before starting work:
   ```bash
   git fetch upstream
   git checkout develop
   git merge upstream/develop
   ```

2. **Create a feature branch**:
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes** and test thoroughly

4. **Commit your changes** with descriptive messages

5. **Push to your fork**:
   ```bash
   git push origin feature/your-feature-name
   ```

6. **Create a Pull Request** on GitHub

## 🌿 Branching Strategy

We use a modified Git Flow strategy:

### Main Branches

| Branch | Purpose |
|--------|---------|
| `main` | Production-ready code. Protected branch. |
| `develop` | Integration branch for features. |

### Supporting Branches

| Branch Type | Naming Convention | Example |
|-------------|-------------------|---------|
| Feature | `feature/description` | `feature/partner-matching` |
| Bug Fix | `bugfix/description` | `bugfix/login-redirect` |
| Hotfix | `hotfix/description` | `hotfix/critical-auth-fix` |
| Release | `release/version` | `release/v1.0.0` |

### Branch Rules

- **Never commit directly to `main`**
- All features branch from `develop`
- Hotfixes branch from `main` and merge to both `main` and `develop`
- Delete branches after merging

## 💬 Commit Messages

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification.

### Format

```
type(scope): short description

[optional body]

[optional footer]
```

### Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `style` | Code style changes (formatting, semicolons, etc.) |
| `refactor` | Code refactoring |
| `test` | Adding or updating tests |
| `chore` | Maintenance tasks |
| `perf` | Performance improvements |

### Examples

```bash
feat(search): add tempo-based song filtering

fix(auth): resolve login redirect issue on mobile

docs(readme): update installation instructions

refactor(api): simplify MusicBrainz integration

chore(deps): update Next.js to v14.0.4
```

## 🔀 Pull Request Process

### Before Submitting

1. **Update your branch** with the latest from `develop`:
   ```bash
   git fetch upstream
   git rebase upstream/develop
   ```

2. **Run tests** and ensure they pass:
   ```bash
   npm run lint
   npm run build
   ```

3. **Update documentation** if needed

### PR Requirements

- [ ] Clear, descriptive title
- [ ] Description of changes made
- [ ] Reference any related issues
- [ ] All tests passing
- [ ] No merge conflicts
- [ ] Code follows style guidelines

### PR Template

```markdown
## Description
Brief description of the changes.

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Related Issues
Fixes #123

## Testing
Describe how you tested these changes.

## Screenshots (if applicable)
Add screenshots for UI changes.
```

### Review Process

1. At least one approval required
2. All CI checks must pass
3. No unresolved conversations
4. Squash and merge preferred

## 🎨 Code Style

### TypeScript/JavaScript

- Use TypeScript for all new code
- Use ES6+ features
- Prefer `const` over `let`
- Use meaningful variable names
- Add types to all function parameters and returns

### React/Next.js

- Use functional components with hooks
- Use server components where possible
- Keep components small and focused
- Extract reusable logic into hooks

### CSS/Tailwind

- Use Tailwind utility classes
- Follow mobile-first responsive design
- Keep custom CSS minimal
- Use CSS variables for theming

### File Naming

- Components: `PascalCase.tsx`
- Utilities: `camelCase.ts`
- Pages: `page.tsx` (Next.js App Router convention)
- Styles: `kebab-case.css`

## 🧪 Testing

- Write tests for new features
- Update tests when modifying existing code
- Aim for meaningful coverage, not 100%

## 📞 Questions?

Feel free to open an issue for:
- Feature requests
- Bug reports
- General questions

---

Thank you for contributing to DanceConnect! 🎉

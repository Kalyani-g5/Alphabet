# Prettier Auto-Format Setup

This project is now configured with Prettier for automatic code formatting.

## 🎯 What's Configured

### Auto-Format on Save

- **VS Code**: Files automatically format when you save (Ctrl/Cmd + S)
- **Supported files**: `.js`, `.jsx`, `.ts`, `.tsx`, `.json`, `.css`, `.md`

### Pre-commit Hooks

- Code is automatically formatted before every git commit
- Prevents unformatted code from being committed

## 🛠 Available Scripts

```bash
# Format all files manually
npm run format

# Check if files need formatting (without changing them)
npm run format:check

# Run ESLint (code quality checks)
npm run lint

# Fix ESLint issues automatically
npm run lint:fix
```

## ⚙️ Configuration Files

- **`.prettierrc.json`** - Prettier formatting rules
- **`.prettierignore`** - Files to exclude from formatting
- **`.vscode/settings.json`** - VS Code auto-format settings
- **`.husky/pre-commit`** - Git pre-commit hook

## 🎨 Formatting Rules

- **Single quotes** for strings
- **Semicolons** required
- **Trailing commas** in ES5 contexts
- **Print width**: 100 characters
- **Tab width**: 2 spaces
- **Arrow parentheses**: always use parentheses

## 🚀 Usage Tips

1. **Auto-format**: Just save your files in VS Code - they'll format automatically
2. **Manual format**: Use `Shift + Alt + F` (or `Shift + Option + F` on Mac)
3. **Check formatting**: Run `npm run format:check` before committing
4. **Git integration**: Pre-commit hooks ensure formatted code is always committed

## 🔧 VS Code Extensions

Install these recommended extensions:

- **Prettier - Code formatter** (`esbenp.prettier-vscode`)
- **ESLint** (`ms-vscode.vscode-eslint`)

## 📝 Example

Before formatting:

```typescript
const example = { name: 'test', value: 123, array: [1, 2, 3] };
```

After formatting:

```typescript
const example = {
  name: 'test',
  value: 123,
  array: [1, 2, 3],
};
```

## 🐛 Troubleshooting

**Format on save not working?**

1. Install Prettier VS Code extension
2. Restart VS Code
3. Check if `.vscode/settings.json` exists

**Pre-commit hook failing?**

1. Run `npm run format` manually
2. Stage your changes again
3. Try committing

**Want to disable for specific files?**
Add them to `.prettierignore`

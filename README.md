# Sample Playwright MFA Automation

This project demonstrates automated login to a Multi-Factor Authentication (MFA) enabled website (GitHub) using [Playwright](https://playwright.dev/) and TOTP-based 2FA.

## Features

- Automated login to GitHub with username, password, and TOTP-based MFA
- Auth state is saved for reuse in tests
- Environment variables for credentials and secret
- Clean, production-ready setup

## Getting Started

### 1. Clone the Repository

```sh
git clone <your-repo-url>

```

### 2. Install Dependencies

```sh
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory:

```
GITHUB_USER=your_github_username
GITHUB_PASS=your_github_password
GITHUB_MFA_SECRET=your_github_totp_secret
```

- `GITHUB_MFA_SECRET` is the Base32 secret from your GitHub 2FA setup.

### 4. Run the Tests

```sh
npx playwright test --headed
```

## File Structure

```
Sample/
├── tests/
│   └── auth.setup.js      # MFA login and auth state setup
├── .env                   # Environment variables (not committed)
├── playwright.config.js   # Playwright configuration
└── README.md
```

## Notes

- **Security:** Never commit your `.env` file or secrets to version control.
- **2FA Secret:** If your authenticator app and the script generate different codes, reconfigure 2FA on GitHub and update both.
- **Environment Variables:** The `.env` file is used by default. If you have system environment variables set, they may override `.env`.


export const githubGuide = {
  name: "GitHub",
  provider: "GitHub",
  category: "Developer tools",
  description: "Connect your application to GitHub. This guide uses a GitHub App, which is generally preferred for new integrations.",

  prerequisites: [
    "A GitHub account",
    "Access to GitHub Developer settings",
    "A repository or organization for testing",
    "A callback URL for your application",
  ],

  useCases: [
    {
      id: "read",
      label: "Read repository data",
      description: "Read repository metadata and contents from repositories selected during installation.",
      scopes: [
        {
          name: "Metadata: read-only",
          url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
          reason: "Read basic repository and organization metadata.",
          sensitivity: "Read",
        },
        {
          name: "Contents: read-only",
          url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
          reason: "Read files and repository contents.",
          sensitivity: "Read",
        },
      ],
    },
    {
      id: "write",
      label: "Create or update repository content",
      description: "Read repository contents and create or update files.",
      scopes: [
        {
          name: "Contents: read and write",
          url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
          reason: "Read and write repository contents.",
          sensitivity: "Write",
        },
        {
          name: "Metadata: read-only",
          url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
          reason: "Read repository metadata.",
          sensitivity: "Read",
        },
      ],
    },
    {
      id: "delete",
      label: "Manage repository issues",
      description: "Read and manage issues in repositories selected during installation.",
      scopes: [
        {
          name: "Issues: read and write",
          url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
          reason: "Read and manage repository issues.",
          sensitivity: "Write",
        },
        {
          name: "Metadata: read-only",
          url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
          reason: "Read repository metadata.",
          sensitivity: "Read",
        },
      ],
    },
    {
      id: "manage",
      label: "Manage pull requests",
      description: "Read and manage pull requests in repositories selected during installation.",
      scopes: [
        {
          name: "Pull requests: read and write",
          url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
          reason: "Read and manage pull requests.",
          sensitivity: "Write",
        },
        {
          name: "Metadata: read-only",
          url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
          reason: "Read repository metadata.",
          sensitivity: "Read",
        },
      ],
    },
  ],

  steps: [
    {
      title: "Create a GitHub App",
      explanation: "GitHub Apps provide repository-specific permissions and installation-based access.",
      action: "Open Developer settings, select GitHub Apps, and create a new GitHub App.",
      link: "https://github.com/settings/apps",
      linkLabel: "Open GitHub Developer settings",
      warning: "GitHub Apps are generally preferred over OAuth Apps because they support fine-grained permissions and repository selection.",
      code: "",
    },
    {
      title: "Configure app details",
      explanation: "GitHub needs your app name, homepage URL and callback configuration.",
      action: "Enter your app details and configure the callback URL for user authorization.",
      link: "https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/registering-a-github-app",
      linkLabel: "Read GitHub App registration",
      warning: "Keep the client secret and private key secure. Never expose them in frontend code.",
      code: "http://localhost:3000/auth/github/callback",
    },
    {
      title: "Choose repository permissions",
      explanation: "GitHub Apps request specific permissions for repository and organization resources.",
      action: "Open Permissions and events, then select only the repository or account permissions your use case requires.",
      link: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
      linkLabel: "Explore GitHub App permissions",
      warning: "These are GitHub App permissions, not OAuth App scopes. Do not treat the two permission models as interchangeable.",
      code: "",
    },
    {
      title: "Configure installation options",
      explanation: "Installation settings determine whether the app can be installed on individual accounts or organizations.",
      action: "Choose the accounts that can install your app and configure the setup URL if your application needs one.",
      link: "https://docs.github.com/en/apps/using-github-apps/installing-your-own-github-app",
      linkLabel: "Read GitHub App installation guide",
      warning: "An installation only grants access to the repositories selected by the installing user or organization.",
      code: "",
    },
    {
      title: "Build the user authorization flow",
      explanation: "A user can authorize your GitHub App to act on their behalf when your integration needs user context.",
      action: "Use the GitHub App user authorization flow and include a unique state value.",
      link: "https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/user-authorizing",
      linkLabel: "Read user authorization guide",
      warning: "A GitHub App can also act independently through installation access tokens. Choose the token type that matches your integration.",
      code: "https://github.com/login/oauth/authorize",
    },
    {
      title: "Exchange the authorization code",
      explanation: "Your backend exchanges the temporary code for a user access token when using the user authorization flow.",
      action: "Send the authorization code and app credentials to GitHub's access token endpoint from your server.",
      link: "https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/user-authorizing",
      linkLabel: "Read token exchange instructions",
      warning: "Do not expose your client secret or tokens in browser code or a public repository.",
      code: "https://github.com/login/oauth/access_token",
    },
    {
      title: "Install the app and select repositories",
      explanation: "Installation grants the app access to the repositories and permissions selected by the account owner.",
      action: "Install the app on a test account or organization and select the repositories it should access.",
      link: "https://docs.github.com/en/apps/using-github-apps/installing-your-own-github-app",
      linkLabel: "Install your GitHub App",
      warning: "A user authorization token and an installation access token serve different purposes. Use the correct token for each API operation.",
      code: "",
    },
    {
      title: "Test a GitHub API request",
      explanation: "Verify that the app can access the selected repository and perform the required operation.",
      action: "Use the appropriate user or installation access token to call a GitHub REST API endpoint.",
      link: "https://docs.github.com/en/rest",
      linkLabel: "Explore GitHub REST API",
      warning: "Check the installation's repository selection and permission grants if an API request is denied.",
      code: "Authorization: Bearer YOUR_GITHUB_TOKEN",
    },
  ],

  troubleshooting: [
    {
      problem: "redirect_uri mismatch",
      cause: "The callback URL in the authorization request differs from the configured callback URL.",
      solution: "Check the callback URL in GitHub App settings and your authorization request.",
    },
    {
      problem: "Resource not accessible by integration",
      cause: "The GitHub App may not have the required permission or repository access.",
      solution: "Review the app's permissions and confirm the repository is selected in the installation.",
    },
    {
      problem: "Bad credentials",
      cause: "The token may be invalid, expired or incorrectly supplied.",
      solution: "Check the token type, refresh or regenerate it where appropriate, and verify the Authorization header.",
    },
    {
      problem: "Organization installation blocked",
      cause: "The organization may restrict app installations or require administrator approval.",
      solution: "Ask an organization owner to review the app installation request and organization policies.",
    },
  ],

  sources: [
    {
      title: "GitHub Apps and OAuth Apps",
      url: "https://docs.github.com/en/apps/oauth-apps/building-oauth-apps/differences-between-github-apps-and-oauth-apps",
      supports: "Differences between the two app models and when to use each.",
    },
    {
      title: "Register a GitHub App",
      url: "https://docs.github.com/en/apps/creating-github-apps/registering-a-github-app/registering-a-github-app",
      supports: "GitHub App registration and configuration.",
    },
    {
      title: "Choose GitHub App permissions",
      url: "https://docs.github.com/en/apps/creating-github-apps/setting-up-a-github-app/choosing-permissions-for-a-github-app",
      supports: "Repository and account permission settings.",
    },
    {
      title: "User authorization for GitHub Apps",
      url: "https://docs.github.com/en/apps/creating-github-apps/authenticating-with-a-github-app/user-authorizing",
      supports: "User authorization and token exchange.",
    },
    {
      title: "GitHub REST API",
      url: "https://docs.github.com/en/rest",
      supports: "API endpoints for testing the integration.",
    },
  ],
};

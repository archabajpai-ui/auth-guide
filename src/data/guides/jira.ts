
export const jiraGuide = {
  name: "Jira",
  provider: "Atlassian",
  category: "Developer tools",
  description: "Connect to Jira Cloud using Atlassian OAuth 2.0 three-legged authorization (3LO).",

  prerequisites: [
    "An Atlassian account",
    "Access to the Atlassian developer console",
    "A Jira Cloud site for testing",
    "A callback URL for your application",
  ],

  useCases: [
    {
      id: "read",
      label: "Read issues and projects",
      description: "Read Jira issues, projects and user information available to the authorizing user.",
      scopes: [
        {
          name: "read:jira-work",
          url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
          reason: "Read Jira project and issue data.",
          sensitivity: "Read",
        },
        {
          name: "read:jira-user",
          url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
          reason: "View user information available to the authorizing user.",
          sensitivity: "Read",
        },
      ],
    },
    {
      id: "write",
      label: "Create or update issues",
      description: "Read issue data and create or edit issues.",
      scopes: [
        {
          name: "read:jira-work",
          url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
          reason: "Read Jira issue and project data.",
          sensitivity: "Read",
        },
        {
          name: "write:jira-work",
          url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
          reason: "Create and edit issues, comments and worklogs.",
          sensitivity: "Write",
        },
      ],
    },
    {
      id: "delete",
      label: "Delete issues",
      description: "Delete Jira issues where the user and project permissions allow it.",
      scopes: [
        {
          name: "read:jira-work",
          url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
          reason: "Read issue data before performing operations.",
          sensitivity: "Read",
        },
        {
          name: "write:jira-work",
          url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
          reason: "Includes issue deletion as documented for this classic scope.",
          sensitivity: "Write",
        },
      ],
    },
    {
      id: "manage",
      label: "Manage projects",
      description: "Read project information and manage project settings.",
      scopes: [
        {
          name: "read:jira-work",
          url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
          reason: "Read project and issue data.",
          sensitivity: "Read",
        },
        {
          name: "manage:jira-project",
          url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
          reason: "Create and edit project settings and project-level objects.",
          sensitivity: "Write",
        },
      ],
    },
  ],

  steps: [
    {
      title: "Create an Atlassian developer app",
      explanation: "Atlassian OAuth apps are created and managed in the developer console.",
      action: "Open the developer console and create a new app.",
      link: "https://developer.atlassian.com/console/myapps/",
      linkLabel: "Open Atlassian developer console",
      warning: "This guide covers Jira Cloud OAuth 2.0 (3LO), not Jira Data Center, Forge or Connect authentication.",
      code: "",
    },
    {
      title: "Add the Jira API product",
      explanation: "Your app needs access to the Jira API product to call Jira Cloud endpoints.",
      action: "Open the app's product settings and add Jira API.",
      link: "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/",
      linkLabel: "Read Jira 3LO setup guide",
      warning: "Confirm that your target Jira environment is Jira Cloud.",
      code: "",
    },
    {
      title: "Configure the callback URL",
      explanation: "Atlassian redirects the user to your callback after authorization.",
      action: "Add your application's callback URL in the app's authorization settings.",
      link: "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/",
      linkLabel: "Review redirect URL configuration",
      warning: "The redirect URL must match the registered URL.",
      code: "http://localhost:3000/auth/jira/callback",
    },
    {
      title: "Choose Jira scopes",
      explanation: "Scopes control the API operations your app can request on behalf of a user.",
      action: "Review the Jira REST API operations you need and add their corresponding scopes in the developer console.",
      link: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
      linkLabel: "Explore Jira OAuth scopes",
      warning: "Jira permissions still apply. OAuth scopes do not override a user's project or issue permissions.",
      code: "",
    },
    {
      title: "Build the authorization URL",
      explanation: "The user is redirected to Atlassian to approve your app's requested access.",
      action: "Construct the authorization URL with your client ID, redirect URI, response type, scopes and state.",
      link: "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/",
      linkLabel: "Read authorization flow",
      warning: "Use a unique state value and validate it when the user returns.",
      code: "https://auth.atlassian.com/authorize",
    },
    {
      title: "Exchange the authorization code",
      explanation: "Your backend exchanges the authorization code for an access token.",
      action: "Send the code, client credentials and redirect URI to Atlassian's token endpoint.",
      link: "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/",
      linkLabel: "Read token exchange instructions",
      warning: "Keep the client secret and tokens on your server.",
      code: "https://auth.atlassian.com/oauth/token",
    },
    {
      title: "Discover the accessible Jira site",
      explanation: "A user may have access to more than one Atlassian site. Your app needs to identify the site to use.",
      action: "Use the accessible resources endpoint and select the Jira Cloud site for your API requests.",
      link: "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/",
      linkLabel: "Read accessible resources guidance",
      warning: "Use the cloud ID returned for the selected site when constructing Jira API URLs.",
      code: "https://api.atlassian.com/oauth/token/accessible-resources",
    },
    {
      title: "Test a Jira API request",
      explanation: "Verify that the token and selected site can access the operation required by your integration.",
      action: "Call a Jira REST API endpoint using the selected cloud ID and granted access token.",
      link: "https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/",
      linkLabel: "Explore Jira REST API",
      warning: "A successful OAuth flow does not guarantee access to every project or issue.",
      code: "Authorization: Bearer YOUR_ACCESS_TOKEN",
    },
  ],

  troubleshooting: [
    {
      problem: "invalid_scope",
      cause: "The requested scope is invalid or has not been configured for the app.",
      solution: "Check the exact scope names and confirm they are enabled in the developer console.",
    },
    {
      problem: "redirect_uri mismatch",
      cause: "The callback URL in the request differs from the registered URL.",
      solution: "Compare the redirect URL in the app settings and authorization request.",
    },
    {
      problem: "No accessible Jira resources",
      cause: "The authorizing user may not have access to a Jira Cloud site, or the app may lack required access.",
      solution: "Confirm the user has access to the Jira site and check the accessible resources response.",
    },
    {
      problem: "403 Forbidden",
      cause: "The user may lack Jira project permissions or the token may lack a required scope.",
      solution: "Check both the granted OAuth scopes and the user's Jira permissions for the requested resource.",
    },
  ],

  sources: [
    {
      title: "Jira OAuth 2.0 (3LO) apps",
      url: "https://developer.atlassian.com/cloud/jira/platform/oauth-2-3lo-apps/",
      supports: "App setup, authorization and token exchange.",
    },
    {
      title: "Jira OAuth scopes",
      url: "https://developer.atlassian.com/cloud/jira/platform/scopes-for-oauth-2-3LO-and-forge-apps/",
      supports: "Classic and granular Jira scopes.",
    },
    {
      title: "Jira REST API",
      url: "https://developer.atlassian.com/cloud/jira/platform/rest/v3/intro/",
      supports: "Jira Cloud API requests and endpoints.",
    },
  ],
};


export const slackGuide = {
  name: "Slack",
  provider: "Slack",
  category: "Communication",
  description: "Connect your application to Slack using Slack's OAuth 2.0 V2 flow.",

  prerequisites: [
    "A Slack account",
    "Access to the Slack API dashboard",
    "A Slack app created for your workspace",
    "A public HTTPS redirect URL for production, or localhost for development",
  ],

  useCases: [
    {
      id: "read",
      label: "Read public channel messages",
      description: "Read messages and channel information in public channels the app can access.",
      scopes: [
        {
          name: "channels:read",
          url: "https://api.slack.com/scopes/channels:read",
          reason: "View basic information about public channels.",
          sensitivity: "Read",
        },
        {
          name: "channels:history",
          url: "https://api.slack.com/scopes/channels:history",
          reason: "View messages and events in public channels the app has access to.",
          sensitivity: "Read",
        },
      ],
    },
    {
      id: "write",
      label: "Send messages",
      description: "Post messages as your Slack app.",
      scopes: [
        {
          name: "chat:write",
          url: "https://api.slack.com/scopes/chat:write",
          reason: "Send messages as the app to conversations it can access.",
          sensitivity: "Write",
        },
      ],
    },
    {
      id: "delete",
      label: "Manage messages",
      description: "Read and manage messages, including deleting messages posted by the app.",
      scopes: [
        {
          name: "chat:write",
          url: "https://api.slack.com/scopes/chat:write",
          reason: "Allows the app to send and manage its own messages where supported.",
          sensitivity: "Write",
        },
        {
          name: "channels:history",
          url: "https://api.slack.com/scopes/channels:history",
          reason: "Read message history in accessible public channels.",
          sensitivity: "Read",
        },
      ],
    },
    {
      id: "manage",
      label: "Manage workspace data",
      description: "Read channel information and send messages.",
      scopes: [
        {
          name: "channels:read",
          url: "https://api.slack.com/scopes/channels:read",
          reason: "View public channel information.",
          sensitivity: "Read",
        },
        {
          name: "chat:write",
          url: "https://api.slack.com/scopes/chat:write",
          reason: "Send messages as the app.",
          sensitivity: "Write",
        },
      ],
    },
  ],

  steps: [
    {
      title: "Create a Slack app",
      explanation: "Slack apps define the identity and permissions of your integration.",
      action: "Open the Slack API dashboard, choose Create New App, and select the appropriate workspace or app manifest option.",
      link: "https://api.slack.com/apps",
      linkLabel: "Open Slack API dashboard",
      warning: "Choose the workspace where you want to develop and test the integration.",
      code: "",
    },
    {
      title: "Configure OAuth settings",
      explanation: "Slack uses OAuth & Permissions to manage redirect URLs and requested scopes.",
      action: "Open your app's OAuth & Permissions page and add your callback URL under Redirect URLs.",
      link: "https://api.slack.com/authentication/oauth-v2",
      linkLabel: "Read Slack OAuth documentation",
      warning: "The redirect URL in your authorization request must match a registered URL.",
      code: "http://localhost:3000/auth/slack/callback",
    },
    {
      title: "Choose OAuth scopes",
      explanation: "Scopes determine what your app can do after a user authorizes it.",
      action: "Under OAuth & Permissions, add only the bot token scopes required for your selected use case.",
      link: "https://api.slack.com/scopes",
      linkLabel: "Explore Slack scopes",
      warning: "Slack distinguishes bot token scopes from user token scopes. Choose the correct section for your integration.",
      code: "",
    },
    {
      title: "Configure app details",
      explanation: "Your app's name, description and display information help users understand the integration.",
      action: "Open Basic Information and configure the app details required for your project.",
      link: "https://api.slack.com/apps",
      linkLabel: "Manage your Slack app",
      warning: "Keep your app credentials private. Do not commit client secrets to source control.",
      code: "",
    },
    {
      title: "Implement the authorization request",
      explanation: "Slack's OAuth V2 flow redirects a user to Slack to review and approve the requested access.",
      action: "Build the authorization URL using your client ID, redirect URI, scopes and a unique state value.",
      link: "https://api.slack.com/authentication/oauth-v2",
      linkLabel: "Read OAuth V2 flow",
      warning: "Validate the returned state value to protect against request forgery.",
      code: "https://slack.com/oauth/v2/authorize",
    },
    {
      title: "Exchange the authorization code",
      explanation: "After approval, Slack redirects to your callback with a temporary authorization code.",
      action: "Exchange the code from your server using Slack's OAuth V2 access endpoint.",
      link: "https://api.slack.com/methods/oauth.v2.access",
      linkLabel: "Read token exchange API",
      warning: "Perform the token exchange on your server, not in browser code.",
      code: "https://slack.com/api/oauth.v2.access",
    },
    {
      title: "Install and test your app",
      explanation: "The app must be installed in a workspace before it can use its granted bot permissions.",
      action: "Complete installation, securely store the returned token, and test an API method matching your use case.",
      link: "https://api.slack.com/methods",
      linkLabel: "Explore Slack API methods",
      warning: "A scope does not automatically make every conversation accessible. Channel membership and Slack access rules still apply.",
      code: "Authorization: Bearer YOUR_SLACK_BOT_TOKEN",
    },
  ],

  troubleshooting: [
    {
      problem: "redirect_uri did not match",
      cause: "The callback URL in the authorization request differs from the URL registered in Slack.",
      solution: "Compare both URLs carefully, including protocol, path, port and trailing slash.",
    },
    {
      problem: "missing_scope",
      cause: "The API method requires a scope that the installed app does not have.",
      solution: "Add the required scope in OAuth & Permissions and reinstall or reauthorize the app.",
    },
    {
      problem: "not_in_channel",
      cause: "The bot is not a member of the channel it is trying to access.",
      solution: "Invite the bot to the channel and confirm that the app has the necessary permissions.",
    },
    {
      problem: "invalid_auth",
      cause: "The token is missing, invalid, expired or revoked.",
      solution: "Check the stored token and complete authorization again if necessary.",
    },
  ],

  sources: [
    {
      title: "Slack OAuth V2",
      url: "https://api.slack.com/authentication/oauth-v2",
      supports: "Slack's OAuth authorization flow.",
    },
    {
      title: "Slack OAuth scopes",
      url: "https://api.slack.com/scopes",
      supports: "Available permissions and scope descriptions.",
    },
    {
      title: "OAuth V2 access method",
      url: "https://api.slack.com/methods/oauth.v2.access",
      supports: "Exchanging authorization codes for tokens.",
    },
    {
      title: "Slack API methods",
      url: "https://api.slack.com/methods",
      supports: "Available API methods for testing an integration.",
    },
  ],
};


export const notionGuide = {
  name: "Notion",
  provider: "Notion",
  category: "Productivity",
  description: "Connect a public Notion integration using Notion's OAuth authorization flow.",

  prerequisites: [
    "A Notion account",
    "Access to the Notion integrations dashboard",
    "A public integration for connecting other users' workspaces",
    "A callback URL for your application",
  ],

  useCases: [
    {
      id: "read",
      label: "Read workspace content",
      description: "Read pages and databases shared with the integration.",
      scopes: [
        {
          name: "Read content",
          url: "https://developers.notion.com/reference/capabilities",
          reason: "Allows the integration to read content that has been shared with it.",
          sensitivity: "Read",
        },
      ],
    },
    {
      id: "write",
      label: "Create or update content",
      description: "Create pages and update content shared with the integration.",
      scopes: [
        {
          name: "Read content",
          url: "https://developers.notion.com/reference/capabilities",
          reason: "Read existing content when needed by your integration.",
          sensitivity: "Read",
        },
        {
          name: "Update content",
          url: "https://developers.notion.com/reference/capabilities",
          reason: "Update pages and content shared with the integration.",
          sensitivity: "Write",
        },
        {
          name: "Insert content",
          url: "https://developers.notion.com/reference/capabilities",
          reason: "Create new pages and content in locations shared with the integration.",
          sensitivity: "Write",
        },
      ],
    },
    {
      id: "delete",
      label: "Archive content",
      description: "Archive pages that the integration is allowed to manage.",
      scopes: [
        {
          name: "Update content",
          url: "https://developers.notion.com/reference/capabilities",
          reason: "Update page properties and archive pages where permitted.",
          sensitivity: "Write",
        },
      ],
    },
    {
      id: "manage",
      label: "Manage workspace content",
      description: "Read, create and update content shared with the integration.",
      scopes: [
        {
          name: "Read content",
          url: "https://developers.notion.com/reference/capabilities",
          reason: "Read shared pages and databases.",
          sensitivity: "Read",
        },
        {
          name: "Update content",
          url: "https://developers.notion.com/reference/capabilities",
          reason: "Update shared content.",
          sensitivity: "Write",
        },
        {
          name: "Insert content",
          url: "https://developers.notion.com/reference/capabilities",
          reason: "Create pages and content.",
          sensitivity: "Write",
        },
      ],
    },
  ],

  steps: [
    {
      title: "Create a Notion integration",
      explanation: "Notion integrations define how your application connects to a workspace.",
      action: "Open the integrations dashboard and create a new integration.",
      link: "https://www.notion.so/profile/integrations",
      linkLabel: "Open Notion integrations",
      warning: "Use a public integration if other users need to connect their own workspaces through OAuth. Internal integrations use a different token-based setup.",
      code: "",
    },
    {
      title: "Configure integration details",
      explanation: "Notion requires basic information about your integration before it can be used.",
      action: "Set the integration name, associated workspace, logo and other requested details.",
      link: "https://developers.notion.com/docs/create-a-notion-integration",
      linkLabel: "Read integration setup guide",
      warning: "The workspace selected during setup is important for testing and managing the integration.",
      code: "",
    },
    {
      title: "Set integration capabilities",
      explanation: "Capabilities determine whether the integration can read, insert or update content.",
      action: "Open the integration's configuration and enable only the capabilities required by your use case.",
      link: "https://developers.notion.com/reference/capabilities",
      linkLabel: "Review Notion capabilities",
      warning: "A capability does not grant access to every page. Users must also share the relevant pages or databases with the integration.",
      code: "",
    },
    {
      title: "Configure the OAuth redirect URL",
      explanation: "Notion redirects users to your application after they approve the integration.",
      action: "Add your application's callback URL in the integration's OAuth settings.",
      link: "https://developers.notion.com/docs/authorization",
      linkLabel: "Read Notion authorization guide",
      warning: "The redirect URL must match the URL registered in your integration settings.",
      code: "http://localhost:3000/auth/notion/callback",
    },
    {
      title: "Build the authorization URL",
      explanation: "The user is redirected to Notion to choose a workspace and approve the requested access.",
      action: "Create the authorization URL using your client ID, redirect URI and response type.",
      link: "https://developers.notion.com/docs/authorization",
      linkLabel: "Read authorization flow",
      warning: "Use a unique state value and validate it when the user returns to your callback.",
      code: "https://api.notion.com/v1/oauth/authorize",
    },
    {
      title: "Exchange the authorization code",
      explanation: "Your server exchanges the returned authorization code for an access token.",
      action: "Send the code and integration credentials to Notion's token endpoint from your backend.",
      link: "https://developers.notion.com/reference/post-token",
      linkLabel: "Read token endpoint reference",
      warning: "Keep the integration secret and access token on the server. Do not expose them in frontend code.",
      code: "https://api.notion.com/v1/oauth/token",
    },
    {
      title: "Share content and test access",
      explanation: "Notion integrations can only access pages and databases that have been shared with them.",
      action: "Share a test page or database with the integration, then test the relevant Notion API endpoints.",
      link: "https://developers.notion.com/reference/intro",
      linkLabel: "Explore Notion API",
      warning: "Successful OAuth authorization does not automatically grant access to every page in a workspace.",
      code: "Authorization: Bearer YOUR_NOTION_ACCESS_TOKEN",
    },
  ],

  troubleshooting: [
    {
      problem: "redirect_uri mismatch",
      cause: "The callback URL does not match the URL configured in the integration.",
      solution: "Check the registered redirect URL and the authorization request for exact matches.",
    },
    {
      problem: "unauthorized",
      cause: "The integration credentials or access token are invalid.",
      solution: "Verify the integration credentials and repeat the authorization flow if needed.",
    },
    {
      problem: "object_not_found",
      cause: "The requested page or database may not be shared with the integration, or the identifier may be incorrect.",
      solution: "Share the resource with the integration and verify the page or database ID.",
    },
    {
      problem: "insufficient permissions",
      cause: "The integration does not have the capability required for the API operation.",
      solution: "Enable the required capability in the integration settings and reauthorize if necessary.",
    },
  ],

  sources: [
    {
      title: "Notion authorization",
      url: "https://developers.notion.com/docs/authorization",
      supports: "Public integration OAuth flow.",
    },
    {
      title: "Notion integration capabilities",
      url: "https://developers.notion.com/reference/capabilities",
      supports: "Read, insert and update capabilities.",
    },
    {
      title: "Create a Notion integration",
      url: "https://developers.notion.com/docs/create-a-notion-integration",
      supports: "Integration creation and configuration.",
    },
    {
      title: "Notion token endpoint",
      url: "https://developers.notion.com/reference/post-token",
      supports: "Exchanging an authorization code for an access token.",
    },
  ],
};

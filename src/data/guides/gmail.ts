
export const gmailGuide = {
  name: "Gmail",
  provider: "Google",
  category: "Communication",
  description:
    "Connect your application to Gmail using Google's OAuth 2.0 authorization flow.",

  prerequisites: [
    "A Google account",
    "Access to Google Cloud Console",
    "A Google Cloud project with the Gmail API enabled",
    "A registered application with an appropriate OAuth client",
  ],

  useCases: [
    {
      id: "read",
      label: "Read emails",
      description: "Read messages and email settings.",
      scopes: [
        {
          name: "gmail.readonly",
          url: "https://www.googleapis.com/auth/gmail.readonly",
          reason: "Allows your application to view Gmail messages and settings.",
          sensitivity: "Restricted",
        },
      ],
    },
    {
      id: "send",
      label: "Send emails",
      description: "Send emails on behalf of the user.",
      scopes: [
        {
          name: "gmail.send",
          url: "https://www.googleapis.com/auth/gmail.send",
          reason: "Allows your application to send email messages.",
          sensitivity: "Sensitive",
        },
      ],
    },
    {
      id: "drafts",
      label: "Manage drafts",
      description: "Create, view, update and send drafts.",
      scopes: [
        {
          name: "gmail.compose",
          url: "https://www.googleapis.com/auth/gmail.compose",
          reason: "Allows your application to manage drafts and send messages.",
          sensitivity: "Restricted",
        },
      ],
    },
    {
      id: "modify",
      label: "Manage emails",
      description: "Read, compose, send and modify mailbox data.",
      scopes: [
        {
          name: "gmail.modify",
          url: "https://www.googleapis.com/auth/gmail.modify",
          reason: "Allows your application to manage Gmail messages, excluding permanent deletion.",
          sensitivity: "Restricted",
        },
      ],
    },
  ],

  steps: [
    {
      title: "Create a Google Cloud project",
      explanation:
        "A Cloud project is the container that holds your API configuration and OAuth credentials.",
      action:
        "Open Google Cloud Console, create a project or select an existing one.",
      link: "https://console.cloud.google.com/projectcreate",
      linkLabel: "Open Google Cloud Console",
      warning: "",
      code: "",
    },
    {
      title: "Enable the Gmail API",
      explanation:
        "Your project must enable the Gmail API before it can make Gmail API requests.",
      action:
        "Open the API Library, search for Gmail API and select Enable.",
      link: "https://console.cloud.google.com/apis/library/gmail.googleapis.com",
      linkLabel: "Open Gmail API",
      warning: "",
      code: "",
    },
    {
      title: "Configure the OAuth consent screen",
      explanation:
        "Google uses this configuration to identify your application and explain the access it requests.",
      action:
        "Open Google Auth Platform. Configure your app's branding, audience and data access. Add only the scopes your integration requires.",
      link: "https://console.cloud.google.com/auth/branding",
      linkLabel: "Configure OAuth branding",
      warning:
        "External applications requesting sensitive or restricted scopes may need Google's verification. Testing-mode restrictions also apply.",
      code: "",
    },
    {
      title: "Create OAuth client credentials",
      explanation:
        "The OAuth client ID identifies your application to Google's authorization server.",
      action:
        "Open Google Auth Platform > Clients. Create a client using the Web application type if you're building a server-side web application.",
      link: "https://console.cloud.google.com/auth/clients",
      linkLabel: "Create OAuth client",
      warning:
        "Choose the client type that matches your application platform. Do not use a web client for a native mobile or desktop application.",
      code: "",
    },
    {
      title: "Configure the redirect URI",
      explanation:
        "Google sends the user back to this endpoint after they approve or deny access.",
      action:
        "Add your server callback endpoint under Authorized redirect URIs.",
      link: "https://developers.google.com/identity/protocols/oauth2/web-server",
      linkLabel: "Read redirect URI requirements",
      warning:
        "The redirect URI in your authorization request must exactly match a registered URI, including protocol and trailing slash.",
      code: "http://localhost:3000/auth/google/callback",
    },
    {
      title: "Implement authorization",
      explanation:
        "Redirect the user to Google's authorization server with your client ID, requested scopes and redirect URI.",
      action:
        "Use the authorization code flow. Include a unique state value and request offline access if your server needs to refresh tokens later.",
      link: "https://developers.google.com/identity/protocols/oauth2/web-server",
      linkLabel: "Read authorization flow",
      warning:
        "Validate the returned state value before processing the authorization response.",
      code: "https://accounts.google.com/o/oauth2/v2/auth",
    },
    {
      title: "Exchange the authorization code",
      explanation:
        "Your server exchanges the one-time authorization code for an access token and, when offline access is granted, a refresh token.",
      action:
        "Send the authorization code to Google's token endpoint from your server using your OAuth client credentials.",
      link: "https://developers.google.com/workspace/gmail/api/auth/web-server",
      linkLabel: "Read token exchange instructions",
      warning:
        "Never expose your client secret or refresh token in browser code or a public repository.",
      code: "https://oauth2.googleapis.com/token",
    },
    {
      title: "Test your Gmail integration",
      explanation:
        "Verify that the user granted the expected permissions and that your application can make the intended API request.",
      action:
        "Use the access token in an Authorization: Bearer header and test an appropriate Gmail API endpoint.",
      link: "https://developers.google.com/workspace/gmail/api/reference/rest",
      linkLabel: "Explore Gmail API methods",
      warning:
        "Handle insufficient permissions, revoked consent and expired access tokens in your application.",
      code: "Authorization: Bearer YOUR_ACCESS_TOKEN",
    },
  ],

  troubleshooting: [
    {
      problem: "redirect_uri_mismatch",
      cause: "The redirect URI in your OAuth request does not exactly match the URI registered in Google Cloud.",
      solution: "Check the protocol, domain, port, path and trailing slash in both locations.",
    },
    {
      problem: "access_denied",
      cause: "The user denied the requested permissions or the application is restricted.",
      solution: "Review the OAuth consent screen, app publishing status and requested permissions.",
    },
    {
      problem: "invalid_grant",
      cause: "The authorization code or refresh token may be expired, revoked or already used.",
      solution: "Restart the authorization flow and securely store newly issued tokens.",
    },
    {
      problem: "insufficient authentication scopes",
      cause: "The access token does not contain the Gmail permission required by the API request.",
      solution: "Request the required Gmail scope and have the user authorize the application again.",
    },
  ],

  sources: [
    {
      title: "Gmail API authentication",
      url: "https://developers.google.com/workspace/gmail/api/auth/web-server",
      supports: "OAuth client creation, authorization and token exchange.",
    },
    {
      title: "Gmail API scopes",
      url: "https://developers.google.com/workspace/gmail/api/auth/scopes",
      supports: "Gmail permission scopes and their sensitivity.",
    },
    {
      title: "Google OAuth web server flow",
      url: "https://developers.google.com/identity/protocols/oauth2/web-server",
      supports: "Redirect URIs, authorization parameters and token handling.",
    },
    {
      title: "Gmail authentication troubleshooting",
      url: "https://developers.google.com/workspace/gmail/api/troubleshoot-authentication-authorization",
      supports: "Common authentication and authorization errors.",
    },
  ],
};

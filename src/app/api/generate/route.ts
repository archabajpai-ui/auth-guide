
import { GoogleGenAI } from "@google/genai";
import { NextResponse } from "next/server";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const guideSchema = {
  type: "OBJECT",
  properties: {
    appName: { type: "STRING" },
    summary: { type: "STRING" },
    prerequisites: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
    steps: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          explanation: { type: "STRING" },
          action: { type: "STRING" },
          code: { type: "STRING" },
          warning: { type: "STRING" },
        },
        required: ["title", "explanation", "action", "code", "warning"],
      },
    },
    troubleshooting: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          problem: { type: "STRING" },
          cause: { type: "STRING" },
          solution: { type: "STRING" },
        },
        required: ["problem", "cause", "solution"],
      },
    },
    sources: {
      type: "ARRAY",
      items: {
        type: "OBJECT",
        properties: {
          title: { type: "STRING" },
          url: { type: "STRING" },
          supports: { type: "STRING" },
        },
        required: ["title", "url", "supports"],
      },
    },
    confidence: {
      type: "STRING",
      enum: ["High", "Medium", "Low"],
    },
    limitations: {
      type: "ARRAY",
      items: { type: "STRING" },
    },
  },
  required: [
    "appName",
    "summary",
    "prerequisites",
    "steps",
    "troubleshooting",
    "sources",
    "confidence",
    "limitations",
  ],
};

type ApplicationValidation = {
  status: "verified" | "ambiguous" | "not_found";
  appName: string;
  officialWebsite: string;
  oauthDocumentation: string;
  reason: string;
};

function isApplicationValidation(
  value: unknown
): value is ApplicationValidation {
  if (!value || typeof value !== "object") {
    return false;
  }

  const validation = value as Record<string, unknown>;

  return (
    (validation.status === "verified" ||
      validation.status === "ambiguous" ||
      validation.status === "not_found") &&
    typeof validation.appName === "string" &&
    typeof validation.officialWebsite === "string" &&
    typeof validation.oauthDocumentation === "string" &&
    typeof validation.reason === "string"
  );
}

async function validateApplication(
  appName: string
): Promise<ApplicationValidation> {
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: `
      Investigate this application: "${appName}".

      Determine whether it is a real software application with
      an identifiable official developer platform and OAuth
      documentation.

      Use Google Search to investigate.

      Return JSON with:
      {
        "status": "verified" | "ambiguous" | "not_found",
        "appName": "identified application name",
        "officialWebsite": "official website URL or empty string",
        "oauthDocumentation": "official OAuth documentation URL or empty string",
        "reason": "brief explanation"
      }

      Rules:
      - verified: credible official OAuth documentation was found.
      - ambiguous: multiple applications could match the name.
      - not_found: no credible application or official OAuth
        documentation could be identified.
      - Never invent URLs.
      - A generic OAuth tutorial is not official app documentation.
    `,
    config: {
      responseMimeType: "application/json",
      tools: [{ googleSearch: {} }],
    },
  });

  if (!response.text) {
    throw new Error("Application validation failed.");
  }

  const validation: unknown = JSON.parse(response.text);
  if (!isApplicationValidation(validation)) {
    throw new Error("Application validation returned an invalid response.");
  }

  return validation;
}

export async function POST(request: Request) {
  try {
    const body: unknown = await request.json();
    const appName =
      body &&
      typeof body === "object" &&
      "appName" in body &&
      typeof body.appName === "string"
        ? body.appName
        : "";
    const useCase =
      body &&
      typeof body === "object" &&
      "useCase" in body &&
      typeof body.useCase === "string"
        ? body.useCase
        : "";

    if (!appName.trim()) {
      return NextResponse.json(
        { error: "Please enter an application name." },
        { status: 400 }
      );
    }

    const validUseCases = [
      "Read data",
      "Create or update data",
      "Delete data",
      "Manage account settings",
    ];
    if (!validUseCases.includes(useCase)) {
      return NextResponse.json(
        { error: "Please choose a valid use case." },
        { status: 400 }
      );
    }

    const validation = await validateApplication(appName.trim());

    if (validation.status !== "verified") {
      return NextResponse.json({
        status: validation.status,
        message: validation.reason,
        guide: null,
      });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `
        Create a practical OAuth setup guide for ${appName}.

        Developer's intended use case: ${useCase || "General integration"}

        Write for independent developers who may be new to OAuth.
        Explain technical terms in simple language.

        Tailor the guide to the selected use case:
        - Recommend only the permissions needed for this task.
        - Explain why each permission is needed.
        - Include relevant API examples where officially documented.
        - Explain any additional permissions or restrictions.
        - Do not recommend unnecessary access.

        Include:
        - Prerequisites
        - Clear, numbered setup steps
        - Exact dashboard actions where documented
        - Relevant code examples
        - Common errors and solutions
      `,
      config: {
        responseMimeType: "application/json",
        responseJsonSchema: guideSchema,
        tools: [{ googleSearch: {} }],
      },
    });

    if (!response.text) {
      throw new Error("Gemini returned an empty response.");
    }

    const guide = JSON.parse(response.text);

    return NextResponse.json({
      status: "success",
      guideStatus: "ai_generated_unverified",
      guide,
    });
  } catch (error) {
    console.error("Guide generation failed:", error);

    const message =
      error instanceof Error ? error.message : String(error);

    if (
      message.includes("429") ||
      message.includes("RESOURCE_EXHAUSTED")
    ) {
      return NextResponse.json(
        {
          error: "AI guide generation is temporarily unavailable due to API limits. Please try again later.",
        },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: "Unable to generate the guide. Please try again." },
      { status: 500 }
    );
  }
}

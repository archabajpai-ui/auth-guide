
"use client";

import { useState } from "react";
import Link from "next/link";

type OAuthGuide = {
  appName: string;
  summary: string;
  prerequisites: string[];
  steps: {
    title: string;
    explanation: string;
    action: string;
    code: string;
    warning: string;
  }[];
  troubleshooting: {
    problem: string;
    cause: string;
    solution: string;
  }[];
  sources: {
    title: string;
    url: string;
    supports: string;
  }[];
  confidence: "High" | "Medium" | "Low";
  limitations: string[];
};

type GenerateResponse = {
  status?: "success" | "ambiguous" | "not_found";
  guideStatus?: "ai_generated_unverified";
  guide?: OAuthGuide | null;
  message?: string;
  error?: string;
};

function createDemoGuide(appName: string, useCase: string): OAuthGuide {
  return {
    appName,
    summary:
      "This is an illustrative OAuth setup preview. Provider-specific configuration and permissions have not been researched or verified.",
    prerequisites: [
      "An account with the application provider",
      "Access to its developer portal, if available",
      "A registered application and redirect URI, if supported",
    ],
    steps: [
      {
        title: "Register your application",
        explanation:
          "Most OAuth integrations require an application registration with the provider.",
        action:
          "Locate the provider's developer portal and check its application registration requirements.",
        code: "",
        warning: "The exact registration process depends on the provider.",
      },
      {
        title: "Configure the authorization flow",
        explanation:
          "OAuth providers define authorization endpoints, redirect URIs and token exchange requirements.",
        action:
          "Consult the provider's official OAuth documentation before configuring these values.",
        code: "",
        warning: "Do not assume OAuth endpoints or token formats.",
      },
      {
        title: "Choose the required permissions",
        explanation: `Your intended use case is: ${useCase}.`,
        action:
          "Identify the minimum permissions required for this use case in the provider's official documentation.",
        code: "",
        warning: "No provider-specific permissions have been verified in this demo.",
      },
      {
        title: "Test the integration",
        explanation:
          "Test the authorization flow and confirm that the application receives the expected access.",
        action:
          "Use a test account and verify authorization, redirect handling and token behaviour.",
        code: "",
        warning: "Never expose client secrets or access tokens.",
      },
    ],
    troubleshooting: [
      {
        problem: "Redirect URI mismatch",
        cause: "The configured redirect URI may differ from the registered URI.",
        solution:
          "Compare both values and follow the provider's exact URI requirements.",
      },
      {
        problem: "Insufficient permissions",
        cause:
          "The granted permissions may not cover the requested operation.",
        solution: "Review the provider's official permission documentation.",
      },
    ],
    sources: [
      {
        title: "OAuth 2.0 Authorization Framework (RFC 6749)",
        url: "https://www.rfc-editor.org/rfc/rfc6749",
        supports:
          "General OAuth 2.0 protocol concepts, not provider-specific configuration.",
      },
    ],
    confidence: "Low",
    limitations: [
      "Illustrative demo only; not live AI research.",
      "Provider-specific endpoints, permissions and setup instructions remain unverified.",
    ],
  };
}

export default function GeneratePage() {
  const useCases = [
    "Read data",
    "Create or update data",
    "Delete data",
    "Manage account settings",
  ];
  const [appName, setAppName] = useState("");
  const [useCase, setUseCase] = useState("Read data");
  const [loading, setLoading] = useState(false);
  const [guide, setGuide] = useState<OAuthGuide | null>(null);
  const [error, setError] = useState("");
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [isDemoPreview, setIsDemoPreview] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!appName.trim()) return;

    setLoading(true);
    setGuide(null);
    setError("");
    setIsDemoPreview(false);

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ appName, useCase }),
      });

      const data: GenerateResponse = await response.json();

      if (response.status === 429) {
        setGuide(createDemoGuide(appName.trim(), useCase));
        setIsDemoPreview(true);
        setError(
          "Gemini API quota is temporarily unavailable. You're viewing an illustrative demo, not a live AI-generated guide."
        );
        setCompletedSteps([]);
        return;
      }

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong.");
      }

      if (
        data.status !== "success" ||
        data.guideStatus !== "ai_generated_unverified"
      ) {
        throw new Error(data.message || "Unable to verify the application.");
      }

      if (!data.guide) {
        throw new Error("No guide was returned.");
      }

      setGuide(data.guide);
      setError(
        "AI-generated guide. Please verify permissions and instructions against official documentation before implementation."
      );
      setCompletedSteps([]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to generate the guide."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#fafafa] px-6 py-10">
      <div className="mx-auto max-w-2xl">
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          ← Back to applications
        </Link>

        <div className="mt-16">
          <p className="text-sm font-semibold text-blue-600">
            NEW APPLICATION
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight">
            Generate an OAuth guide
          </h1>

          <p className="mt-4 leading-7 text-gray-500">
            Tell us which application you want to integrate. We'll research
            its developer documentation and help you understand the setup.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-10 rounded-xl border border-gray-200 bg-white p-6"
        >
          <label className="text-sm font-medium">
            Application name
          </label>

          <input
            value={appName}
            onChange={(e) => setAppName(e.target.value)}
            placeholder="e.g. Trello, Asana, Salesforce..."
            className="mt-3 w-full rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500"
            required
          />

          <div className="mt-5">
            <label htmlFor="use-case" className="mb-2 block font-medium">
              What are you building?
            </label>

            <select
              id="use-case"
              value={useCase}
              onChange={(e) => setUseCase(e.target.value)}
              className="w-full rounded-lg border border-gray-300 p-3"
            >
              {useCases.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="mt-5 w-full rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? "Researching..." : "Start research →"}
          </button>
        </form>

        {loading && (
          <p className="mt-6 text-sm text-gray-500">
            Researching OAuth setup for {appName}...
          </p>
        )}

        {error && (
          <p
            className={`mt-6 text-sm ${
              isDemoPreview ? "text-amber-800" : "text-red-600"
            }`}
          >
            {error}
          </p>
        )}

        {guide && (
          <section className="mt-8 space-y-6">
            <p className="rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
              {isDemoPreview
                ? "DEMO PREVIEW — Illustrative OAuth workflow only. This is not live AI research or verified application-specific guidance."
                : "AI-generated guide. Please verify permissions and instructions against official documentation before implementation."}
            </p>

            <div className="rounded-xl border bg-white p-6">
              <div className="mb-3 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-500">
                  OAuth setup guide
                </span>
                <span className="rounded-full bg-green-50 px-3 py-1 text-sm text-green-700">
                  {isDemoPreview
                    ? "Illustrative example"
                    : `AI confidence: ${guide.confidence}`}
                </span>
              </div>

              <h2 className="text-2xl font-bold">{guide.appName}</h2>
              <p className="mt-2 text-gray-600">{guide.summary}</p>
            </div>

            <div className="rounded-xl border bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold">Before you begin</h3>
              <ul className="list-disc space-y-2 pl-5 text-gray-700">
                {guide.prerequisites?.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold">Setup steps</h3>

              {guide.steps?.map((step, i) => (
                <div key={i} className="rounded-xl border bg-white p-6">
                  <span className="text-sm font-medium text-blue-600">
                    STEP {String(i + 1).padStart(2, "0")}
                  </span>

                  <h4 className="mt-2 text-lg font-semibold">{step.title}</h4>
                  <p className="mt-2 text-gray-600">{step.explanation}</p>
                  <p className="mt-4 text-gray-800">{step.action}</p>

                  {step.code && (
                    <pre className="mt-4 overflow-x-auto rounded-lg bg-gray-950 p-4 text-sm text-green-300">
                      {step.code}
                    </pre>
                  )}

                  {step.warning && (
                    <div className="mt-4 rounded-lg bg-amber-50 p-3 text-sm text-amber-800">
                      {step.warning}
                    </div>
                  )}
                </div>
              ))}
            </div>

            <div className="rounded-xl border bg-white p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="text-lg font-semibold">Your setup progress</h3>
                <span className="text-sm text-gray-500">
                  {completedSteps.length} of {guide.steps.length} completed
                </span>
              </div>

              <div className="mb-5 h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-green-500 transition-all"
                  style={{
                    width: `${
                      guide.steps.length
                        ? (completedSteps.length / guide.steps.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>

              <div className="space-y-3">
                {guide.steps.map((step, index) => (
                  <label
                    key={index}
                    className="flex cursor-pointer items-start gap-3"
                  >
                    <input
                      type="checkbox"
                      checked={completedSteps.includes(index)}
                      onChange={(e) => {
                        setCompletedSteps((previous) =>
                          e.target.checked
                            ? [...previous, index]
                            : previous.filter((item) => item !== index)
                        );
                      }}
                      className="mt-1 h-4 w-4"
                    />
                    <span
                      className={
                        completedSteps.includes(index)
                          ? "text-gray-400 line-through"
                          : "text-gray-800"
                      }
                    >
                      {step.title}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="rounded-xl border bg-white p-6">
              <h3 className="mb-4 text-lg font-semibold">Troubleshooting</h3>

              {guide.troubleshooting?.map((item, i) => (
                <div key={i} className="mb-5">
                  <h4 className="font-semibold">{item.problem}</h4>
                  <p className="mt-1 text-sm text-gray-600">
                    Cause: {item.cause}
                  </p>
                  <p className="mt-1 text-sm text-gray-800">
                    Solution: {item.solution}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-xl border bg-white p-6">
              <h3 className="mb-3 text-lg font-semibold">Official sources</h3>

              {guide.sources?.map((source, i) => (
                <div key={i} className="mb-3">
                  <a
                    href={source.url}
                    target="_blank"
                    rel="noreferrer"
                    className="font-medium text-blue-600 underline"
                  >
                    {source.title}
                  </a>
                  <p className="text-sm text-gray-500">{source.supports}</p>
                </div>
              ))}
            </div>

            {guide.limitations?.length > 0 && (
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-6">
                <h3 className="font-semibold text-amber-900">
                  Things to verify
                </h3>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-amber-800">
                  {guide.limitations.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  );
}

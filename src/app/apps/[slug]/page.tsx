
"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

import { gmailGuide } from "@/data/guides/gmail";
import { slackGuide } from "@/data/guides/slack";
import { notionGuide } from "@/data/guides/notion";
import { jiraGuide } from "@/data/guides/jira";
import { githubGuide } from "@/data/guides/github";

const guides = {
  gmail: gmailGuide,
  slack: slackGuide,
  notion: notionGuide,
  jira: jiraGuide,
  github: githubGuide,
};

type Guide = (typeof guides)[keyof typeof guides];

export default function GuidePage() {
  const { slug } = useParams<{ slug: string }>();

  const guide = guides[slug as keyof typeof guides] as Guide | undefined;

  const [useCase, setUseCase] = useState("");
  const [completed, setCompleted] = useState<number[]>([]);

  if (!guide) {
    return (
      <main className="min-h-screen p-10">
        <h1 className="text-2xl font-bold">Application not found</h1>
        <Link href="/" className="mt-4 inline-block text-blue-600 underline">
          Back to applications
        </Link>
      </main>
    );
  }

  const selectedUseCase = guide.useCases.find(
    (item) => item.id === useCase
  );

  const toggleStep = (index: number) => {
    setCompleted((previous) =>
      previous.includes(index)
        ? previous.filter((item) => item !== index)
        : [...previous, index]
    );
  };

  const progress = Math.round(
    (completed.length / guide.steps.length) * 100
  );

  return (
    <main className="min-h-screen bg-gray-50 px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <Link href="/" className="text-sm text-blue-600 hover:underline">
          ← Back to applications
        </Link>

        <header className="mt-8">
          <p className="text-sm font-medium text-blue-600">
            {guide.category} · OAuth setup guide
          </p>

          <h1 className="mt-2 text-4xl font-bold text-gray-900">
            Connect {guide.name}
          </h1>

          <p className="mt-3 max-w-2xl text-gray-600">
            {guide.description}
          </p>
        </header>

        <section className="mt-10 rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Before you begin
          </h2>

          <ul className="mt-4 space-y-3">
            {guide.prerequisites.map((item, index) => (
              <li key={index} className="flex gap-3 text-gray-700">
                <span className="text-green-600">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-gray-900">
            What are you trying to do?
          </h2>

          <p className="mt-2 text-sm text-gray-600">
            Choose your use case to see the relevant permissions.
          </p>

          <select
            value={useCase}
            onChange={(event) => setUseCase(event.target.value)}
            className="mt-4 w-full rounded-lg border border-gray-300 bg-white p-3 text-gray-800"
          >
            <option value="">Select a use case</option>

            {guide.useCases.map((item) => (
              <option key={item.id} value={item.id}>
                {item.label}
              </option>
            ))}
          </select>

          {selectedUseCase && (
            <div className="mt-5 rounded-lg bg-blue-50 p-4">
              <h3 className="font-semibold text-gray-900">
                Recommended permissions
              </h3>

              <p className="mt-1 text-sm text-gray-600">
                {selectedUseCase.description}
              </p>

              <div className="mt-4 space-y-3">
                {selectedUseCase.scopes.map((scope, index) => (
                  <div
                    key={`${scope.name}-${index}`}
                    className="rounded-lg border border-blue-100 bg-white p-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-medium text-gray-900">
                        {scope.name}
                      </span>

                      <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-gray-600">
                        {scope.sensitivity}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-gray-600">
                      {scope.reason}
                    </p>

                    <a
                      href={scope.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-block text-sm text-blue-600 hover:underline"
                    >
                      View permission documentation →
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        <section className="mt-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-2xl font-bold text-gray-900">
              Setup checklist
            </h2>

            <span className="text-sm font-medium text-gray-600">
              {completed.length} of {guide.steps.length} completed
            </span>
          </div>

          <div className="mt-4 h-2 overflow-hidden rounded-full bg-gray-200">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-2 text-sm text-gray-500">
            {progress}% complete
          </p>

          <div className="mt-6 space-y-4">
            {guide.steps.map((step, index) => {
              const isCompleted = completed.includes(index);

              return (
                <article
                  key={step.title}
                  className={`rounded-xl border bg-white p-5 ${
                    isCompleted
                      ? "border-green-200"
                      : "border-gray-200"
                  }`}
                >
                  <div className="flex gap-3">
                    <input
                      type="checkbox"
                      checked={isCompleted}
                      onChange={() => toggleStep(index)}
                      className="mt-1 h-5 w-5 accent-blue-600"
                      aria-label={`Mark ${step.title} as complete`}
                    />

                    <div className="min-w-0 flex-1">
                      <h3
                        className={`font-semibold ${
                          isCompleted
                            ? "text-gray-400 line-through"
                            : "text-gray-900"
                        }`}
                      >
                        {index + 1}. {step.title}
                      </h3>

                      <p className="mt-2 text-sm leading-6 text-gray-600">
                        {step.explanation}
                      </p>

                      <div className="mt-4 rounded-lg bg-gray-50 p-4">
                        <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                          What to do
                        </p>

                        <p className="mt-2 text-sm leading-6 text-gray-700">
                          {step.action}
                        </p>

                        {step.code && (
                          <pre className="mt-3 overflow-x-auto rounded-md bg-gray-900 p-3 text-xs text-green-300">
                            <code>{step.code}</code>
                          </pre>
                        )}

                        {step.warning && (
                          <p className="mt-3 text-sm text-amber-700">
                            ⚠ {step.warning}
                          </p>
                        )}

                        <a
                          href={step.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-4 inline-block text-sm font-medium text-blue-600 hover:underline"
                        >
                          {step.linkLabel} →
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-10 rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-2xl font-bold text-gray-900">
            Common problems
          </h2>

          <div className="mt-5 space-y-5">
            {guide.troubleshooting.map((item, index) => (
              <div key={index}>
                <h3 className="font-semibold text-gray-900">
                  {item.problem}
                </h3>

                <p className="mt-2 text-sm text-gray-600">
                  <strong>Possible cause:</strong> {item.cause}
                </p>

                <p className="mt-1 text-sm text-gray-600">
                  <strong>How to fix it:</strong> {item.solution}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-6 rounded-xl border border-gray-200 bg-white p-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Official documentation
          </h2>

          <div className="mt-4 space-y-4">
            {guide.sources.map((source, index) => (
              <div key={index}>
                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-blue-600 hover:underline"
                >
                  {source.title} →
                </a>

                <p className="mt-1 text-sm text-gray-600">
                  {source.supports}
                </p>
              </div>
            ))}
          </div>
        </section>

        <p className="mt-8 text-center text-xs text-gray-500">
          Review the provider's official documentation before deploying your
          integration. Permissions and provider requirements can change.
        </p>
      </div>
    </main>
  );
}

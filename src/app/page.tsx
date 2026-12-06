"use client";

import { useState } from "react";
import Link from "next/link";

const applications = [
  { name: "Gmail", category: "Communication", description: "Email and Google Workspace APIs", color: "bg-red-50 text-red-700" },
  { name: "Slack", category: "Communication", description: "Messages, channels and workspace data", color: "bg-purple-50 text-purple-700" },
  { name: "GitHub", category: "Developer tools", description: "Repositories, issues and pull requests", color: "bg-gray-100 text-gray-800" },
  { name: "Notion", category: "Productivity", description: "Pages, databases and workspace content", color: "bg-stone-100 text-stone-800" },
  { name: "Jira", category: "Developer tools", description: "Projects, issues and workflows", color: "bg-blue-50 text-blue-700" },
];

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredApps = applications.filter((app) => {
    const matchesSearch = app.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      app.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });
  return (
    <main className="min-h-screen bg-[#fafafa] text-[#171717]">
      {/* Navigation */}
      <nav className="flex items-center justify-between border-b border-gray-200 bg-white px-6 py-5 md:px-12">
        <a href="/" className="text-xl font-bold tracking-tight">
          Auth<span className="text-blue-600">Guide</span>
        </a>

        <div className="flex items-center gap-6 text-sm text-gray-600">
          <a href="#applications" className="hover:text-blue-600">
            Applications
          </a>
          <a href="#applications" className="hover:text-blue-600">
            Categories
          </a>
          <Link
            href="/generate"
            className="rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
          >
            Generate a guide
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <section className="px-6 pb-16 pt-24 text-center md:pb-20 md:pt-28">
        <p className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-blue-600">
          Developer integration guides
        </p>

        <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
          OAuth setup, without the guesswork.
        </h1>

        <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-gray-500 md:text-lg">
          Find the right setup instructions for the apps you want to connect.
          Understand permissions, configuration and verification requirements.
        </p>

        {/* Search */}
        <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row">
          <input
            type="search"
            placeholder="Search apps like Gmail, Slack, GitHub..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="min-w-0 flex-1 rounded-lg border border-gray-300 bg-white px-5 py-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
          <button className="rounded-lg bg-blue-600 px-8 py-4 text-sm font-medium text-white transition hover:bg-blue-700">
            Search
          </button>
        </div>
      </section>

      {/* Applications */}
      <section id="applications" className="mx-auto max-w-6xl px-6 pb-20">
        <div className="mb-6">
          <h2 className="text-2xl font-bold">Explore applications</h2>
          <p className="mt-1 text-gray-500">
            Find the integration you want to set up.
          </p>

          <div className="mt-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-semibold">Browse categories</h3>
              <span className="text-sm text-gray-500">
                {filteredApps.length} applications
              </span>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { name: "All", label: "All apps" },
                { name: "Communication", label: "Communication" },
                { name: "Developer tools", label: "Developer tools" },
                { name: "Productivity", label: "Productivity" },
              ].map((category) => (
                <button
                  key={category.name}
                  onClick={() => setSelectedCategory(category.name)}
                  className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
                    selectedCategory === category.name
                      ? "border-blue-600 bg-blue-600 text-white"
                      : "border-gray-200 bg-white text-gray-700 hover:border-blue-300"
                  }`}
                >
                  {category.label}
                  {" · "}
                  {category.name === "All"
                    ? applications.length
                    : applications.filter(
                        (app) => app.category === category.name
                      ).length}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredApps.map((app) => (
            <a
              key={app.name}
              href={`/apps/${app.name.toLowerCase()}`}
              className="group rounded-xl border border-gray-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-300 hover:shadow-sm"
            >
              <div className="mb-5 flex items-center justify-between">
                <span className={`rounded-md px-3 py-1.5 text-sm font-semibold ${app.color}`}>
                  {app.name}
                </span>
                <span className="text-gray-400 transition group-hover:translate-x-1 group-hover:text-blue-600">
                  →
                </span>
              </div>

              <p className="text-sm font-medium">{app.category}</p>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                {app.description}
              </p>
              <p className="mt-5 text-sm font-medium text-blue-600">
                View setup guide →
              </p>
            </a>
          ))}
        </div>

        {filteredApps.length === 0 && (
          <p className="mt-6 text-center text-sm text-gray-500">
            No matching application found. Try generating a guide below.
          </p>
        )}
      </section>

      {/* AI Guide Generation */}
      <section id="generate" className="px-6 py-20">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border bg-white p-10 text-center">
            <p className="mb-3 text-sm font-semibold text-blue-600">
              NOT IN THE DIRECTORY?
            </p>

            <h2 className="mb-3 text-3xl font-bold">
              Looking for another application?
            </h2>

            <p className="mx-auto mb-6 max-w-xl text-gray-600">
              Let our research agent investigate the official developer
              documentation and prepare an OAuth setup guide.
            </p>

            <Link
              href="/generate"
              className="inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Generate a guide →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 bg-white px-6 py-7 text-center text-sm text-gray-500">
        Auth Guide · OAuth setup guides for developers
      </footer>
    </main>
  );
}

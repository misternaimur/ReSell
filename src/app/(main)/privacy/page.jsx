/** @format */

"use client";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background px-4 py-16 text-on-surface sm:px-8 lg:px-16">
      <div className="mx-auto max-w-5xl rounded-2xl border border-outline-variant bg-surface-container-lowest p-8 sm:p-12">
        <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight sm:text-5xl">
          Privacy Guidelines
        </h1>
        <p className="mt-5 text-lg leading-8 text-on-surface-variant">
          NaiSell protects your personal information and only uses it to improve
          your experience on the platform.
        </p>
        <div className="mt-8 space-y-4 text-sm leading-7 text-on-surface-variant">
          <p>1. Your profile and contact information are stored securely.</p>
          <p>
            2. We use your data only for account management, product visibility,
            and communication.
          </p>
          <p>
            3. You can request account updates or data changes through your
            profile settings.
          </p>
        </div>
      </div>
    </div>
  );
}

"use client";

import {
  Shield,
  FileText,
  User,
  Image,
  Database,
  Lock,
  Clock,
  RefreshCcw,
  Globe,
  Zap,
  Mail,
  EyeOff,
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import Footer from "@/components/footer";

export default function PrivacyPolicy() {
  const sections = [
    {
      id: "introduction",
      icon: Shield,
      title: "1. Introduction",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            Welcome to <strong>Fyt</strong> — an AI styling platform focused on
            helping you style outfits from photos of what you own and from text
            descriptions. This Privacy Policy explains what information we
            collect, why we collect it, how we use it, and the choices you have
            regarding your information.
          </p>
          <p className="text-gray-400 leading-relaxed mt-3">
            By registering for an account or using Fyt, you consent to the
            practices described in this policy. If you do not agree with any
            part of this policy, do not use the Service.
          </p>
        </>
      ),
    },
    {
      id: "scope-definitions",
      icon: FileText,
      title: "2. Scope & Definitions",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            This policy applies to all personal data collected through Fyt’s
            website, mobile apps, and related services (collectively, the
            “Service”).
          </p>
          <ul className="list-disc ml-6 mt-3 text-gray-300 space-y-2">
            <li>
              <strong>"Personal Data"</strong> — information that identifies or can
              reasonably identify an individual.
            </li>
            <li>
              <strong>"Uploaded Content"</strong> — images, photos, and text you
              provide to Fyt for styling and AI processing.
            </li>
            <li>
              <strong>"Processing"</strong> — any operation performed on personal
              data, including collection, storage, analysis, and deletion.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "information-we-collect",
      icon: User,
      title: "3. Information We Collect",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            We collect several categories of information to deliver and improve
            the Service:
          </p>

          <h4 className="text-sm font-medium text-gray-200 mt-3">Account Data</h4>
          <p className="text-gray-300 leading-relaxed">
            Name, email address, password (hashed), profile preferences (optional).
          </p>

          <h4 className="text-sm font-medium text-gray-200 mt-3">Uploaded Content</h4>
          <p className="text-gray-300 leading-relaxed">
            Photos of clothes, outfits, or accessories and any captions or
            descriptive text you submit. These are used for AI analysis and to
            create and store styled looks.
          </p>

          <h4 className="text-sm font-medium text-gray-200 mt-3">Technical & Usage Data</h4>
          <ul className="list-disc ml-6 mt-2 text-gray-300 space-y-1">
            <li>IP address and approximate location</li>
            <li>Device type, browser, operating system</li>
            <li>Pages visited, actions taken, timestamps</li>
            <li>Crash logs and performance metrics</li>
          </ul>

          <h4 className="text-sm font-medium text-gray-200 mt-3">Payment Data</h4>
          <p className="text-gray-300 leading-relaxed">
            If you subscribe to paid plans, payment processing is handled by a
            third-party provider. Fyt does not store full card numbers on our
            servers — we receive only the data necessary to manage your
            subscription (e.g., transaction id, plan, billing period).
          </p>

          <h4 className="text-sm font-medium text-gray-200 mt-3">Cookies & Tracking</h4>
          <p className="text-gray-300 leading-relaxed">
            We use cookies and similar technologies to remember settings,
            provide analytics, and support authentication.
          </p>
        </>
      ),
    },
    {
      id: "legal-basis-ndpr",
      icon: Database,
      title: "4. Legal Basis & NDPR Reference",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            Fyt processes your personal data where we have a lawful basis to do
            so, including:
          </p>
          <ul className="list-disc ml-6 mt-3 text-gray-300 space-y-2">
            <li>
              <strong>Performance of a contract:</strong> to deliver the services
              you request (e.g., account creation, subscription management).
            </li>
            <li>
              <strong>Legitimate interests:</strong> improving the Service,
              preventing abuse/fraud, security monitoring.
            </li>
            <li>
              <strong>Consent:</strong> for optional features and marketing
              communications when you choose to opt in.
            </li>
          </ul>
          <p className="text-gray-400 mt-3">
            We aim to align with the Nigeria Data Protection Regulation (NDPR)
            and international best practices in data handling. This reference
            does not replace legal advice — consult counsel for legal
            compliance.
          </p>
        </>
      ),
    },
    {
      id: "how-we-use-data",
      icon: Image,
      title: "5. How We Use Your Data",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            We use collected data for the following purposes:
          </p>

          <ul className="list-disc ml-6 mt-3 text-gray-300 space-y-2">
            <li>
              <strong>Personalization:</strong> powering AI styling suggestions,
              saving curated looks, and surfacing recommendations.
            </li>
            <li>
              <strong>Service delivery:</strong> account management, authentication,
              and subscription handling.
            </li>
            <li>
              <strong>Product improvement:</strong> training and improving our models
              (aggregated & anonymized where possible), A/B testing, analytics.
            </li>
            <li>
              <strong>Support & communication:</strong> responding to support
              requests, notifying users of important changes, billing notices.
            </li>
            <li>
              <strong>Safety & fraud prevention:</strong> detecting abuse, enforcing
              the Terms, and protecting users.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "sharing-and-disclosure",
      icon: Globe,
      title: "6. Sharing & Disclosure",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            We do not sell your personal data. We may share information in the
            following limited circumstances:
          </p>

          <ul className="list-disc ml-6 mt-3 text-gray-300 space-y-2">
            <li>
              <strong>Service providers:</strong> trusted third parties (cloud
              hosting, analytics, email, payment processors) who process data on
              our behalf under contract.
            </li>
            <li>
              <strong>Legal compliance:</strong> when required by law or to respond
              to valid legal requests from public authorities.
            </li>
            <li>
              <strong>Business transfers:</strong> in connection with a merger,
              acquisition, or sale of assets; affected users will be notified.
            </li>
            <li>
              <strong>With your consent:</strong> if you explicitly agree to share
              data with third parties (for integrations or partnerships).
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "data-retention",
      icon: Clock,
      title: "7. Data Retention",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            We keep personal data only as long as necessary for the purposes
            described here, plus any retention period required by law.
          </p>

          <ul className="list-disc ml-6 mt-3 text-gray-300 space-y-2">
            <li>
              <strong>Account data:</strong> retained until you delete your
              account or after a reasonable grace period to allow recovery.
            </li>
            <li>
              <strong>Uploaded images:</strong> retained until you delete them;
              backups may persist for a limited time in accordance with our
              policies.
            </li>
            <li>
              <strong>Logs & analytics:</strong> aggregated or anonymized data may
              be kept longer for product improvement.
            </li>
          </ul>
        </>
      ),
    },
    {
      id: "security-measures",
      icon: Lock,
      title: "8. Security Measures",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            We implement technical and organizational safeguards to protect
            personal data, including:
          </p>
          <ul className="list-disc ml-6 mt-3 text-gray-300 space-y-2">
            <li>Encryption in transit (TLS) and at rest where applicable</li>
            <li>Access controls and role-based permissions</li>
            <li>Regular security reviews, vulnerability scanning, and audits</li>
            <li>Incident response plan and limited access to production data</li>
          </ul>
          <p className="text-gray-400 mt-3">
            Although we take strong precautions, no system is perfectly secure.
            Please use strong unique passwords and enable any available
            protections.
          </p>
        </>
      ),
    },
    {
      id: "user-rights",
      icon: RefreshCcw,
      title: "9. Your Rights & Controls",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            Subject to applicable law, you can:
          </p>
          <ul className="list-disc ml-6 mt-3 text-gray-300 space-y-2">
            <li>Access the personal data we hold about you</li>
            <li>Request correction of inaccurate data</li>
            <li>Request deletion of your account and uploaded images</li>
            <li>Withdraw consent where processing is based on consent</li>
            <li>Request data portability where technically feasible</li>
          </ul>
          <p className="text-gray-300 mt-3">
            To exercise rights, contact us at <strong>[your@email.com]</strong>.
            We may need to verify your identity before fulfilling requests.
          </p>
        </>
      ),
    },
    {
      id: "children-privacy",
      icon: EyeOff,
      title: "10. Children’s Privacy",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            Fyt is not intended for children under 16. We do not knowingly
            collect personal data from minors. If you believe we have collected
            such data, contact us and we will remove it promptly.
          </p>
        </>
      ),
    },
    {
      id: "international-transfers",
      icon: Globe,
      title: "11. International Transfers",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            Your data may be stored and processed in Nigeria and in other
            countries where our service providers operate. When transferring
            data across borders, we take steps to ensure an adequate level of
            protection (e.g., contracts and security measures).
          </p>
        </>
      ),
    },
    {
      id: "third-party-services",
      icon: Zap,
      title: "12. Third-Party Services & Links",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            Fyt integrates with third-party services (payment processors,
            analytics, cloud providers). These parties have their own privacy
            policies and may process data on our behalf. We recommend reviewing
            their policies before use.
          </p>
        </>
      ),
    },
    {
      id: "data-breach",
      icon: Shield,
      title: "13. Data Breach Response",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            We maintain an incident response plan. In the event of a data
            breach that creates a real risk of harm, we will promptly take
            steps to contain the breach and notify affected users and
            authorities as required by law.
          </p>
        </>
      ),
    },
    {
      id: "changes-to-policy",
      icon: FileText,
      title: "14. Changes to This Policy",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            We may update this Privacy Policy to reflect changes in our
            practices or legal requirements. When we make material changes, we
            will notify users by email or through the Service and update the
            “Last updated” date on this page.
          </p>
        </>
      ),
    },
    {
      id: "contact",
      icon: Mail,
      title: "15. Contact & Data Requests",
      content: (
        <>
          <p className="text-gray-300 leading-relaxed">
            For privacy inquiries, data access requests, or to exercise your
            rights, contact us:
          </p>
          <ul className="list-disc ml-6 mt-3 text-gray-300 space-y-2">
            <li>Email: <strong>[your@email.com]</strong></li>
            <li>Include your account email and a clear description of your request.</li>
          </ul>
        </>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-[#06060a] text-white flex flex-col">
      {/* MAIN - centered content */}
      <main className="w-full px-6 py-20">
        <div className="max-w-5xl mx-auto">
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text">
              Privacy Policy
            </h1>
            <p className="mt-3 text-gray-400 max-w-2xl mx-auto">
              How Fyt collects, uses, stores, and protects your information.
            </p>

            <div className="mt-6 inline-flex items-center gap-4 text-sm text-gray-400">
              <span>Last updated:</span>
              <span className="px-3 py-1 rounded-full bg-white/3 text-white">October 2025</span>
            </div>
          </motion.header>

          {/* Table of contents */}
          <motion.nav
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white/3 rounded-lg p-4 mb-8"
          >
            <h3 className="text-sm font-semibold text-gray-200 mb-3">Contents</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {s.title.replace(/^\d+\.\s*/, "")}
                  </a>
                </li>
              ))}
            </ul>
          </motion.nav>

          {/* Sections */}
          <div className="space-y-10">
            {sections.map(({ id, icon: Icon, title, content }, idx) => (
              <motion.section
                id={id}
                key={id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.03 }}
                className="bg-white/2 rounded-xl p-6"
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-r from-pink-500 to-purple-500 flex items-center justify-center shadow-lg">
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                  </div>

                  <div className="flex-1">
                    <h2 className="text-lg font-semibold text-white">{title}</h2>
                    <div className="mt-3 text-gray-300">{content}</div>
                  </div>
                </div>
              </motion.section>
            ))}
          </div>
        </div>
      </main>

      {/* FULL-WIDTH gradient + footer (outside the centered container) */}
      <div className="w-full">
        {/* gradient fade that blends page -> footer; adjust h-24 if you want shorter/longer fade */}
        <div className="w-full h-28 bg-gradient-to-b from-transparent via-[#0a0a0c] to-[#070707]" />

        {/* Footer placed full width */}
        <Footer />
      </div>
    </div>
  );
}

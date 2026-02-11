export default function AboutPage() {
  return (
    <main className="max-w-5xl mx-auto px-6 py-16 bg-white text-gray-900 dark:bg-neutral-950 dark:text-gray-100">
      
      {/* Header */}
      <section className="mb-12">
        <h1 className="text-4xl font-bold mb-4 text-gray-900 dark:text-white">
          About Get Me a Chai
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Get Me a Chai is a full-stack platform that allows creators to accept
          payments from their supporters and manage contributions through a
          simple and secure dashboard.
        </p>
      </section>

      {/* Why */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          Why This Project?
        </h2>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          This project was built as a learning-focused full-stack application to
          understand how real-world platforms handle authentication, payments,
          and data security together. The idea is inspired by creator-support
          platforms where users can financially support their favorite creators
          with small donations.
        </p>
      </section>

      {/* Target Users */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          Who Is It For?
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          <li>YouTube and social media creators</li>
          <li>Freelancers and independent developers</li>
          <li>Creators who want a simple way to accept donations</li>
          <li>Recruiters reviewing full-stack portfolio projects</li>
        </ul>
      </section>

      {/* Features */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          Core Features
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          <li>Secure user authentication using Google and GitHub</li>
          <li>Razorpay payment gateway integration</li>
          <li>User dashboard to manage profile and payments</li>
          <li>Creator profiles with bank details for collecting payments</li>
          <li>Secure storage of user and transaction data</li>
        </ul>
      </section>

      {/* Tech Stack */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          Tech Stack
        </h2>
        <ul className="list-disc pl-6 space-y-2 text-gray-700 dark:text-gray-300">
          <li><strong>Frontend:</strong> Next.js, Tailwind CSS, HTML, JavaScript</li>
          <li><strong>Backend:</strong> Next.js API routes</li>
          <li><strong>Authentication:</strong> NextAuth (Google & GitHub)</li>
          <li><strong>Payments:</strong> Razorpay</li>
          <li><strong>Database:</strong> Secure database for users and transactions</li>
        </ul>
      </section>

      {/* Role */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          My Role
        </h2>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          This project was developed independently. I handled the complete
          full-stack workflow, including frontend development, backend logic,
          authentication setup, payment gateway integration, database design,
          and debugging.
        </p>
      </section>

      {/* Challenges */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          Challenges Faced
        </h2>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          The most challenging part of this project was implementing payment
          verification securely for the first time. Integrating Razorpay with
          authentication required careful handling of callbacks, signatures,
          and database updates. Through multiple trials and debugging sessions,
          I successfully connected the authorization system with payment
          verification.
        </p>
      </section>

      {/* Learnings */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          What I Learned
        </h2>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          This project strengthened my understanding of how authentication,
          payments, and databases work together in real-world applications. I
          gained hands-on experience in securely managing transactions, handling
          user sessions, and building scalable full-stack features.
        </p>
      </section>

      {/* Future */}
      <section>
        <h2 className="text-2xl font-semibold mb-3 text-gray-900 dark:text-white">
          Future Improvements
        </h2>
        <p className="leading-relaxed text-gray-700 dark:text-gray-300">
          Future versions of Get Me a Chai will include support for multiple
          payment gateways, improved user experience, payment analytics for
          creators, and richer profile and home page interactions.
        </p>
      </section>

    </main>
  );
}

export const metadata = {
  title: "About - Get Me A Chai",
  description: "Learn more about the Get Me A Chai project"
}
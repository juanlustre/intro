export default function Home() {
  return (
    <main className="min-h-screen p-10 max-w-3xl mx-auto">
      {}
      <section className="flex flex-col items-center text-center gap-4">
        <img
          src="/profile.jpg"
          alt="Profile Picture"
          className="w-40 h-40 rounded-full object-cover"
        />
        <h1 className="text-3xl font-bold">
          John M. Lustre
        </h1>
      </section>

      {}
      <section className="mt-10 space-y-6">
        <div>
          <h2 className="text-xl font-semibold">
            UI/UX or Backend?
          </h2>
          <p className="mt-2 text-gray-700">
            I am more drawn to the logic, databases, and authentication systems. While visuals are important, I find the architecture behind handling thousands of requests or securing user data to be the most fascinating part of a 'perfect' website.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            Technologies I Want to Learn
          </h2>
          <p className="mt-2 text-gray-700">
            I am very eager to learn Node.js and PostgreSQL. I want to understand how to build robust APIs and manage complex data relationships efficiently.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold">
            A Feature I Want to Build
          </h2>
          <p className="mt-2 text-gray-700">
            I’ve always wondered how to build real-time features like a live chat or collaborative document editing (like Google Docs) using WebSockets.
          </p>
        </div>
      </section>

      {}
      <footer className="mt-16 text-center text-sm text-gray-500">
        This is a sample website - you’ll be building a site like this on our Next.js tutorial.
      </footer>
    </main>
  );
}
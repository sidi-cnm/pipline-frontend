export default function Home() {
  const technologies = [
    {
      name: "Next.js",
      reason: "For its server-side rendering and static site generation capabilities, making the app fast and SEO-friendly.",
    },
    {
      name: "FastAPI",
      reason: "For building a high-performance backend API with automatic OpenAPI documentation and async support.",
    },
    {
      name: "Tailwind CSS",
      reason: "For rapid UI development with utility-first classes, ensuring a consistent and modern design.",
    },
    {
      name: "Axios",
      reason: "For making HTTP requests to the backend API with a simple and reliable API client.",
    },
    {
      name: "Render",
      reason: "For easy deployment and hosting of both the frontend and backend with minimal configuration.",
    },
    {
      name: "Neon (PostgreSQL)",
      reason: "For a serverless, managed PostgreSQL database with auto-scaling and branching, ensuring reliable data storage.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white p-6">
      <div className="container mx-auto">
        {/* Header Section */}
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-500 animate-pulse">
          Welcome to the Domain Dashboard
        </h1>

        {/* Introduction Section */}
        <div className="bg-gray-800 bg-opacity-80 p-6 rounded-lg shadow-lg mb-8 border border-blue-500">
          <p className="text-lg md:text-xl text-gray-300 mb-4">
            This project is a futuristic dashboard for analyzing domains. It allows you to:
          </p>
          <ul className="list-disc list-inside text-gray-300 space-y-2">
            <li>Extract and process domains from a given URL using the Extract Domains page.</li>
            <li>View a list of processed domains and their metadata in the Domains List page.</li>
            <li>Analyze domain data with graphs and statistics in the Analyse page.</li>
          </ul>
        </div>

        {/* Technologies Section */}
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-6 text-center text-blue-400">Technologies Used</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {technologies.map((tech, index) => (
              <div
                key={index}
                className={`bg-gray-800 bg-opacity-90 p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 border ${
                  tech.name === "Neon (PostgreSQL)"
                    ? "border-neon-green glow-neon-green"
                    : "border-purple-500 hover:border-purple-400"
                }`}
              >
                <h3
                  className={`text-xl font-semibold mb-2 ${
                    tech.name === "Neon (PostgreSQL)" ? "text-neon-green" : "text-purple-400"
                  }`}
                >
                  {tech.name}
                </h3>
                <p className="text-gray-300">{tech.reason}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Backend Info Section */}
        <div className="bg-gray-800 bg-opacity-80 p-6 rounded-lg shadow-lg text-center border border-blue-500">
          <p className="text-lg text-gray-300">
            The backend API is built with <span className="text-blue-400 font-semibold">FastAPI</span>, uses{" "}
            <span className="text-neon-green font-semibold">Neon</span> for PostgreSQL, and is
            deployed on <span className="text-blue-400 font-semibold">Render</span>. This
            frontend is built with
            <span className="text-purple-400 font-semibold">Next.js</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
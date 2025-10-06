import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto">
      <div className="text-center py-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">
          Welcome to User Management
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          A modern CRUD application built with Next.js and mocked with Prism
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/users"
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
          >
            View Users
          </Link>
          <Link
            href="/users/create"
            className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 font-medium"
          >
            Create User
          </Link>
        </div>
      </div>

      <div className="mt-12 grid md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            🚀 Full CRUD Operations
          </h3>
          <p className="text-gray-600">
            Create, read, update, and delete users with a clean, intuitive
            interface.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            🎭 Mocked API
          </h3>
          <p className="text-gray-600">
            Powered by Stoplight Prism, generating realistic mock data from
            OpenAPI specs.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            🐳 Docker Ready
          </h3>
          <p className="text-gray-600">
            Fully containerized with Docker Compose for easy deployment and
            development.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            ⚡ Modern Stack
          </h3>
          <p className="text-gray-600">
            Built with Next.js 15, TypeScript, and Tailwind CSS for optimal
            performance.
          </p>
        </div>
      </div>

      <div className="mt-12 bg-blue-50 border border-blue-200 p-6 rounded-lg">
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          💡 How It Works
        </h3>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>The Next.js frontend runs on port 3000</li>
          <li>Prism mock API server runs on port 4010</li>
          <li>All API calls are mocked based on the OpenAPI specification</li>
          <li>No real backend needed - perfect for testing and development!</li>
        </ol>
      </div>
    </div>
  );
}

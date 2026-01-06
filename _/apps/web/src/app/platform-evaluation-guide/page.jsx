export default function PlatformEvaluationGuide() {
  return (
    <div className="min-h-screen bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white shadow-sm border border-gray-200 rounded-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-6">
            Technical Requirements for AI App Builder Evaluation
          </h1>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Core Technical Stack Requirements
            </h2>
            <div className="space-y-3 text-gray-700">
              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Mobile Development
                </h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>React Native with Expo support</li>
                  <li>Expo Router for file-based navigation</li>
                  <li>Tab navigation support with dynamic routes</li>
                  <li>Ability to hide specific tabs (href: null pattern)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">Backend</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Node.js API routes</li>
                  <li>PostgreSQL database with complex schema support</li>
                  <li>SQL transactions</li>
                  <li>User authentication (email/password)</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Package Management
                </h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>
                    Support for React Native packages (expo-haptics,
                    lucide-react-native, etc.)
                  </li>
                  <li>Google Fonts integration (@expo-google-fonts)</li>
                  <li>Safe area handling (react-native-safe-area-context)</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Database Requirements
            </h2>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>Multiple related tables with foreign keys</li>
              <li>Complex queries with JOINs and aggregations</li>
              <li>Indexes for performance</li>
              <li>Transaction support for data consistency</li>
              <li>JSONB field support</li>
              <li>Check constraints and enums</li>
            </ul>

            <div className="mt-4 bg-gray-50 p-4 rounded">
              <p className="font-semibold text-gray-800 mb-2">
                Current Schema Complexity:
              </p>
              <ul className="list-disc pl-6 space-y-1 text-gray-700 text-sm">
                <li>13+ tables with relationships</li>
                <li>User authentication tables</li>
                <li>
                  Program management (programs, weeks, exercises, warmups)
                </li>
                <li>Progress tracking (completions, enrollments)</li>
                <li>User profiles with constraints</li>
              </ul>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Specific Feature Support
            </h2>
            <div className="space-y-3 text-gray-700">
              <div>
                <h3 className="font-semibold text-lg mb-2">Custom Hooks</h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>
                    useProgramDetail - Complex state management with multiple
                    API calls
                  </li>
                  <li>useAuth - Authentication state and WebView handling</li>
                  <li>useUser - User session management</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Component Architecture
                </h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Modular component design with props</li>
                  <li>Shared components across multiple screens</li>
                  <li>Component folders with related files</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-lg mb-2">
                  Navigation Patterns
                </h3>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Dynamic routes with parameters ([id])</li>
                  <li>Query parameters (preview mode)</li>
                  <li>Nested navigation (tabs + stack)</li>
                  <li>
                    Programmatic navigation (router.back(), router.push())
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Questions to Ask Other Platforms
            </h2>
            <ol className="list-decimal pl-6 space-y-3 text-gray-700">
              <li>
                <strong>Can you support React Native with Expo?</strong>
                <p className="text-sm mt-1">
                  Specifically Expo Router with file-based routing
                </p>
              </li>
              <li>
                <strong>Can you handle PostgreSQL with complex schemas?</strong>
                <p className="text-sm mt-1">
                  Show them your current schema (13+ tables, foreign keys,
                  indexes)
                </p>
              </li>
              <li>
                <strong>Can you create and manage custom hooks?</strong>
                <p className="text-sm mt-1">
                  Reference useProgramDetail as an example
                </p>
              </li>
              <li>
                <strong>
                  How do you handle authentication in mobile apps?
                </strong>
                <p className="text-sm mt-1">You need WebView-based auth flow</p>
              </li>
              <li>
                <strong>Can you import and modify existing code?</strong>
                <p className="text-sm mt-1">
                  Ask if they can take your current codebase and continue
                  development
                </p>
              </li>
              <li>
                <strong>What packages are available?</strong>
                <p className="text-sm mt-1">
                  Ask about expo-haptics, lucide-react-native,
                  @expo-google-fonts, safe-area-context
                </p>
              </li>
              <li>
                <strong>
                  Can you handle dynamic tab navigation with hidden routes?
                </strong>
                <p className="text-sm mt-1">
                  The href: null pattern for dynamic routes in tabs
                </p>
              </li>
            </ol>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">
              Code Complexity to Highlight
            </h2>
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-4">
              <p className="font-semibold text-yellow-800">
                Show them these specific examples:
              </p>
            </div>
            <ul className="list-disc pl-6 space-y-2 text-gray-700">
              <li>
                <strong>useProgramDetail hook:</strong> Manages program state,
                enrollment, completion tracking with multiple async operations
              </li>
              <li>
                <strong>Tab Layout:</strong> Complex routing setup with dynamic
                routes that need to be hidden from tabs
              </li>
              <li>
                <strong>Program Detail Page:</strong> Conditional rendering
                based on enrollment status, preview mode, completion state
              </li>
              <li>
                <strong>Database Queries:</strong> Complex JOINs across multiple
                tables to fetch program data with user progress
              </li>
            </ul>
          </div>

          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
            <h2 className="text-xl font-semibold text-blue-900 mb-3">
              Current Project Status
            </h2>
            <p className="text-blue-800 mb-3">
              You have a React Native workout tracker app with:
            </p>
            <ul className="list-disc pl-6 space-y-1 text-blue-700">
              <li>User authentication system</li>
              <li>Program enrollment and progress tracking</li>
              <li>Exercise and warmup completion tracking</li>
              <li>Profile management</li>
              <li>Complex tab navigation with dynamic routes</li>
              <li>
                50+ files organized across components, hooks, and API routes
              </li>
              <li>PostgreSQL database with 13+ related tables</li>
            </ul>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <p className="text-sm text-gray-500 text-center">
              Generated for platform evaluation - Print or Save as PDF for
              reference
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

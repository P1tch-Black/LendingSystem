export default function LoggedOutPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">Logged Out</h2>
          <p className="mt-2 text-gray-600">You have been successfully logged out.</p>
          <div className="mt-6">
            <a 
              href="/login" 
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-emerald-600 hover:bg-emerald-700"
            >
              Back to Login
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

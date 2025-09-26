import { Link } from '@tanstack/react-router';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Card } from '@/components/ui/card';

export default function Help() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-sm">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Help & FAQ</h1>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I add a new todo?</h3>
                <p className="text-gray-700">Use the input field at the top of the page and click "Add" or press Enter.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I mark a todo as complete?</h3>
                <p className="text-gray-700">Click the checkbox next to the todo item.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I edit a todo?</h3>
                <p className="text-gray-700">Click the edit icon (pencil) next to the todo item.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">How do I delete a todo?</h3>
                <p className="text-gray-700">Click the delete icon (trash) next to the todo item.</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Is my data saved?</h3>
                <p className="text-gray-700">Yes, all your todos are automatically saved to your browser's local storage.</p>
              </div>
            </div>
            <div className="mt-6 flex space-x-4">
              <Link to="/" className="text-blue-600 hover:text-blue-700 font-medium">
                ← Back to Todos
              </Link>
            </div>
          </Card>
        </div>
      </main>
      <footer className="mt-12">
        <MadeWithApplaa />
      </footer>
    </div>
  );
}
import { Link } from '@tanstack/react-router';
import Header from '@/components/Header';
import { MadeWithApplaa } from '@/components/made-with-applaa';
import { Card } from '@/components/ui/card';

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <div className="max-w-2xl mx-auto">
          <Card className="p-8 bg-white/80 backdrop-blur-sm border border-gray-200/50 shadow-sm">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">About TodoMaster</h1>
            <p className="text-gray-700 mb-4">
              TodoMaster is a modern, clean todo application built with React and TypeScript.
              It features a sleek design with glassmorphism effects, local storage for data persistence,
              and comprehensive functionality including adding, editing, deleting, and marking todos as complete.
            </p>
            <p className="text-gray-700 mb-6">
              Built with premium UI components from shadcn/ui and styled with Tailwind CSS,
              TodoMaster provides an elegant and efficient way to manage your daily tasks.
            </p>
            <div className="flex space-x-4">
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
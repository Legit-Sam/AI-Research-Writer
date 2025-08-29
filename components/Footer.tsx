import { BookOpen, Github, Twitter } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <BookOpen className="h-5 w-5" />
            <span className="font-semibold">AI Research Writer</span>
          </div>
          
          <div className="flex items-center space-x-6">
            <Link 
              href="https://github.com" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Github className="h-5 w-5" />
            </Link>
            <Link 
              href="https://twitter.com" 
              className="text-gray-600 hover:text-gray-900 transition-colors"
            >
              <Twitter className="h-5 w-5" />
            </Link>
            <Link 
              href="/docs" 
              className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
            >
              Documentation
            </Link>
          </div>
        </div>
        
        <div className="mt-8 pt-8 border-t text-center text-sm text-gray-600">
          <p>&copy; 2024 AI Research Writer. Built with Next.js and Gemini AI.</p>
        </div>
      </div>
    </footer>
  );
}
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FileText, PenTool, Download, BookOpen } from "lucide-react";
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <section className="text-center py-16 md:py-24">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 text-gray-900">
            AI Research Writer
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            Transform research papers into structured summaries and engaging blog posts with AI-powered analysis
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/upload">
              <Button size="lg" className="w-full sm:w-auto">
                <FileText className="mr-2 h-5 w-5" />
                Upload Papers & Generate Summaries
              </Button>
            </Link>
            <Link href="/draft">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                <PenTool className="mr-2 h-5 w-5" />
                Draft Blog Posts
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Features</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <FileText className="h-12 w-12 mx-auto mb-4 text-primary" />
                <CardTitle>Research Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Upload PDFs or paste research text to get structured summaries with key findings, methodologies, and insights.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <PenTool className="h-12 w-12 mx-auto mb-4 text-primary" />
                <CardTitle>Blog Generation</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Transform research summaries into engaging, well-structured blog posts with proper academic citations.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Download className="h-12 w-12 mx-auto mb-4 text-primary" />
                <CardTitle>Export Options</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Download your generated content as Markdown or PDF files for easy sharing and publication.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4">
                1
              </div>
              <h3 className="text-xl font-semibold mb-2">Upload Research</h3>
              <p className="text-gray-600">
                Upload PDF files or paste research text directly into our secure platform.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4">
                2
              </div>
              <h3 className="text-xl font-semibold mb-2">AI Analysis</h3>
              <p className="text-gray-600">
                Our AI processes your research, extracting key insights and generating structured summaries.
              </p>
            </div>
            <div className="flex flex-col items-center">
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center text-xl font-bold mb-4">
                3
              </div>
              <h3 className="text-xl font-semibold mb-2">Export & Share</h3>
              <p className="text-gray-600">
                Download your summaries and blog posts in multiple formats for easy sharing.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
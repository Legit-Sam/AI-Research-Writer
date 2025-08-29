"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Upload, FileText, Loader2 } from "lucide-react";
import MarkdownRenderer from "@/components/MarkdownRenderer";

export default function UploadPage() {
  const [files, setFiles] = useState<FileList | null>(null);
  const [researchText, setResearchText] = useState("");
  const [researchQuestion, setResearchQuestion] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [summary, setSummary] = useState("");

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = event.target.files;
    if (selectedFiles) {
      setFiles(selectedFiles);
      // In a real implementation, you'd process PDFs here
      // For now, we'll focus on text input
    }
  };

  const generateSummary = async () => {
    if (!researchText.trim()) {
      alert("Please paste your research text or upload files.");
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch("/api/research-writer", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "summarize",
          researchText,
          researchQuestion,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate summary");
      }

      const data = await response.json();
      setSummary(data.summary);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate summary. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Upload Research Papers</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Upload className="mr-2 h-5 w-5" />
                  Upload Files
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                  <input
                    type="file"
                    multiple
                    accept=".pdf,.txt"
                    onChange={handleFileUpload}
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <FileText className="h-12 w-12 text-gray-400 mb-4" />
                    <p className="text-gray-600 mb-2">
                      Drag and drop PDFs here, or click to select files
                    </p>
                    <p className="text-sm text-gray-400">
                      Supports PDF and TXT files
                    </p>
                  </label>
                </div>
                {files && (
                  <div className="mt-4">
                    <p className="text-sm font-medium mb-2">Selected files:</p>
                    <ul className="text-sm text-gray-600">
                      {Array.from(files).map((file, index) => (
                        <li key={index} className="flex items-center">
                          <FileText className="h-4 w-4 mr-2" />
                          {file.name}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Or Paste Research Text</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="Paste your research paper text here..."
                  value={researchText}
                  onChange={(e) => setResearchText(e.target.value)}
                  rows={8}
                  className="resize-none"
                />
                <Input
                  placeholder="Research question (optional)"
                  value={researchQuestion}
                  onChange={(e) => setResearchQuestion(e.target.value)}
                />
                <Button
                  onClick={generateSummary}
                  disabled={isLoading || !researchText.trim()}
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Summary...
                    </>
                  ) : (
                    "Generate Summary & Notes"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Results Section */}
          <div>
            {summary ? (
              <Card>
                <CardHeader>
                  <CardTitle>AI-Generated Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <MarkdownRenderer content={summary} title="research-summary" />
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-gray-50">
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <FileText className="h-16 w-16 text-gray-300 mb-4" />
                  <p className="text-gray-500 text-center">
                    Upload research papers or paste text to generate AI-powered summaries
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
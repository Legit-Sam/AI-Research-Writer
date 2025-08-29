"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { PenTool, Loader2 } from "lucide-react";
import MarkdownRenderer from "@/components/MarkdownRenderer";

export default function DraftPage() {
  const [title, setTitle] = useState("");
  const [researchNotes, setResearchNotes] = useState("");
  const [citationStyle, setCitationStyle] = useState("APA");
  const [isLoading, setIsLoading] = useState(false);
  const [blogPost, setBlogPost] = useState("");

  const generateBlogPost = async () => {
    if (!title.trim() || !researchNotes.trim()) {
      alert("Please provide both a title and research notes.");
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
          action: "blog",
          title,
          researchNotes,
          citationStyle,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to generate blog post");
      }

      const data = await response.json();
      setBlogPost(data.blogPost);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to generate blog post. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Draft Blog Posts</h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <PenTool className="mr-2 h-5 w-5" />
                  Blog Post Details
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Blog Post Title
                  </label>
                  <Input
                    placeholder="Enter your blog post title..."
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Citation Style
                  </label>
                  <Select value={citationStyle} onValueChange={setCitationStyle}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="APA">APA Style</SelectItem>
                      <SelectItem value="MLA">MLA Style</SelectItem>
                      <SelectItem value="Chicago">Chicago Style</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">
                    Research Notes & Summaries
                  </label>
                  <Textarea
                    placeholder="Paste your research summaries, key findings, and notes here..."
                    value={researchNotes}
                    onChange={(e) => setResearchNotes(e.target.value)}
                    rows={12}
                    className="resize-none"
                  />
                </div>

                <Button
                  onClick={generateBlogPost}
                  disabled={isLoading || !title.trim() || !researchNotes.trim()}
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Generating Blog Post...
                    </>
                  ) : (
                    "Generate Blog Post Draft"
                  )}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Preview Section */}
          <div>
            {blogPost ? (
              <Card>
                <CardHeader>
                  <CardTitle>Generated Blog Post</CardTitle>
                </CardHeader>
                <CardContent>
                  <MarkdownRenderer content={blogPost} title={title || "blog-post"} />
                </CardContent>
              </Card>
            ) : (
              <Card className="bg-gray-50">
                <CardContent className="flex flex-col items-center justify-center py-16">
                  <PenTool className="h-16 w-16 text-gray-300 mb-4" />
                  <p className="text-gray-500 text-center">
                    Fill in the details and generate your AI-powered blog post draft
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>

        {/* Tips Section */}
        <Card className="mt-8">
          <CardHeader>
            <CardTitle>Tips for Better Blog Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-3 gap-4 text-sm">
              <div>
                <h4 className="font-semibold mb-2">Research Notes</h4>
                <p className="text-gray-600">
                  Include key findings, methodologies, sample sizes, and limitations from your research summaries.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Clear Title</h4>
                <p className="text-gray-600">
                  Choose a specific, engaging title that clearly indicates your blog post's focus and scope.
                </p>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Citation Style</h4>
                <p className="text-gray-600">
                  Select the appropriate citation style for your target audience and publication venue.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
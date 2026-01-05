import React, { useEffect } from 'react';
import { ArrowLeft, Calendar, Clock, Tag, Share2, Twitter, Linkedin, Link2, Copy, Check } from 'lucide-react';
import { BlogPost } from './BlogSection';

interface BlogPostPageProps {
  post: BlogPost;
  onBack: () => void;
}

const BlogPostPage: React.FC<BlogPostPageProps> = ({ post, onBack }) => {
  const [copied, setCopied] = React.useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const shareUrl = window.location.href;
  const shareText = `Check out this article: ${post.title}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareTwitter = () => {
    window.open(
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`,
      '_blank'
    );
  };

  const handleShareLinkedIn = () => {
    window.open(
      `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
      '_blank'
    );
  };

  // Simple markdown-like rendering with syntax highlighting
  const renderContent = (content: string) => {
    const lines = content.trim().split('\n');
    const elements: JSX.Element[] = [];
    let inCodeBlock = false;
    let codeContent = '';
    let codeLanguage = '';
    let listItems: string[] = [];
    let inList = false;

    const flushList = () => {
      if (listItems.length > 0) {
        elements.push(
          <ul key={`list-${elements.length}`} className="list-disc list-inside space-y-2 text-slate-300 mb-6 ml-4">
            {listItems.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        );
        listItems = [];
        inList = false;
      }
    };

    lines.forEach((line, index) => {
      // Code block handling
      if (line.startsWith('```')) {
        if (inCodeBlock) {
          // End of code block
          elements.push(
            <div key={`code-${index}`} className="relative group mb-6">
              <div className="absolute top-0 left-0 right-0 h-10 bg-slate-700 rounded-t-xl flex items-center justify-between px-4">
                <span className="text-xs text-slate-400 font-mono">{codeLanguage || 'code'}</span>
                <button
                  onClick={() => navigator.clipboard.writeText(codeContent)}
                  className="text-slate-400 hover:text-white transition-colors"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
              <pre className="bg-slate-800 rounded-xl pt-12 pb-4 px-4 overflow-x-auto border border-slate-700">
                <code className="text-sm font-mono text-slate-300 whitespace-pre">
                  {renderCodeWithHighlighting(codeContent.trim(), codeLanguage)}
                </code>
              </pre>
            </div>
          );
          codeContent = '';
          codeLanguage = '';
          inCodeBlock = false;
        } else {
          // Start of code block
          flushList();
          inCodeBlock = true;
          codeLanguage = line.slice(3).trim();
        }
        return;
      }

      if (inCodeBlock) {
        codeContent += line + '\n';
        return;
      }

      // Headers
      if (line.startsWith('# ')) {
        flushList();
        elements.push(
          <h1 key={index} className="text-4xl font-bold text-white mb-6 mt-8">
            {line.slice(2)}
          </h1>
        );
        return;
      }

      if (line.startsWith('## ')) {
        flushList();
        elements.push(
          <h2 key={index} className="text-2xl font-bold text-white mb-4 mt-8 pb-2 border-b border-slate-700">
            {line.slice(3)}
          </h2>
        );
        return;
      }

      if (line.startsWith('### ')) {
        flushList();
        elements.push(
          <h3 key={index} className="text-xl font-semibold text-white mb-3 mt-6">
            {line.slice(4)}
          </h3>
        );
        return;
      }

      // List items
      if (line.startsWith('- ')) {
        inList = true;
        listItems.push(line.slice(2));
        return;
      }

      // Empty line
      if (line.trim() === '') {
        flushList();
        return;
      }

      // Regular paragraph
      flushList();
      
      // Handle inline code
      const processedLine = line.replace(
        /`([^`]+)`/g,
        '<code class="px-2 py-1 bg-slate-700 rounded text-indigo-400 text-sm font-mono">$1</code>'
      );

      elements.push(
        <p
          key={index}
          className="text-slate-300 leading-relaxed mb-4"
          dangerouslySetInnerHTML={{ __html: processedLine }}
        />
      );
    });

    flushList();
    return elements;
  };

  const renderCodeWithHighlighting = (code: string, language: string) => {
    // Simple syntax highlighting
    const keywords = {
      php: ['<?php', 'namespace', 'use', 'class', 'function', 'public', 'private', 'protected', 'return', 'if', 'else', 'foreach', 'for', 'while', 'new', 'extends', 'implements', 'static', 'const', 'true', 'false', 'null'],
      javascript: ['const', 'let', 'var', 'function', 'return', 'if', 'else', 'for', 'while', 'async', 'await', 'try', 'catch', 'throw', 'new', 'class', 'extends', 'import', 'export', 'from', 'default', 'true', 'false', 'null', 'undefined'],
      python: ['def', 'class', 'return', 'if', 'else', 'elif', 'for', 'while', 'try', 'except', 'finally', 'import', 'from', 'as', 'with', 'True', 'False', 'None', 'and', 'or', 'not', 'in', 'is'],
      sql: ['SELECT', 'FROM', 'WHERE', 'JOIN', 'LEFT', 'RIGHT', 'INNER', 'ON', 'AND', 'OR', 'ORDER', 'BY', 'GROUP', 'HAVING', 'INSERT', 'UPDATE', 'DELETE', 'CREATE', 'TABLE', 'INDEX', 'DROP', 'ALTER', 'AS', 'COUNT', 'SUM', 'AVG'],
      bash: ['cd', 'ls', 'mkdir', 'rm', 'cp', 'mv', 'echo', 'export', 'source', 'pip', 'npm', 'composer', 'php', 'python', 'node'],
      css: ['@import', '@layer', '@apply', '@media', '@keyframes'],
      html: ['div', 'span', 'class', 'id', 'href', 'src', 'alt'],
    };

    const langKeywords = keywords[language as keyof typeof keywords] || [];
    
    let highlighted = code
      // Strings
      .replace(/(["'`])(?:(?=(\\?))\2.)*?\1/g, '<span class="text-green-400">$&</span>')
      // Comments
      .replace(/(\/\/.*$|#.*$|\/\*[\s\S]*?\*\/)/gm, '<span class="text-slate-500">$&</span>')
      // Numbers
      .replace(/\b(\d+)\b/g, '<span class="text-amber-400">$1</span>');

    // Keywords
    langKeywords.forEach((keyword) => {
      const regex = new RegExp(`\\b(${keyword})\\b`, 'g');
      highlighted = highlighted.replace(regex, '<span class="text-purple-400">$1</span>');
    });

    return <span dangerouslySetInnerHTML={{ __html: highlighted }} />;
  };

  return (
    <div className="min-h-screen bg-slate-950">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur-lg border-b border-slate-800/50">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Blog
          </button>

          {/* Share Buttons */}
          <div className="flex items-center gap-2">
            <span className="text-slate-500 text-sm mr-2 hidden sm:block">Share:</span>
            <button
              onClick={handleShareTwitter}
              className="p-2 rounded-lg bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
              title="Share on Twitter"
            >
              <Twitter className="w-4 h-4" />
            </button>
            <button
              onClick={handleShareLinkedIn}
              className="p-2 rounded-lg bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
              title="Share on LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </button>
            <button
              onClick={handleCopyLink}
              className="p-2 rounded-lg bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 transition-all"
              title="Copy link"
            >
              {copied ? <Check className="w-4 h-4 text-green-400" /> : <Link2 className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <div className="relative">
        <div className="aspect-[21/9] max-h-[400px] overflow-hidden">
          <img
            src={post.featuredImage}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-transparent" />
        </div>
      </div>

      {/* Content */}
      <article className="relative max-w-4xl mx-auto px-6 -mt-32">
        {/* Article Header */}
        <div className="mb-12">
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="px-4 py-1.5 rounded-full bg-indigo-500/20 text-indigo-400 text-sm font-medium">
              {post.category}
            </span>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <div className="flex items-center gap-1">
                <Calendar className="w-4 h-4" />
                {post.date}
              </div>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4" />
                {post.readingTime}
              </div>
            </div>
          </div>

          <h1 className="text-3xl md:text-5xl font-bold text-white mb-6 leading-tight">
            {post.title}
          </h1>

          <p className="text-xl text-slate-400 mb-8">
            {post.excerpt}
          </p>

          {/* Author */}
          <div className="flex items-center gap-4 pb-8 border-b border-slate-800">
            <img
              src={post.author.avatar}
              alt={post.author.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="text-white font-medium">{post.author.name}</p>
              <p className="text-slate-500 text-sm">Full-Stack Developer</p>
            </div>
          </div>
        </div>

        {/* Article Body */}
        <div className="prose-custom">
          {renderContent(post.content)}
        </div>

        {/* Tags */}
        <div className="mt-12 pt-8 border-t border-slate-800">
          <div className="flex items-center gap-2 flex-wrap">
            <Tag className="w-5 h-5 text-slate-500" />
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 rounded-lg bg-slate-800/50 text-slate-400 text-sm hover:bg-slate-800 hover:text-white transition-colors cursor-pointer"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Share Section */}
        <div className="mt-12 p-8 rounded-2xl bg-slate-800/30 border border-slate-700/50">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-lg font-semibold text-white mb-1">Enjoyed this article?</h3>
              <p className="text-slate-400 text-sm">Share it with your network!</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleShareTwitter}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#1DA1F2]/10 text-[#1DA1F2] hover:bg-[#1DA1F2]/20 transition-colors"
              >
                <Twitter className="w-4 h-4" />
                Twitter
              </button>
              <button
                onClick={handleShareLinkedIn}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0A66C2]/10 text-[#0A66C2] hover:bg-[#0A66C2]/20 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                LinkedIn
              </button>
              <button
                onClick={handleCopyLink}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700/50 text-slate-300 hover:bg-slate-700 transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Copied!' : 'Copy Link'}
              </button>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-12 mb-24 text-center">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl text-white font-semibold hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to All Articles
          </button>
        </div>
      </article>
    </div>
  );
};

export default BlogPostPage;

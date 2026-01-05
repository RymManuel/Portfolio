import React, { useState } from 'react';
import { Calendar, Clock, ArrowRight, Tag, Search, Filter } from 'lucide-react';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage: string;
  date: string;
  readingTime: string;
  category: string;
  tags: string[];
  author: {
    name: string;
    avatar: string;
  };
}

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    slug: 'getting-started-with-laravel-11',
    title: 'Getting Started with Laravel 11: A Complete Guide',
    excerpt: 'Learn how to set up and build your first Laravel 11 application with this comprehensive tutorial covering routing, controllers, and Eloquent ORM.',
    content: `
# Getting Started with Laravel 11: A Complete Guide

Laravel 11 brings exciting new features and improvements that make PHP development even more enjoyable. In this comprehensive guide, we'll walk through setting up your first Laravel 11 application.

## Prerequisites

Before we begin, make sure you have the following installed:
- PHP 8.2 or higher
- Composer
- Node.js and NPM
- A database (MySQL, PostgreSQL, or SQLite)

## Installation

First, let's create a new Laravel project using Composer:

\`\`\`bash
composer create-project laravel/laravel my-app
cd my-app
php artisan serve
\`\`\`

Your application will be available at \`http://localhost:8000\`.

## Understanding the Directory Structure

Laravel 11 has a streamlined directory structure:

\`\`\`
my-app/
├── app/
│   ├── Http/
│   │   └── Controllers/
│   ├── Models/
│   └── Providers/
├── bootstrap/
├── config/
├── database/
├── public/
├── resources/
├── routes/
├── storage/
└── tests/
\`\`\`

## Creating Your First Route

Open \`routes/web.php\` and add a new route:

\`\`\`php
<?php

use Illuminate\\Support\\Facades\\Route;

Route::get('/', function () {
    return view('welcome');
});

Route::get('/hello', function () {
    return 'Hello, Laravel 11!';
});
\`\`\`

## Creating a Controller

Generate a new controller using Artisan:

\`\`\`bash
php artisan make:controller PostController
\`\`\`

This creates \`app/Http/Controllers/PostController.php\`:

\`\`\`php
<?php

namespace App\\Http\\Controllers;

use Illuminate\\Http\\Request;

class PostController extends Controller
{
    public function index()
    {
        return view('posts.index');
    }

    public function show($id)
    {
        return view('posts.show', ['id' => $id]);
    }
}
\`\`\`

## Working with Eloquent ORM

Create a model with migration:

\`\`\`bash
php artisan make:model Post -m
\`\`\`

Define your migration in \`database/migrations/\`:

\`\`\`php
public function up()
{
    Schema::create('posts', function (Blueprint $table) {
        $table->id();
        $table->string('title');
        $table->text('content');
        $table->string('slug')->unique();
        $table->timestamps();
    });
}
\`\`\`

## Conclusion

Laravel 11 continues to be one of the best PHP frameworks for building modern web applications. With its elegant syntax and powerful features, you can build anything from simple APIs to complex enterprise applications.

Happy coding! 🚀
    `,
    featuredImage: 'https://d64gsuwffb70l.cloudfront.net/695b3c594e93fa82d0631cfc_1767587335261_2887ac4a.png',
    date: 'Dec 28, 2025',
    readingTime: '8 min read',
    category: 'Laravel',
    tags: ['Laravel', 'PHP', 'Backend', 'Tutorial'],
    author: {
      name: 'Rym Manuel Diestro',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586788901_e49b9e07.jpg',
    },
  },
  {
    id: '2',
    slug: 'mastering-tailwind-css',
    title: 'Mastering Tailwind CSS: Tips and Tricks for 2025',
    excerpt: 'Discover advanced Tailwind CSS techniques to build beautiful, responsive interfaces faster than ever with utility-first CSS.',
    content: `
# Mastering Tailwind CSS: Tips and Tricks for 2025

Tailwind CSS has revolutionized how we write CSS. Let's explore some advanced techniques that will take your styling to the next level.

## Custom Configuration

Extend your \`tailwind.config.js\` for custom designs:

\`\`\`javascript
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          500: '#3b82f6',
          900: '#1e3a8a',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.5s ease-in-out',
      },
    },
  },
}
\`\`\`

## Responsive Design Patterns

Use Tailwind's responsive prefixes effectively:

\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
  <div class="p-4 bg-white rounded-lg shadow">
    <!-- Card content -->
  </div>
</div>
\`\`\`

## Component Extraction with @apply

Create reusable component classes:

\`\`\`css
@layer components {
  .btn-primary {
    @apply px-4 py-2 bg-blue-500 text-white rounded-lg 
           hover:bg-blue-600 transition-colors duration-200;
  }
  
  .card {
    @apply p-6 bg-white rounded-xl shadow-lg 
           border border-gray-100;
  }
}
\`\`\`

## Dark Mode Implementation

Enable dark mode with the \`dark:\` prefix:

\`\`\`html
<div class="bg-white dark:bg-gray-900 text-gray-900 dark:text-white">
  <h1 class="text-2xl font-bold">Hello World</h1>
</div>
\`\`\`

## Conclusion

Tailwind CSS empowers developers to build stunning interfaces quickly. Master these techniques and watch your productivity soar!
    `,
    featuredImage: 'https://d64gsuwffb70l.cloudfront.net/695b3c594e93fa82d0631cfc_1767587336482_cbda30cd.png',
    date: 'Dec 25, 2025',
    readingTime: '6 min read',
    category: 'CSS',
    tags: ['Tailwind CSS', 'CSS', 'Frontend', 'Design'],
    author: {
      name: 'Rym Manuel Diestro',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586788901_e49b9e07.jpg',
    },
  },
  {
    id: '3',
    slug: 'python-automation-scripts',
    title: 'Python Automation: 5 Scripts Every Developer Needs',
    excerpt: 'Automate repetitive tasks with these practical Python scripts that will save you hours of manual work every week.',
    content: `
# Python Automation: 5 Scripts Every Developer Needs

Automation is key to developer productivity. Here are five Python scripts that will transform your workflow.

## 1. File Organizer

Automatically organize files by extension:

\`\`\`python
import os
import shutil
from pathlib import Path

def organize_files(directory):
    file_types = {
        'Images': ['.jpg', '.jpeg', '.png', '.gif', '.svg'],
        'Documents': ['.pdf', '.doc', '.docx', '.txt'],
        'Code': ['.py', '.js', '.html', '.css', '.php'],
    }
    
    for filename in os.listdir(directory):
        filepath = Path(directory) / filename
        if filepath.is_file():
            ext = filepath.suffix.lower()
            for folder, extensions in file_types.items():
                if ext in extensions:
                    dest = Path(directory) / folder
                    dest.mkdir(exist_ok=True)
                    shutil.move(str(filepath), str(dest / filename))
                    break

organize_files('/path/to/downloads')
\`\`\`

## 2. Web Scraper

Extract data from websites:

\`\`\`python
import requests
from bs4 import BeautifulSoup

def scrape_headlines(url):
    response = requests.get(url)
    soup = BeautifulSoup(response.content, 'html.parser')
    headlines = soup.find_all('h2', class_='headline')
    return [h.text.strip() for h in headlines]

headlines = scrape_headlines('https://example.com/news')
for headline in headlines:
    print(headline)
\`\`\`

## 3. Database Backup

Automated MySQL backup:

\`\`\`python
import subprocess
from datetime import datetime

def backup_database(db_name, user, password):
    timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
    filename = f'{db_name}_backup_{timestamp}.sql'
    
    command = f'mysqldump -u {user} -p{password} {db_name} > {filename}'
    subprocess.run(command, shell=True)
    print(f'Backup created: {filename}')

backup_database('myapp', 'root', 'password')
\`\`\`

## 4. Email Automation

Send automated reports:

\`\`\`python
import smtplib
from email.mime.text import MIMEText

def send_report(subject, body, to_email):
    msg = MIMEText(body)
    msg['Subject'] = subject
    msg['From'] = 'your@email.com'
    msg['To'] = to_email
    
    with smtplib.SMTP('smtp.gmail.com', 587) as server:
        server.starttls()
        server.login('your@email.com', 'app_password')
        server.send_message(msg)

send_report('Daily Report', 'Here is your report...', 'recipient@email.com')
\`\`\`

## 5. API Health Checker

Monitor your APIs:

\`\`\`python
import requests
import time

def check_api_health(endpoints):
    results = []
    for endpoint in endpoints:
        try:
            start = time.time()
            response = requests.get(endpoint, timeout=10)
            latency = (time.time() - start) * 1000
            results.append({
                'endpoint': endpoint,
                'status': response.status_code,
                'latency_ms': round(latency, 2)
            })
        except Exception as e:
            results.append({
                'endpoint': endpoint,
                'status': 'error',
                'error': str(e)
            })
    return results

apis = ['https://api.example.com/health', 'https://api.example.com/status']
print(check_api_health(apis))
\`\`\`

## Conclusion

These scripts are just the beginning. Python's versatility makes it perfect for automating virtually any task!
    `,
    featuredImage: 'https://d64gsuwffb70l.cloudfront.net/695b3c594e93fa82d0631cfc_1767587337795_2535b9ff.png',
    date: 'Dec 20, 2025',
    readingTime: '10 min read',
    category: 'Python',
    tags: ['Python', 'Automation', 'Scripting', 'Productivity'],
    author: {
      name: 'Rym Manuel Diestro',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586788901_e49b9e07.jpg',
    },
  },
  {
    id: '4',
    slug: 'building-rest-apis-with-django',
    title: 'Building RESTful APIs with Django REST Framework',
    excerpt: 'A step-by-step guide to creating robust, scalable APIs using Django REST Framework with authentication and pagination.',
    content: `
# Building RESTful APIs with Django REST Framework

Django REST Framework (DRF) makes it easy to build powerful APIs. Let's create a complete API from scratch.

## Setup

Install Django and DRF:

\`\`\`bash
pip install django djangorestframework
django-admin startproject myapi
cd myapi
python manage.py startapp posts
\`\`\`

Add to \`settings.py\`:

\`\`\`python
INSTALLED_APPS = [
    ...
    'rest_framework',
    'posts',
]

REST_FRAMEWORK = {
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 10
}
\`\`\`

## Creating Models

\`\`\`python
# posts/models.py
from django.db import models

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['-created_at']
\`\`\`

## Serializers

\`\`\`python
# posts/serializers.py
from rest_framework import serializers
from .models import Post

class PostSerializer(serializers.ModelSerializer):
    class Meta:
        model = Post
        fields = ['id', 'title', 'content', 'created_at', 'updated_at']
\`\`\`

## Views

\`\`\`python
# posts/views.py
from rest_framework import viewsets
from .models import Post
from .serializers import PostSerializer

class PostViewSet(viewsets.ModelViewSet):
    queryset = Post.objects.all()
    serializer_class = PostSerializer
\`\`\`

## URLs

\`\`\`python
# posts/urls.py
from rest_framework.routers import DefaultRouter
from .views import PostViewSet

router = DefaultRouter()
router.register(r'posts', PostViewSet)

urlpatterns = router.urls
\`\`\`

## Conclusion

DRF provides everything you need to build production-ready APIs quickly and efficiently!
    `,
    featuredImage: 'https://d64gsuwffb70l.cloudfront.net/695b3c594e93fa82d0631cfc_1767587344607_9c612c84.png',
    date: 'Dec 15, 2025',
    readingTime: '7 min read',
    category: 'Django',
    tags: ['Django', 'Python', 'API', 'Backend'],
    author: {
      name: 'Rym Manuel Diestro',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586788901_e49b9e07.jpg',
    },
  },
  {
    id: '5',
    slug: 'mysql-optimization-tips',
    title: 'MySQL Performance Optimization: Essential Tips',
    excerpt: 'Learn how to optimize your MySQL database queries and improve application performance with indexing and query optimization.',
    content: `
# MySQL Performance Optimization: Essential Tips

Database performance is crucial for application speed. Here are essential MySQL optimization techniques.

## Indexing Strategies

Create effective indexes:

\`\`\`sql
-- Single column index
CREATE INDEX idx_email ON users(email);

-- Composite index
CREATE INDEX idx_user_date ON orders(user_id, created_at);

-- Check existing indexes
SHOW INDEX FROM users;
\`\`\`

## Query Optimization

Use EXPLAIN to analyze queries:

\`\`\`sql
EXPLAIN SELECT * FROM orders 
WHERE user_id = 1 
AND created_at > '2025-01-01';
\`\`\`

## Avoid SELECT *

Only select needed columns:

\`\`\`sql
-- Bad
SELECT * FROM users WHERE id = 1;

-- Good
SELECT id, name, email FROM users WHERE id = 1;
\`\`\`

## Use Proper JOINs

\`\`\`sql
SELECT u.name, COUNT(o.id) as order_count
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
GROUP BY u.id;
\`\`\`

## Conclusion

Proper indexing and query optimization can dramatically improve your application's performance!
    `,
    featuredImage: 'https://d64gsuwffb70l.cloudfront.net/695b3c594e93fa82d0631cfc_1767587367644_c47e25dc.png',
    date: 'Dec 10, 2025',
    readingTime: '5 min read',
    category: 'Database',
    tags: ['MySQL', 'Database', 'Performance', 'Backend'],
    author: {
      name: 'Rym Manuel Diestro',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586788901_e49b9e07.jpg',
    },
  },
  {
    id: '6',
    slug: 'javascript-async-patterns',
    title: 'Modern JavaScript: Async/Await Patterns Explained',
    excerpt: 'Master asynchronous JavaScript with practical examples of Promises, async/await, and error handling patterns.',
    content: `
# Modern JavaScript: Async/Await Patterns Explained

Asynchronous programming is essential in modern JavaScript. Let's explore the best patterns.

## Promises Basics

\`\`\`javascript
const fetchData = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve({ data: 'Hello World' });
    }, 1000);
  });
};

fetchData()
  .then(result => console.log(result))
  .catch(error => console.error(error));
\`\`\`

## Async/Await

\`\`\`javascript
const getData = async () => {
  try {
    const response = await fetch('https://api.example.com/data');
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error:', error);
    throw error;
  }
};
\`\`\`

## Parallel Execution

\`\`\`javascript
const fetchAll = async () => {
  const [users, posts, comments] = await Promise.all([
    fetch('/api/users').then(r => r.json()),
    fetch('/api/posts').then(r => r.json()),
    fetch('/api/comments').then(r => r.json()),
  ]);
  
  return { users, posts, comments };
};
\`\`\`

## Error Handling

\`\`\`javascript
const safeAsync = async (asyncFn) => {
  try {
    const result = await asyncFn();
    return [result, null];
  } catch (error) {
    return [null, error];
  }
};

const [data, error] = await safeAsync(() => fetchData());
if (error) {
  console.error('Failed:', error);
}
\`\`\`

## Conclusion

Mastering async patterns will make your JavaScript code cleaner and more maintainable!
    `,
    featuredImage: 'https://d64gsuwffb70l.cloudfront.net/695b3c594e93fa82d0631cfc_1767587367012_6143e8ac.png',
    date: 'Dec 5, 2025',
    readingTime: '6 min read',
    category: 'JavaScript',
    tags: ['JavaScript', 'Async', 'Frontend', 'Tutorial'],
    author: {
      name: 'Rym Manuel Diestro',
      avatar: 'https://d64gsuwffb70l.cloudfront.net/695b39beae6715b532d6f84e_1767586788901_e49b9e07.jpg',
    },
  },
];

interface BlogSectionProps {
  onSelectPost: (post: BlogPost) => void;
}

const BlogSection: React.FC<BlogSectionProps> = ({ onSelectPost }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(blogPosts.map((post) => post.category)))];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tags.some((tag) => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = selectedCategory === 'All' || post.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="blog" className="relative py-24 bg-slate-900">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-0 w-[600px] h-[600px] bg-indigo-500/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-sm font-medium mb-4">
            Technical Blog
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Articles &{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-purple-500 bg-clip-text text-transparent">
              Tutorials
            </span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            Sharing knowledge and insights from my development journey
          </p>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          {/* Search */}
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-colors"
            />
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-3 rounded-xl font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                    : 'bg-slate-800/50 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-700'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPosts.map((post, index) => (
            <article
              key={post.id}
              onClick={() => onSelectPost(post)}
              className="group cursor-pointer rounded-2xl bg-slate-800/30 backdrop-blur-sm border border-slate-700/50 overflow-hidden hover:border-indigo-500/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-indigo-500/10"
            >
              {/* Featured Image */}
              <div className="relative aspect-video overflow-hidden">
                <img
                  src={post.featuredImage}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent opacity-60" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-indigo-500/90 backdrop-blur-sm text-white text-xs font-medium">
                  {post.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Meta */}
                <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {post.date}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {post.readingTime}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-400 transition-colors line-clamp-2">
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-slate-400 text-sm mb-4 line-clamp-2">
                  {post.excerpt}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {post.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 rounded-md bg-slate-700/50 text-slate-400 text-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Read More */}
                <div className="flex items-center gap-2 text-indigo-400 font-medium group-hover:gap-3 transition-all">
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* No Results */}
        {filteredPosts.length === 0 && (
          <div className="text-center py-16">
            <Filter className="w-12 h-12 text-slate-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No articles found</h3>
            <p className="text-slate-400">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </section>
  );
};

export default BlogSection;

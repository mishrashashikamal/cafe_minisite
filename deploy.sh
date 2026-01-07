#!/bin/bash

# TableMitra - Deployment Script
echo "🚀 Deploying TableMitra..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm install

# Build the project
echo "🔨 Building the project..."
npm run build

# Check if build was successful
if [ $? -eq 0 ]; then
    echo "✅ Build successful!"
    
    # Start the production server
    echo "🚀 Starting production server..."
    npm start
else
    echo "❌ Build failed. Please check the errors above."
    exit 1
fi

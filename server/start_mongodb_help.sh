#!/bin/bash

echo "🔍 Checking MongoDB Status..."
echo ""

# Check if MongoDB is running
if pgrep -x "mongod" > /dev/null; then
    echo "✅ MongoDB process is running"
else
    echo "❌ MongoDB is NOT running"
    echo ""
    echo "📋 Starting MongoDB..."
    echo ""
    
    # Try different methods to start MongoDB based on installation method
    echo "Method 1: Try Homebrew service (macOS)..."
    if command -v brew &> /dev/null; then
        brew services start mongodb-community 2>/dev/null || brew services start mongodb-community@7.0 2>/dev/null || echo "   Homebrew service not found"
    fi
    
    echo ""
    echo "Method 2: Try manual start..."
    echo "   Run this command manually:"
    echo "   mongod --dbpath ~/data/db"
    echo ""
    echo "Method 3: If MongoDB is installed via MacPorts:"
    echo "   sudo port load mongodb"
    echo ""
    echo "Method 4: If installed globally, try:"
    echo "   mongod"
    echo ""
fi

echo ""
echo "🔍 Check MongoDB connection:"
echo "   mongosh"
echo "   # Then type: exit"
echo ""


echo "🔍 Checking MongoDB Status..."
echo ""

# Check if MongoDB is running
if pgrep -x "mongod" > /dev/null; then
    echo "✅ MongoDB process is running"
else
    echo "❌ MongoDB is NOT running"
    echo ""
    echo "📋 Starting MongoDB..."
    echo ""
    
    # Try different methods to start MongoDB based on installation method
    echo "Method 1: Try Homebrew service (macOS)..."
    if command -v brew &> /dev/null; then
        brew services start mongodb-community 2>/dev/null || brew services start mongodb-community@7.0 2>/dev/null || echo "   Homebrew service not found"
    fi
    
    echo ""
    echo "Method 2: Try manual start..."
    echo "   Run this command manually:"
    echo "   mongod --dbpath ~/data/db"
    echo ""
    echo "Method 3: If MongoDB is installed via MacPorts:"
    echo "   sudo port load mongodb"
    echo ""
    echo "Method 4: If installed globally, try:"
    echo "   mongod"
    echo ""
fi

echo ""
echo "🔍 Check MongoDB connection:"
echo "   mongosh"
echo "   # Then type: exit"
echo ""




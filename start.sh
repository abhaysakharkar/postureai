#!/bin/bash
echo ""
echo "  Starting PostureAI..."
echo "  Checking for Node.js..."
echo ""

if ! command -v node &> /dev/null; then
    echo "  ERROR: Node.js not found!"
    echo ""
    echo "  Install from: https://nodejs.org"
    echo ""
    exit 1
fi

echo "  Node.js found: $(node --version)"
echo ""
node "$(dirname "$0")/server.js"

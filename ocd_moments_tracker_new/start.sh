#!/bin/sh

echo "Starting Node.js API server..."
node /app/server.js &
NODE_PID=$!

echo "Waiting for API to be ready..."
i=0
while [ $i -lt 30 ]; do
    if wget -q --spider http://localhost:8080/health 2>/dev/null; then
        echo "API ready. Starting Nginx..."
        exec nginx -g "daemon off;"
    fi
    if ! kill -0 $NODE_PID 2>/dev/null; then
        echo "Node.js exited unexpectedly."
        exit 1
    fi
    i=$((i + 1))
    sleep 1
done

echo "API did not become ready in time."
exit 1

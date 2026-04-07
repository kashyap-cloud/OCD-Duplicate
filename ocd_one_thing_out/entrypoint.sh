#!/bin/sh

# Replace placeholders in JS files with actual environment variables
echo "Injecting runtime environment variables..."

# Search in all JS files in any subdirectory under /usr/share/nginx/html
# This handles /, /one_thing, /one _thing, etc.
find /usr/share/nginx/html -name "*.js" | while read file; do
  echo "Processing $file"
  if [ -f "$file" ]; then
    sed -i "s|__VITE_NEON_DATABASE_URL__|${VITE_NEON_DATABASE_URL}|g" "$file"
    sed -i "s|__VITE_NEON_API_KEY__|${VITE_NEON_API_KEY}|g" "$file"
    sed -i "s|__VITE_GOOGLE_TRANSLATE_API_KEY__|${VITE_GOOGLE_TRANSLATE_API_KEY}|g" "$file"
    # Also handle some common variations just in case
    sed -i "s|VITE_NEON_DATABASE_URL_PLACEHOLDER|${VITE_NEON_DATABASE_URL}|g" "$file"
  fi
done

echo "Injection complete. Starting Nginx..."
exec "$@"

#!/bin/bash

# Define paths
RAW_DIR="./public/gallery-raw"
PUB_DIR="./public/gallery"
DATA_FILE="./lib/gallery-data.json"

# Create directories if they don't exist
mkdir -p "$RAW_DIR"
mkdir -p "$PUB_DIR"

# Step 1: Copy and Optimize Images
echo "🎨 Optimizing images from $RAW_DIR to $PUB_DIR..."
# Copy everything so we don't destroy their originals
cp "$RAW_DIR"/* "$PUB_DIR"/ 2>/dev/null || true

# Compress, resize, and bake EXIF orientation
if ls "$PUB_DIR"/*.{jpg,JPG,jpeg,JPEG,png,PNG} 1> /dev/null 2>&1; then
    mogrify -auto-orient -resize 1600x1600\> -quality 75 "$PUB_DIR"/*.{jpg,JPG,jpeg,JPEG,png,PNG} 2>/dev/null || true
fi

# Step 2: Generate JSON Manifest
echo "📝 Generating Gallery Manifest..."

echo "[" > "$DATA_FILE"
FIRST=1

for file in "$PUB_DIR"/*; do
    if [ -f "$file" ]; then
        FILENAME=$(basename "$file")
        # Extract width and height using ImageMagick identify
        DIMS=$(identify -format "%w %h" "$file" 2>/dev/null)
        if [ ! -z "$DIMS" ]; then
            WIDTH=$(echo $DIMS | awk '{print $1}')
            HEIGHT=$(echo $DIMS | awk '{print $2}')
            
            if [ $FIRST -eq 0 ]; then
                echo "," >> "$DATA_FILE"
            fi
            FIRST=0
            
            echo -n "  { \"url\": \"/gallery/$FILENAME\", \"width\": $WIDTH, \"height\": $HEIGHT }" >> "$DATA_FILE"
        fi
    fi
done

echo "" >> "$DATA_FILE"
echo "]" >> "$DATA_FILE"

echo "✅ Done! Gallery updated successfully."

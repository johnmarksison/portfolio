#!/bin/bash
# Usage: encode.sh <original.mp4> <out.mp4>
# H.264 High + AAC, native resolution, 2s keyframes, loudness-normalised, web-optimised.
set -euo pipefail
ffmpeg -v error -y -i "$1" -map 0:v:0 -map 0:a:0? \
  -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2,format=yuv420p" \
  -c:v libx264 -preset veryfast -crf 21 -maxrate 6M -bufsize 12M -profile:v high \
  -force_key_frames "expr:gte(t,n_forced*2)" \
  -c:a aac -b:a 128k -ar 48000 -af loudnorm=I=-16:TP=-1.5:LRA=11 -movflags +faststart "$2"

#!/bin/bash
# Usage: make_hls.sh <encoded.mp4> <out_dir>
# Builds adaptive HLS (1080w copy + 720w + 480w) from an H.264/AAC MP4 with 2s keyframes.
set -euo pipefail
in="$1"; out="$2"
[ -s "$out/index.m3u8" ] && exit 0
mkdir -p "$out"
W=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$in")
H=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$in")
hls() { # name, extra args...
  local name=$1; shift
  mkdir -p "$out/$name"
  ffmpeg -v error -y -i "$in" "$@" -f hls -hls_time 4 -hls_playlist_type vod -hls_flags independent_segments \
    -hls_segment_filename "$out/$name/s%03d.ts" "$out/$name/index.m3u8"
}
bw() { # average bandwidth of a rendition, bits/s
  local d=$1; local bytes=$(cat "$d"/*.ts | wc -c)
  local dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$in")
  python3 -c "print(int($bytes*8/$dur*1.15))"
}
master="#EXTM3U\n#EXT-X-VERSION:3\n#EXT-X-INDEPENDENT-SEGMENTS\n"
add() { local name=$1 w=$2 h=$3; master+="#EXT-X-STREAM-INF:BANDWIDTH=$(bw "$out/$name"),RESOLUTION=${w}x${h},CODECS=\"avc1.640028,mp4a.40.2\"\n$name/index.m3u8\n"; }
if [ "$W" -ge 1000 ]; then
  hls 1080 -c copy
  add 1080 $W $H
fi
h720=$(( (H*720/W)/2*2 )); h480=$(( (H*480/W)/2*2 ))
if [ "$W" -ge 1000 ]; then
  hls 720 -vf scale=720:$h720 -c:v libx264 -preset veryfast -crf 22 -maxrate 3M -bufsize 6M -force_key_frames "expr:gte(t,n_forced*2)" -c:a copy
else
  hls 720 -c copy
fi
add 720 720 $h720
hls 480 -vf scale=480:$h480 -c:v libx264 -preset veryfast -crf 23 -maxrate 1400k -bufsize 2800k -force_key_frames "expr:gte(t,n_forced*2)" -c:a aac -b:a 96k
add 480 480 $h480
printf "$master" > "$out/index.m3u8"

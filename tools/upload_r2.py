#!/usr/bin/env python3
"""Upload HLS folders to Cloudflare R2.
Usage: python3 upload_r2.py <hls_root>   (hls_root/<video-id>/index.m3u8 ...)
Env: R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET
"""
import os, sys, mimetypes
from concurrent.futures import ThreadPoolExecutor
import boto3
from botocore.config import Config

root = sys.argv[1]
s3 = boto3.client("s3", endpoint_url=f"https://{os.environ['R2_ACCOUNT_ID']}.r2.cloudflarestorage.com",
                  aws_access_key_id=os.environ["R2_ACCESS_KEY_ID"], aws_secret_access_key=os.environ["R2_SECRET_ACCESS_KEY"],
                  region_name="auto", config=Config(retries={"max_attempts": 5}, max_pool_connections=16))
bucket = os.environ["R2_BUCKET"]
TYPES = {".m3u8": "application/vnd.apple.mpegurl", ".ts": "video/mp2t", ".mp4": "video/mp4"}
files = []
for d, _, fs in os.walk(root, followlinks=True):
    for f in fs:
        if ".part" in d:
            continue
        p = os.path.join(d, f); key = os.path.relpath(p, root).replace(os.sep, "/")
        files.append((p, key))
def up(item):
    p, key = item
    ext = os.path.splitext(p)[1]
    s3.upload_file(p, bucket, key, ExtraArgs={"ContentType": TYPES.get(ext, mimetypes.guess_type(p)[0] or "application/octet-stream"),
                                              "CacheControl": "public, max-age=31536000, immutable" if ext == ".ts" else "public, max-age=300"})
    return key
with ThreadPoolExecutor(12) as ex:
    for i, k in enumerate(ex.map(up, files), 1):
        if i % 200 == 0 or i == len(files): print(f"{i}/{len(files)} {k}", flush=True)

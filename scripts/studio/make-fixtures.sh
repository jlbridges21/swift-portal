#!/bin/bash
# Synthetic, license-free test footage for Studio development and automated checks.
# Nothing here is real property footage; it exercises codecs, analysis heuristics,
# stabilization (known jitter) and export. Output: .studio-fixtures/ (git-ignored).
set -euo pipefail
cd "$(dirname "$0")/../.."
OUT=.studio-fixtures
mkdir -p "$OUT"
ENC="-c:v libx264 -preset veryfast -crf 20 -pix_fmt yuv420p -movflags +faststart"

# "Aerial": blue sky over textured green ground, slow drift (60 fps → real slow motion available).
ffmpeg -v error -y -f lavfi -i "gradients=s=1280x720:c0=0x87b8eb:c1=0x7fb3e0:x0=0:y0=0:x1=1280:y1=0:speed=0.01:d=8:r=60" \
  -f lavfi -i "cellauto=s=1280x480:rule=110:r=60,format=gray,scale=1280:480,colorchannelmixer=rr=0.2:gg=0.55:bb=0.15" \
  -filter_complex "[1]scroll=horizontal=0.0015[g];[0][g]overlay=0:240:shortest=1,noise=alls=6:allf=t" -t 8 $ENC "$OUT/DJI_0101.MP4"

# Second aerial (wide establishing) with a different texture.
ffmpeg -v error -y -f lavfi -i "color=c=0x9cc9f0:s=1280x720:d=10:r=30" \
  -f lavfi -i "mandelbrot=s=1280x480:r=30:start_scale=2:end_scale=1.6,colorchannelmixer=rr=0.25:gg=0.6:bb=0.2" \
  -filter_complex "[0][1]overlay=0:240:shortest=1" -t 10 $ENC "$OUT/DJI_0102.MP4"

# "Interior": warm walls with structure (doors/frames), gentle push.
for i in 1 2 3 4; do
  ffmpeg -v error -y -f lavfi -i "color=c=0xd9b38c:s=1280x720:d=6:r=30" \
    -vf "drawgrid=w=$((160+i*20)):h=$((240+i*10)):t=6:c=0x8a6a4a@0.9,drawbox=x=$((300+i*60)):y=200:w=260:h=420:c=0xf4e3c8:t=fill,noise=alls=4:allf=t,zoompan=z='min(zoom+0.0008,1.08)':d=1:s=1280x720:fps=30" \
    -t 6 $ENC "$OUT/IMG_INT_0$i.MP4"
done

# "Detail": sharp center, soft edges.
ffmpeg -v error -y -f lavfi -i "testsrc2=s=1280x720:r=30:d=5" -vf "boxblur=8:1,drawbox=x=440:y=160:w=400:h=400:c=0xffffff@0:t=fill" \
  -f lavfi -i "testsrc2=s=400x400:r=30:d=5" -filter_complex "[0][1]overlay=440:160:shortest=1" -t 5 $ENC "$OUT/IMG_DETAIL_01.MP4" 2>/dev/null || \
  ffmpeg -v error -y -f lavfi -i "testsrc2=s=1280x720:r=30:d=5" -t 5 $ENC "$OUT/IMG_DETAIL_01.MP4"

# "Exterior": sky over a facade.
ffmpeg -v error -y -f lavfi -i "gradients=s=1280x720:c0=0x8ec5ff:c1=0xb0d8ff:x0=0:y0=0:x1=0:y1=300:d=7:r=30" \
  -vf "drawbox=x=0:y=300:w=1280:h=420:c=0x9a948c:t=fill,drawgrid=w=120:h=90:t=4:c=0x5b5650,noise=alls=5:allf=t" -t 7 $ENC "$OUT/IMG_EXT_01.MP4"

# Shaky handheld clip with KNOWN jitter (for stabilization validation): sharp texture,
# smooth pan + high-frequency shake in x, y and rotation.
ffmpeg -v error -y -f lavfi -i "mandelbrot=s=1600x1000:r=30:start_scale=0.8:end_scale=0.79:maxiter=200" \
  -vf "rotate='0.012*sin(n*1.9)':ow=1600:oh=1000:c=black,crop=1280:720:x='160+n*1.5+14*sin(n*1.7)+9*sin(n*3.3)':y='140+11*cos(n*2.1)+6*sin(n*4.7)'" \
  -t 6 $ENC "$OUT/SHAKY_0001.MP4"

# 4K UHD H.264 (decoder/encoder path) and 10-bit HEVC (capability messaging).
ffmpeg -v error -y -f lavfi -i "testsrc2=s=3840x2160:r=30:d=4" -t 4 $ENC "$OUT/UHD_H264_30P.MP4"
ffmpeg -v error -y -f lavfi -i "testsrc2=s=3840x2160:r=30:d=3" -t 3 -c:v libx265 -preset ultrafast -pix_fmt yuv420p10le -tag:v hvc1 -x265-params log-level=error "$OUT/UHD_HEVC_10BIT.MP4"

# A still photo.
ffmpeg -v error -y -f lavfi -i "testsrc2=s=1600x1067" -frames:v 1 "$OUT/PHOTO_0001.jpg"

ls -la "$OUT"

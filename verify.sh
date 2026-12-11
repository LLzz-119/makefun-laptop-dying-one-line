#!/bin/sh
set -e
cd "$(dirname "$0")"
rm -rf /tmp/laptop-dying-out
MAKEFUN_OUTPUT_DIR=/tmp/laptop-dying-out node main.ts
cat /tmp/laptop-dying-out/entry.txt

#!/usr/bin/env sh
set -e

cd "$(dirname "$0")"

for test_file in src/lib/*.test.ts; do
	echo "== $test_file"
	node "$test_file"
done

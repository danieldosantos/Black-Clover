#!/bin/sh
set -eu
node /opt/clover/init.js
exec "$@"

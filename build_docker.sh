#!/bin/bash
NAMESPACE="${1:-codebase_b1090_app}"
docker build -t "$NAMESPACE" .
#!/usr/bin/env bash
set -euo pipefail

BASE_URL=${BASE_URL:-http://localhost:3000}

echo "Posting AgentCreated event to ${BASE_URL}/mcp/evaluate-demo"
curl -s -X POST "${BASE_URL}/mcp/evaluate-demo" -H "Content-Type: application/json" -d '{"type":"AgentCreated","actor":"demo","correlationId":"demo-1","payload":{"name":"demo-agent"}}' | jq || true

echo "Posting AgentUpdated event to ${BASE_URL}/mcp/evaluate-demo"
curl -s -X POST "${BASE_URL}/mcp/evaluate-demo" -H "Content-Type: application/json" -d '{"type":"AgentUpdated","actor":"demo","correlationId":"demo-2","payload":{"name":"demo-agent"}}' | jq || true

echo "Audit log (last 20 lines):"
tail -n 20 scripts/demo-audit.log || true

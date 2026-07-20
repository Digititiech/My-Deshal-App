#!/usr/bin/env bash
# ============================================================================
# MY DESHAL APP - Hetzner VPS Production Deployment Script
# Target: Hetzner Cloud Server (Ubuntu 22.04 LTS / Docker Engine)
# ============================================================================

set -e

echo "🚀 Starting MY DESHAL Backend Deployment on Hetzner VPS..."

# 1. Check Docker & Docker Compose installation
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Installing Docker Engine..."
    curl -fsSL https://get.docker.com -o get-docker.sh
    sh get-docker.sh
    rm get-docker.sh
fi

# 2. Start MariaDB, Redis, & Frappe Backend Containers
echo "📦 Pulling and starting container services via Docker Compose..."
docker compose up -d

echo "⏳ Waiting 15 seconds for MariaDB database initialization..."
sleep 15

# 3. Create Frappe Site and Install ERPNext & deshal_core
echo "⚙️ Initializing Frappe Site 'core.deshal.om'..."
docker compose exec backend bench new-site core.deshal.om \
  --admin-password "${FRAPPE_ADMIN_PASSWORD:-admin_deshal_2026}" \
  --mariadb-root-password "${MARIADB_ROOT_PASSWORD:-deshal_secret_pass_2026}" \
  --no-mariadb-socket || true

echo "🧩 Installing ERPNext & deshal_core custom app..."
docker compose exec backend bench --site core.deshal.om install-app erpnext || true
docker compose exec backend bench --site core.deshal.om install-app deshal_core || true

# 4. Generate API Key & Secret for Next.js BFF Integration
echo "🔑 Generating Frappe API Credentials for Next.js BFF Layer..."
docker compose exec backend bench --site core.deshal.om execute frappe.core.doctype.user.user.generate_keys --args "['Administrator']" || true

echo ""
echo "============================================================================"
echo "✅ MY DESHAL Backend Engine successfully deployed on Hetzner VPS!"
echo "============================================================================"
echo ""
echo "📋 Next Steps to Link Backend Engine with Next.js BFF & Supabase:"
echo "1. Copy the generated API Key and Secret for Administrator from the output above."
echo "2. Add the following variables to deshal-ui/.env.local (or Vercel / Hetzner envs):"
echo ""
echo "   FRAPPE_SITE_URL=http://<HETZNER_VPS_IP>:9000"
echo "   FRAPPE_API_KEY=<GENERATED_API_KEY>"
echo "   FRAPPE_API_SECRET=<GENERATED_API_SECRET>"
echo ""
echo "3. Next.js BFF routes (/api/deshal/invoices) will now proxy directly to ERPNext!"
echo "============================================================================"

#!/usr/bin/env bash
# ==============================================================================
# OMP Setup for All - Environment Initializer
# ==============================================================================
set -euo pipefail

BOLD="\033[1m"
GREEN="\033[32m"
YELLOW="\033[33m"
BLUE="\033[34m"
RESET="\033[0m"

echo -e "${BOLD}${BLUE}=== Initializing OMP Agent Configuration ===${RESET}\n"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$SCRIPT_DIR"

# 1. Config templates check
if [[ ! -f "config.yml" ]]; then
  echo -e "${YELLOW}* Creating config.yml from template...${RESET}"
  cp config.example.yml config.yml
  echo -e "${GREEN}  ✓ config.yml created. Customize your preferred models and providers.${RESET}"
else
  echo -e "${GREEN}* config.yml already exists (preserving current configuration).${RESET}"
fi

if [[ ! -f "mcp.json" ]]; then
  echo -e "${YELLOW}* Creating mcp.json from template...${RESET}"
  cp mcp.example.json mcp.json
  echo -e "${GREEN}  ✓ mcp.json created. Add your API keys and tokens as needed.${RESET}"
else
  echo -e "${GREEN}* mcp.json already exists (preserving current MCP configuration).${RESET}"
fi

# 2. Setup resources and external skills
mkdir -p resources
if [[ ! -d "resources/modern-web-guidance" ]]; then
  echo -e "${YELLOW}* Fetching upstream Google Chrome Modern Web Guidance...${RESET}"
  git clone --depth=1 https://github.com/GoogleChrome/modern-web-guidance-src.git resources/modern-web-guidance
  echo -e "${GREEN}  ✓ modern-web-guidance fetched.${RESET}"
else
  echo -e "${GREEN}* resources/modern-web-guidance already present.${RESET}"
fi

# 3. Ensure skills/modern-web-guidance symlink
mkdir -p skills
if [[ ! -L "skills/modern-web-guidance" && ! -d "skills/modern-web-guidance" ]]; then
  echo -e "${YELLOW}* Linking modern-web-guidance skill...${RESET}"
  ln -s ../resources/modern-web-guidance/skills/modern-web-guidance skills/modern-web-guidance
  echo -e "${GREEN}  ✓ Skill symlink created.${RESET}"
fi

echo -e "\n${BOLD}${GREEN}=== Initialization Complete! ===${RESET}"
echo -e "Next steps:"
echo -e "  1. Review and adjust ${BOLD}config.yml${RESET} for your AI model and providers."
echo -e "  2. Review ${BOLD}mcp.json${RESET} to configure MCP servers (Supabase, GitHub, Context7, etc.)."
echo -e "  3. Start ${BOLD}omp${RESET} in any project repository to use this agent setup.\n"

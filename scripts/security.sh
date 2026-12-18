#!/usr/bin/env bash
# The Linux CI runners and local validation use identical, checksummed tools.
set -euo pipefail
cd "$(dirname "$0")/.."
cache="${XDG_CACHE_HOME:-$HOME/.cache}/factory-test-public"
tool() {
  local name=$1 version=$2 url=$3 digest=$4
  local dir="$cache/$name-$version"
  if [[ "$(uname -sm)" != 'Linux x86_64' ]]; then
    command -v "$name" || { echo "Install $name $version" >&2; return 1; }
    return
  fi
  if [[ ! -x "$dir/$name" ]]; then
    mkdir -p "$dir"
    curl --fail --silent --show-error --location --retry 3 "$url" -o "$dir/tool.tar.gz"
    printf '%s  %s\n' "$digest" "$dir/tool.tar.gz" | sha256sum --check --status
    tar -xzf "$dir/tool.tar.gz" -C "$dir" "$name"
  fi
  printf '%s\n' "$dir/$name"
}

case "${1:-}" in
  secrets)
    scanner=$(tool gitleaks 8.30.1 \
      https://github.com/gitleaks/gitleaks/releases/download/v8.30.1/gitleaks_8.30.1_linux_x64.tar.gz \
      551f6fc83ea457d62a0d98237cbad105af8d557003051f41f3e7ca7b3f2470eb)
    "$scanner" dir --config .gitleaks.toml --ignore-gitleaks-allow --redact=100 .
    "$scanner" git --config .gitleaks.toml --ignore-gitleaks-allow --redact=100 --log-opts='--all --full-history' .
    ;;
  workflows)
    lint=$(tool actionlint 1.7.12 \
      https://github.com/rhysd/actionlint/releases/download/v1.7.12/actionlint_1.7.12_linux_amd64.tar.gz \
      8aca8db96f1b94770f1b0d72b6dddcb1ebb8123cb3712530b08cc387b349a3d8)
    audit=$(tool zizmor 1.32.0 \
      https://github.com/zizmorcore/zizmor/releases/download/v1.32.0/zizmor-x86_64-unknown-linux-gnu.tar.gz \
      bb110cc765eca9cd7efb2e284a956be5974c60027b0970f16397d86208a9957b)
    "$lint"
    "$audit" --offline .github/workflows
    ;;
  *) echo 'Usage: bash scripts/security.sh secrets|workflows' >&2; exit 2 ;;
esac

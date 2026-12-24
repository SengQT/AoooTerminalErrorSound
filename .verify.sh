set -euo pipefail

npm test 2>&1 | tee /dev/stderr | grep -E '^ +[1-9][0-9]* passing' >/dev/null

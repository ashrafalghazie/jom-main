#!/bin/bash
set -e
cd "$(dirname "$0")"
{ cat src/1-head.html; echo '<script>'; cat src/2-core.js src/3-dress.js src/4-cafe.js src/5-pet.js src/6-room.js; echo '</script>'; echo '</body></html>'; } > index.html

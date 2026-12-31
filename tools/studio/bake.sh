#!/bin/bash
# Bakes everything that lies on the table: islands, ships, cartouche, carpet (paint.mjs does the rest) into ../../assets. Four at a time. bake.sh [filter]
cd "$(dirname "$0")";A=$(cd ../..;pwd)/assets/
{   for k in dog smoke bird sisters nutmeg lantern ring home teeth sleeper awake monster nutfort homefort ship wreck;do echo "isl.mjs $k 640 2 $A";done;echo "isl.mjs vlies 800 2 $A"
  for s in "cartouche 1100 690" "carpet 1024 1024";do echo "scenes.mjs $s 2 $A";done
} | grep -E "${1:-.}" | xargs -P4 -L1 node 2>&1 | grep -v 'GL Driver'

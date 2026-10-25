#!/bin/bash
LOG=/home/z/my-project/dev.log
setsid bash -c "cd /home/z/my-project && exec bun run dev >> $LOG 2>&1" < /dev/null > /dev/null 2>&1 &
exit 0

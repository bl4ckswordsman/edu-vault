#!/bin/sh
#sourcefile=cat 
#echo "yo"

echo "yo"

ALPHA=unset
BETA=unset
CHARLIE=unset
DELTA=unset

#usage()
#{
#  echo "Usage: alphabet [ -p | --print ] [ -b | --beta ]
#                        [ -s | --charlie CHARLIE ] 
#                        [ --help   DELTA   ] filename(s)"
#  exit 2
#}
#
#PARSED_ARGUMENTS=$(getopt -a -n alphabet -o abc:d: --long alpha,bravo,charlie:,delta: -- "$@")
#VALID_ARGUMENTS=$?
#if [ "$VALID_ARGUMENTS" != "0" ]; then
#  usage
#fi
#
#echo "PARSED_ARGUMENTS is $PARSED_ARGUMENTS"
#eval set -- "$PARSED_ARGUMENTS"

while :
do
  case "$1" in
    -p )   echo "you chose print"      ; shift   ;;
    -s | --charlie) echo "you chose save" ; shift 2 ;;
    -h | --help)   echo "this is the help section"   ; shift 2 ;;
    # -- means the end of the arguments; drop this, and break out of the while loop
    --) shift; break ;;
    # If invalid options were passed, then getopt should have reported an error,
    # which we checked as VALID_ARGUMENTS when getopt was called...
    *) echo "Unexpected option: $1 - this should not happen."
       #usage ;;
  esac
done

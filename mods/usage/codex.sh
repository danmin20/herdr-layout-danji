#!/bin/bash
# Prints Codex plan usage for the usage mod: Codex's own answer to account/rateLimits/read, one JSON
# line, from its app server (`codex app-server`, JSON-RPC over stdio). Codex signs in with its own
# login (~/.codex); no token passes through this script. Exits 3 (printing NO_CODEX) when there is
# no codex command.
set -uo pipefail
PATH="$PATH:/opt/homebrew/bin:/usr/local/bin:$HOME/.local/bin"
codex="$(command -v codex 2>/dev/null)" || codex=""
if [ -z "$codex" ]; then
  echo "NO_CODEX"
  exit 3
fi

# 20 seconds at most. The app server stays open until it has answered, then it is stopped.
exec /usr/bin/perl -e '
  use strict; use warnings; use IPC::Open2; use IO::Handle;
  my $pid;
  $SIG{ALRM} = sub { kill "TERM", $pid if $pid; print STDERR "Codex did not answer\n"; exit 4 };
  alarm 20;
  $pid = open2(my $out, my $in, "/bin/sh", "-c", q{exec "$0" app-server 2>/dev/null}, $ARGV[0]);
  $in->autoflush(1);
  print $in qq({"jsonrpc":"2.0","id":1,"method":"initialize","params":{"clientInfo":{"name":"herdr-usage","title":"Herdr usage","version":"1.0"}}}\n);
  my $ready = 0;
  while (my $l = <$out>) {
    if (!$ready && $l =~ /"id":1[,}]/) {
      $ready = 1;
      print $in qq({"jsonrpc":"2.0","method":"initialized"}\n);
      print $in qq({"jsonrpc":"2.0","id":2,"method":"account/rateLimits/read"}\n);
    } elsif ($l =~ /"id":2[,}]/) {
      print $l;
      kill "TERM", $pid; waitpid $pid, 0;
      exit 0;
    }
  }
  print STDERR "Codex app server closed\n";
  exit 5;
' "$codex"

#!/bin/sh
# From any directory: bootstrap a pinned Maven distribution into a fresh directory.
set -eu
dest=${1:?Destination directory required}
version=3.9.9
name=apache-maven-$version-bin.tar.gz
digest=a555254d6b53d267965a3404ecb14e53c3827c09c3b94b5678835887ab404556bfaf78dcfe03ba76fa2508649dca8531c74bca4d5846513522404d48e8c4ac8b
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
if [ "$#" -ge 2 ]; then
    cp "$2" "$work/$name"
else
    curl --fail --show-error --silent --location --retry 2 \
        "https://repo.maven.apache.org/maven2/org/apache/maven/apache-maven/$version/$name" -o "$work/$name"
fi
(cd "$work"; printf '%s  %s\n' "$digest" "$name" | sha512sum -c -)
mkdir -p "$dest"
if [ -e "$dest/apache-maven-$version" ]; then
    echo "MAVEN_DESTINATION_EXISTS: $dest/apache-maven-$version" >&2
    exit 1
fi
tar -xzf "$work/$name" -C "$dest"
"$dest/apache-maven-$version/bin/mvn" --version

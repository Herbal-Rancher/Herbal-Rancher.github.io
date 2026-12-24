#!/usr/bin/env python3
"""Guarded install: dry-run by default; never overwrites an unexpected existing file."""
import argparse
import hashlib
import json
from pathlib import Path
import shutil
import sys

def digest(path):
    return hashlib.sha256(path.read_bytes().replace(b"\r\n",b"\n")).hexdigest()

def main():
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo",type=Path,required=True)
    parser.add_argument("--apply",action="store_true")
    args=parser.parse_args()
    package=Path(__file__).resolve().parent.parent
    dest=args.repo.resolve()
    if dest==package or not (dest/"_config.yml").is_file():
        parser.error("Use a separate existing Jekyll repository containing _config.yml.")
    manifest=json.loads((package/"_tools/release-manifest.json").read_text())
    changes=[];conflicts=[]
    for item in manifest["files"]:
        rel=Path(item["path"])
        source=package/rel;target=dest/rel
        if rel.is_absolute() or ".." in rel.parts or source.is_symlink():
            parser.error("Invalid manifest path.")
        if not target.resolve().is_relative_to(dest) or target.is_symlink():
            conflicts.append((rel,"unsafe destination"));continue
        if not source.is_file() or digest(source)!=item["after"]:
            conflicts.append((rel,"package integrity mismatch"));continue
        if target.exists():
            if not target.is_file():
                conflicts.append((rel,"destination is not a file"));continue
            if digest(target)==item["after"]:print("UNCHANGED",rel);continue
            if digest(target) not in item["before"]:
                conflicts.append((rel,"newer or different local contents"));continue
        elif None not in item["before"]:
            conflicts.append((rel,"expected baseline file missing"));continue
        changes.append((source,target));print("UPDATE" if target.exists() else "ADD",rel)
    if conflicts:
        for rel,reason in conflicts:print("CONFLICT",rel,"—",reason)
        print("No files written. Review/merge conflicts manually before installation.")
        return 1
    if not args.apply:
        print(f"Dry run: {len(changes)} changes. Back up and create a Git branch before running with --apply.")
        return 0
    for source,target in changes:
        target.parent.mkdir(parents=True,exist_ok=True)
        shutil.copyfile(source,target)
    print(f"Applied {len(changes)} changes. Review git diff and run the release acceptance checks. Not deployed.")
    return 0
if __name__=="__main__":sys.exit(main())

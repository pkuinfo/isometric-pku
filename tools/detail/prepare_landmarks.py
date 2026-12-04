"""Verify the 2.0 release and apply its own offline site-detail geometry patches."""
import hashlib
import json
import subprocess
import sys
import zipfile
from pathlib import Path
from mesh_source import prepare

def build(repo,archive,work):
    index=json.loads((repo/'app/assets-manifest.json').read_bytes())
    with archive.open('rb') as inp:
        if hashlib.file_digest(inp,'sha256').hexdigest()!=index['archive']['sha256']:
            raise ValueError('Release archive digest mismatch')
    with zipfile.ZipFile(archive) as z:
        for entry in index['files']:
            name=entry['path']
            if not name.startswith('app/assets/runtime-v46/scene/'):continue
            dest=repo/name;dest.parent.mkdir(parents=True,exist_ok=True)
            raw=z.read('blobs/'+entry['sha256'])
            if hashlib.sha256(raw).hexdigest()!=entry['sha256']:raise ValueError(name)
            dest.write_bytes(raw)
    for script in ['bake-canopy-cache.cjs','bake-site-fabric.cjs']:
        subprocess.run(['node',str(repo/'app/tools'/script)],check=True)
    prepare(repo,archive,work,landscape=False,effective=True)
    prepare(repo,archive,work,landscape=True,effective=True)

if __name__=='__main__':build(*map(Path,sys.argv[1:4]))

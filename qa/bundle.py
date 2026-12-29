"""Verify a public package without executing its JS or desktop installer."""
import hashlib
import json
from pathlib import Path
import tarfile
import zipfile

root = Path(__file__).resolve().parents[1]
dist = root / 'dist'
version = json.loads((root / 'package.json').read_text('utf8'))['version']
name = 'dsh-harmonia-1214'
tgz = dist / f'{name}-{version}.tgz'
files = {'package.json', 'skin.json', 'cordis.patch.yml', 'lib/client.js', 'lib/index.js', 'NOTICE.md'}
with tarfile.open(tgz, 'r:gz') as archive:
    assert {f'package/{x}' for x in files} == set(archive.getnames())
    assert len(archive.getmembers()) == len(files)
    for item in archive:
        assert item.isfile()
        payload = archive.extractfile(item).read()
        assert (dist / name / item.name[8:]).read_bytes() == payload

manifest = json.loads((dist / name / 'package.json').read_text('utf8'))
assert manifest['version'] == version and manifest['name'] == name
assert 'scripts' not in manifest
notice = (dist / name / 'NOTICE.md').read_text('utf8')
assert 'MIT License' in notice and '公开版使用原创日轮' in notice
assert 'HarmonyOS Sans Fonts License Agreement' in notice
client = (dist / name / 'lib/client.js').read_bytes()
assert b'__FONT_SC__' not in client and b'__MIST__' not in client
assert b'__ModuleLoader__' in client
sha = lambda b: hashlib.sha256(b).hexdigest().upper()
with zipfile.ZipFile(dist / f'万象之境-{version}-Windows.zip') as z:
    assert z.testzip() is None
    assert len(z.namelist()) == 6
    assert z.read('HARMONIA-1214/' + tgz.name) == tgz.read_bytes()
    switch = z.read('HARMONIA-1214/switch.ps1').decode('utf-8-sig')
    assert sha(client) in switch and sha(tgz.read_bytes()) in switch
print('Verified public Windows and renderer packages:', version, sha(tgz.read_bytes()))

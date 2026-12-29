from pathlib import Path
import tarfile,io,gzip,hashlib
d=Path(__file__).resolve().parent/'dist'
p=d/'dsh-harmonia-1214'
out=d/'dsh-harmonia-1214-1.0.0.tgz'
with out.open('wb') as o,gzip.GzipFile(fileobj=o,mode='wb',filename='',mtime=0,compresslevel=9) as z,tarfile.open(mode='w',fileobj=z,format=tarfile.USTAR_FORMAT) as t:
 for f in sorted(p.rglob('*')):
  if f.is_file():
   data=f.read_bytes()
   a=tarfile.TarInfo('package/'+f.relative_to(p).as_posix())
   a.size=len(data);a.mode=0o644;t.addfile(a,io.BytesIO(data))
with tarfile.open(out,'r:gz') as t:
 for m in t.getmembers():
  assert m.isfile() and t.extractfile(m).read()==(p/m.name[8:]).read_bytes()
print(out.name,out.stat().st_size,hashlib.sha256(out.read_bytes()).hexdigest())

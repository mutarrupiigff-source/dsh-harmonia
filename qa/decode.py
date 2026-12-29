"""Optional optical round trip of both exported pages in landscape.cjs."""
from pathlib import Path
import sys
import zxingcpp
from PIL import Image

directory=Path(sys.argv[1])
parts=[]
for name in ('downloadQR.png','qr2.png'):
    with Image.open(directory/name) as im:
        code=zxingcpp.read_barcode(im)
        assert code is not None, name
        assert len(code.bytes)<=480
        parts.append(code.bytes.decode('utf-8'))
text='早班车六点十分发车。\n先锁定高光，再沿山脊平移。\n'+'轻装出发 🏔️，石阶有霜。'*17+'记得带上备用电池。'
assert ''.join(parts)==text
print('Verified two separate QR images, bytes =',len(text.encode()))

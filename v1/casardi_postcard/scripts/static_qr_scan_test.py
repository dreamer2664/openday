"""Independent synthetic QR scanning, using the current sender URL/matrices.
This is NOT a physical camera test. Run the Node codec test first.
"""
from pathlib import Path
import json,numpy as np
from PIL import Image,ImageOps,ImageFilter
import zxingcpp
ROOT=Path(__file__).resolve().parent.parent
OUT=ROOT/'docs/test-results'
results=[]
for f in json.loads((OUT/'static-qr-fixtures.json').read_text()):
 im=ImageOps.expand(Image.fromarray((1-np.array(f['matrix'],dtype=np.uint8))*255).convert('L'),border=4,fill=255)
 transformed={'four_pixels_per_module':im.resize((im.width*4,im.height*4),Image.Resampling.NEAREST),'320px_display':im.resize((320,320),Image.Resampling.NEAREST),'440px_blur_0.6':im.resize((440,440),Image.Resampling.NEAREST).filter(ImageFilter.GaussianBlur(.6)),'rotated_8_degrees':im.resize((440,440),Image.Resampling.NEAREST).rotate(8,expand=True,fillcolor=255)}
 for label,test in transformed.items():
  barcode=zxingcpp.read_barcode(np.array(test),formats=zxingcpp.BarcodeFormat.QRCode);assert barcode and barcode.text==f['url'],(f['label'],label)
  results.append({'fixture':f['label'],'condition':label,'URL_chars':f['url_chars'],'QR_version_Q':f['QR_version'],'result':'PASS'})
report={'result':'PASS','edition':'static-qr-1','synthetic_independent_ZXing_decodes':len(results),'cases':results,'physical_phone_camera':'NOT TESTED','maximum_real_primary_URL_chars':max(x['URL_chars'] for x in results)}
(OUT/'static-qr-synthetic-scans.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n');print(json.dumps(report,ensure_ascii=False,indent=2))

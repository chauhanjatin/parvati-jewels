const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');

const RAW_BRACELETS_CSV = `PRODUCT DETAILS,,,,,,,,
Product Name,Classic Emerald Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 521,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Classic,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,PRONG SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 521 uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Emerald Cut,,,,,,,
SETTING,PRONG SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
4.2×3.0,25,0.25,27,6.75,0,PRONG SETTING,DE,VVS/VS
4×2.8,20,0.2,28,5.6,0,PRONG SETTING,DE,VVS/VS
3.5×2.5,15,0.15,31,4.65,0,PRONG SETTING,DE,VVS/VS
3×2,10,0.1,37,3.7,0,PRONG SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
4.2×3.0,6.75,7.3,8.49,10.15,13.25,,,
4×2.8,5.6,7.4,8.6,10.29,13.43,,,
3.5×2.5,4.65,6.2,7.21,8.62,11.25,,,
3×2,3.7,5.2,6.05,7.23,9.44,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,7.3,4.2×3.0,6.75,,,
14KT Gold,Not supplied,Not supplied,8.49,4.2×3.0,6.75,,,
18KT Gold,Not supplied,Not supplied,10.15,4.2×3.0,6.75,,,
Platinum,Not supplied,Not supplied,13.25,4.2×3.0,6.75,,,
9KT Gold,Not supplied,Not supplied,7.4,4×2.8,5.6,,,
14KT Gold,Not supplied,Not supplied,8.6,4×2.8,5.6,,,
18KT Gold,Not supplied,Not supplied,10.29,4×2.8,5.6,,,
Platinum,Not supplied,Not supplied,13.43,4×2.8,5.6,,,
9KT Gold,Not supplied,Not supplied,6.2,3.5×2.5,4.65,,,
14KT Gold,Not supplied,Not supplied,7.21,3.5×2.5,4.65,,,
18KT Gold,Not supplied,Not supplied,8.62,3.5×2.5,4.65,,,
Platinum,Not supplied,Not supplied,11.25,3.5×2.5,4.65,,,
9KT Gold,Not supplied,Not supplied,5.2,3×2,3.7,,,
14KT Gold,Not supplied,Not supplied,6.05,3×2,3.7,,,
18KT Gold,Not supplied,Not supplied,7.23,3×2,3.7,,,
Platinum,Not supplied,Not supplied,9.44,3×2,3.7,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),4.2×3.0,27,6.75,0,7.3,8.49,10.15,13.25
7 Inches (estimated),4×2.8,28,5.6,0,7.4,8.6,10.29,13.43
7 Inches (estimated),3.5×2.5,31,4.65,0,6.2,7.21,8.62,11.25
7 Inches (estimated),3×2,37,3.7,0,5.2,6.05,7.23,9.44
PRODUCT DESCRIPTION,,,,,,,,
Description,This classic emerald cut tennis bracelet showcases emerald cut stones in a refined prong setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Across Set Oval Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 522,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Across Set,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,PRONG SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 522 uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Oval Cut,,,,,,,
SETTING,PRONG SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
5×3.0,25,0.25,32,8.1,0,PRONG SETTING,DE,VVS/VS
4.7×3.4,20,0.2,31,6.25,0,PRONG SETTING,DE,VVS/VS
4.3×3.0,15,0.15,40,6,0,PRONG SETTING,DE,VVS/VS
3.7×2.7,10,0.1,51,5.1,0,PRONG SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
5×3.0,8.1,12,13.95,16.69,21.78,,,
4.7×3.4,6.25,11.1,12.9,15.44,20.15,,,
4.3×3.0,6,10.7,12.44,14.88,19.42,,,
3.7×2.7,5.1,9.1,10.58,12.66,16.52,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,12,5×3.0,8.1,,,
14KT Gold,Not supplied,Not supplied,13.95,5×3.0,8.1,,,
18KT Gold,Not supplied,Not supplied,16.69,5×3.0,8.1,,,
Platinum,Not supplied,Not supplied,21.78,5×3.0,8.1,,,
9KT Gold,Not supplied,Not supplied,11.1,4.7×3.4,6.25,,,
14KT Gold,Not supplied,Not supplied,12.9,4.7×3.4,6.25,,,
18KT Gold,Not supplied,Not supplied,15.44,4.7×3.4,6.25,,,
Platinum,Not supplied,Not supplied,20.15,4.7×3.4,6.25,,,
9KT Gold,Not supplied,Not supplied,10.7,4.3×3.0,6,,,
14KT Gold,Not supplied,Not supplied,12.44,4.3×3.0,6,,,
18KT Gold,Not supplied,Not supplied,14.88,4.3×3.0,6,,,
Platinum,Not supplied,Not supplied,19.42,4.3×3.0,6,,,
9KT Gold,Not supplied,Not supplied,9.1,3.7×2.7,5.1,,,
14KT Gold,Not supplied,Not supplied,10.58,3.7×2.7,5.1,,,
18KT Gold,Not supplied,Not supplied,12.66,3.7×2.7,5.1,,,
Platinum,Not supplied,Not supplied,16.52,3.7×2.7,5.1,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),5×3.0,32,8.1,0,12,13.95,16.69,21.78
7 Inches (estimated),4.7×3.4,31,6.25,0,11.1,12.9,15.44,20.15
7 Inches (estimated),4.3×3.0,40,6,0,10.7,12.44,14.88,19.42
7 Inches (estimated),3.7×2.7,51,5.1,0,9.1,10.58,12.66,16.52
PRODUCT DESCRIPTION,,,,,,,,
Description,This across set oval cut tennis bracelet showcases oval cut stones in a refined prong setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Classic Pear Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 523,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Classic,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,PRONG SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 523 uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Pear Cut,,,,,,,
SETTING,PRONG SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
5.5×3.5,25,0.25,24,6,0,PRONG SETTING,DE,VVS/VS
5×3.2,20,0.2,27,5.4,0,PRONG SETTING,DE,VVS/VS
4.6×3.0,15,0.15,31,4.65,0,PRONG SETTING,DE,VVS/VS
4×2.6,10,0.1,31,3.1,0,PRONG SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
5.5×3.5,6,9.5,11.04,13.21,17.24,,,
5×3.2,5.4,8.2,9.53,11.41,14.88,,,
4.6×3.0,4.65,7.5,8.72,10.43,13.61,,,
4×2.6,3.1,6.3,7.32,8.76,11.43,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,9.5,5.5×3.5,6,,,
14KT Gold,Not supplied,Not supplied,11.04,5.5×3.5,6,,,
18KT Gold,Not supplied,Not supplied,13.21,5.5×3.5,6,,,
Platinum,Not supplied,Not supplied,17.24,5.5×3.5,6,,,
9KT Gold,Not supplied,Not supplied,8.2,5×3.2,5.4,,,
14KT Gold,Not supplied,Not supplied,9.53,5×3.2,5.4,,,
18KT Gold,Not supplied,Not supplied,11.41,5×3.2,5.4,,,
Platinum,Not supplied,Not supplied,14.88,5×3.2,5.4,,,
9KT Gold,Not supplied,Not supplied,7.5,4.6×3.0,4.65,,,
14KT Gold,Not supplied,Not supplied,8.72,4.6×3.0,4.65,,,
18KT Gold,Not supplied,Not supplied,10.43,4.6×3.0,4.65,,,
Platinum,Not supplied,Not supplied,13.61,4.6×3.0,4.65,,,
9KT Gold,Not supplied,Not supplied,6.3,4×2.6,3.1,,,
14KT Gold,Not supplied,Not supplied,7.32,4×2.6,3.1,,,
18KT Gold,Not supplied,Not supplied,8.76,4×2.6,3.1,,,
Platinum,Not supplied,Not supplied,11.43,4×2.6,3.1,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),5.5×3.5,24,6,0,9.5,11.04,13.21,17.24
7 Inches (estimated),5×3.2,27,5.4,0,8.2,9.53,11.41,14.88
7 Inches (estimated),4.6×3.0,31,4.65,0,7.5,8.72,10.43,13.61
7 Inches (estimated),4×2.6,31,3.1,0,6.3,7.32,8.76,11.43
PRODUCT DESCRIPTION,,,,,,,,
Description,This classic pear cut tennis bracelet showcases pear cut stones in a refined prong setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Classic Round Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 524,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Classic,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,PRONG SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 524 uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Round Cut,,,,,,,
SETTING,PRONG SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
2.00,3,0.03,43,1.3,0,PRONG SETTING,DE,VVS/VS
2.50,6,0.06,42,2.5,0,PRONG SETTING,DE,VVS/VS
3.00,10,0.1,38,3.8,0,PRONG SETTING,DE,VVS/VS
3.50,15,0.15,33,5,0,PRONG SETTING,DE,VVS/VS
3.80,20,0.2,34,6.8,0,PRONG SETTING,DE,VVS/VS
4.00,25,0.25,29,7.3,0,PRONG SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
2.00,1.3,6,6.98,8.35,10.89,,,
2.50,2.5,7.3,8.49,10.15,13.25,,,
3.00,3.8,9,10.46,12.52,16.34,,,
3.50,5,9.8,11.39,13.63,17.79,,,
3.80,6.8,11,12.79,15.3,19.97,,,
4.00,7.3,11.8,13.72,16.41,21.42,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,6,2.00,1.3,,,
14KT Gold,Not supplied,Not supplied,6.98,2.00,1.3,,,
18KT Gold,Not supplied,Not supplied,8.35,2.00,1.3,,,
Platinum,Not supplied,Not supplied,10.89,2.00,1.3,,,
9KT Gold,Not supplied,Not supplied,7.3,2.50,2.5,,,
14KT Gold,Not supplied,Not supplied,8.49,2.50,2.5,,,
18KT Gold,Not supplied,Not supplied,10.15,2.50,2.5,,,
Platinum,Not supplied,Not supplied,13.25,2.50,2.5,,,
9KT Gold,Not supplied,Not supplied,9,3.00,3.8,,,
14KT Gold,Not supplied,Not supplied,10.46,3.00,3.8,,,
18KT Gold,Not supplied,Not supplied,12.52,3.00,3.8,,,
Platinum,Not supplied,Not supplied,16.34,3.00,3.8,,,
9KT Gold,Not supplied,Not supplied,9.8,3.50,5,,,
14KT Gold,Not supplied,Not supplied,11.39,3.50,5,,,
18KT Gold,Not supplied,Not supplied,13.63,3.50,5,,,
Platinum,Not supplied,Not supplied,17.79,3.50,5,,,
9KT Gold,Not supplied,Not supplied,11,3.80,6.8,,,
14KT Gold,Not supplied,Not supplied,12.79,3.80,6.8,,,
18KT Gold,Not supplied,Not supplied,15.3,3.80,6.8,,,
Platinum,Not supplied,Not supplied,19.97,3.80,6.8,,,
9KT Gold,Not supplied,Not supplied,11.8,4.00,7.3,,,
14KT Gold,Not supplied,Not supplied,13.72,4.00,7.3,,,
18KT Gold,Not supplied,Not supplied,16.41,4.00,7.3,,,
Platinum,Not supplied,Not supplied,21.42,4.00,7.3,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),2.00,43,1.3,0,6,6.98,8.35,10.89
7 Inches (estimated),2.50,42,2.5,0,7.3,8.49,10.15,13.25
7 Inches (estimated),3.00,38,3.8,0,9,10.46,12.52,16.34
7 Inches (estimated),3.50,33,5,0,9.8,11.39,13.63,17.79
7 Inches (estimated),3.80,34,6.8,0,11,12.79,15.3,19.97
7 Inches (estimated),4.00,29,7.3,0,11.8,13.72,16.41,21.42
PRODUCT DESCRIPTION,,,,,,,,
Description,This classic round cut tennis bracelet showcases round cut stones in a refined prong setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Station Style Mixed Shape Tennis Bracelet,,,,,,,
Product Code,PJBR 525,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Station Style,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,PRONG SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 525 uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Mixed Shape,,,,,,,
SETTING,PRONG SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
Not supplied,5,0.05,Not confirmed,2.29,0,PRONG SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
Not supplied,2.29,6.9,8.02,9.6,12.52,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,6.9,Not supplied,2.29,,,
14KT Gold,Not supplied,Not supplied,8.02,Not supplied,2.29,,,
18KT Gold,Not supplied,Not supplied,9.6,Not supplied,2.29,,,
Platinum,Not supplied,Not supplied,12.52,Not supplied,2.29,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),Not supplied,Not confirmed,2.29,0,6.9,8.02,9.6,12.52
PRODUCT DESCRIPTION,,,,,,,,
Description,This station style mixed shape tennis bracelet showcases mixed shape stones in a refined prong setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Slim Mixed Baguette and Round Tennis Bracelet,,,,,,,
Product Code,PJBR 21,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Slim,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,PRONG SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 21 uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Mixed Baguette and Round,,,,,,,
SETTING,PRONG SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
3.5×2.2 / 2,11-3,Not confirmed,Not confirmed,2.68,0,PRONG SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
3.5×2.2 / 2,2.68,4.7,5.46,6.54,8.53,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,4.7,3.5×2.2 / 2,2.68,,,
14KT Gold,Not supplied,Not supplied,5.46,3.5×2.2 / 2,2.68,,,
18KT Gold,Not supplied,Not supplied,6.54,3.5×2.2 / 2,2.68,,,
Platinum,Not supplied,Not supplied,8.53,3.5×2.2 / 2,2.68,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),3.5×2.2 / 2,Not confirmed,2.68,0,4.7,5.46,6.54,8.53
PRODUCT DESCRIPTION,,,,,,,,
Description,This slim mixed baguette and round tennis bracelet showcases mixed baguette and round stones in a refined prong setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Interlinked Multi Band Round Cut Bangle,,,,,,,
Product Code,GBG-RD-26,,,,,,,
Product Type,Bangle,,,,,,,
Product Style,Interlinked Multi Band,,,,,,,
Bracelet Type,Interlinked rigid bangle set,,,,,,,
Setting Type,PAVÉ SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (CAD; 56 MM diameter),,,,,,,
Clasp Type,Not Applicable,,,,,,,
Clasp Metal Weight,Not Applicable,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,GBG-RD-26 uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Round Cut,,,,,,,
SETTING,PAVÉ SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
3.0 / 2.8,—,0.10 / 0.08,188 / 128 (CAD),29.04,0,PAVÉ SETTING,DE,VVS/VS
Calculation basis,3.0 MM × 188 × 0.10 CT + 2.8 MM × 128 × 0.08 CT = 29.04 CT estimated; all pavé rows treated as primary stones.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
3.0 / 2.8,29.04,145.63,169.37,202.57,264.32,,,
Weight basis,"Estimated from CAD 10KT 150 GM; assumed 10KT/9KT density ratio 1.03; 14KT/9KT 1.163, 18KT/9KT 1.391, platinum/9KT 1.815.",,,,,,,
TOTAL BANGLE METAL WEIGHT,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,145.63,Not Applicable,145.63,3.0 / 2.8,29.04,,,
14KT Gold,169.37,Not Applicable,169.37,3.0 / 2.8,29.04,,,
18KT Gold,202.57,Not Applicable,202.57,3.0 / 2.8,29.04,,,
Platinum,264.32,Not Applicable,264.32,3.0 / 2.8,29.04,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (CAD; 56 MM diameter),3.0 / 2.8,316,29.04,0,145.63,169.37,202.57,264.32
PRODUCT DESCRIPTION,,,,,,,,
Description,This interlinked multi band round cut bangle showcases round cut stones in a refined pavé setting design. The polished yellow gold appearance and interlinked bands create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Across Set Emerald Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 506 Across-EM-BZ,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Across Set,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,BEZEL SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,Two identical CAD images; one filename says EM-BZ but image heading says Across-EM-BZ,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Emerald Cut,,,,,,,
SETTING,BEZEL SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
4.2×3.0,25,0.25,31,7.8,0,BEZEL SETTING,DE,VVS/VS
4×2.8,20,0.2,30,6.1,0,BEZEL SETTING,DE,VVS/VS
3.5×2.5,15,0.15,36,5.4,0,BEZEL SETTING,DE,VVS/VS
3×2,10,0.1,42,4.2,0,BEZEL SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
4.2×3.0,7.8,11.2,13.02,15.58,20.33,,,
4×2.8,6.1,9.8,11.39,13.63,17.79,,,
3.5×2.5,5.4,8.2,9.53,11.41,14.88,,,
3×2,4.2,7.6,8.84,10.57,13.79,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,11.2,4.2×3.0,7.8,,,
14KT Gold,Not supplied,Not supplied,13.02,4.2×3.0,7.8,,,
18KT Gold,Not supplied,Not supplied,15.58,4.2×3.0,7.8,,,
Platinum,Not supplied,Not supplied,20.33,4.2×3.0,7.8,,,
9KT Gold,Not supplied,Not supplied,9.8,4×2.8,6.1,,,
14KT Gold,Not supplied,Not supplied,11.39,4×2.8,6.1,,,
18KT Gold,Not supplied,Not supplied,13.63,4×2.8,6.1,,,
Platinum,Not supplied,Not supplied,17.79,4×2.8,6.1,,,
9KT Gold,Not supplied,Not supplied,8.2,3.5×2.5,5.4,,,
14KT Gold,Not supplied,Not supplied,9.53,3.5×2.5,5.4,,,
18KT Gold,Not supplied,Not supplied,11.41,3.5×2.5,5.4,,,
Platinum,Not supplied,Not supplied,14.88,3.5×2.5,5.4,,,
9KT Gold,Not supplied,Not supplied,7.6,3×2,4.2,,,
14KT Gold,Not supplied,Not supplied,8.84,3×2,4.2,,,
18KT Gold,Not supplied,Not supplied,10.57,3×2,4.2,,,
Platinum,Not supplied,Not supplied,13.79,3×2,4.2,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),4.2×3.0,31,7.8,0,11.2,13.02,15.58,20.33
7 Inches (estimated),4×2.8,30,6.1,0,9.8,11.39,13.63,17.79
7 Inches (estimated),3.5×2.5,36,5.4,0,8.2,9.53,11.41,14.88
7 Inches (estimated),3×2,42,4.2,0,7.6,8.84,10.57,13.79
PRODUCT DESCRIPTION,,,,,,,,
Description,This across set emerald cut tennis bracelet showcases emerald cut stones in a refined bezel setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Across Set Oval Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 506 Across-OV-BZ,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Across Set,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,BEZEL SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 506 Across-OV-BZ uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Oval Cut,,,,,,,
SETTING,BEZEL SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
5×3.0,25,0.25,28,7,0,BEZEL SETTING,DE,VVS/VS
4.7×3.4,20,0.2,28,5.5,0,BEZEL SETTING,DE,VVS/VS
4.3×3.0,15,0.15,35,5.2,0,BEZEL SETTING,DE,VVS/VS
3.7×2.7,10,0.1,41,4.1,0,BEZEL SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
5×3.0,7,12.5,14.53,17.39,22.69,,,
4.7×3.4,5.5,11.5,13.37,16,20.87,,,
4.3×3.0,5.2,10.6,12.32,14.74,19.24,,,
3.7×2.7,4.1,9.1,10.58,12.66,16.52,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,12.5,5×3.0,7,,,
14KT Gold,Not supplied,Not supplied,14.53,5×3.0,7,,,
18KT Gold,Not supplied,Not supplied,17.39,5×3.0,7,,,
Platinum,Not supplied,Not supplied,22.69,5×3.0,7,,,
9KT Gold,Not supplied,Not supplied,11.5,4.7×3.4,5.5,,,
14KT Gold,Not supplied,Not supplied,13.37,4.7×3.4,5.5,,,
18KT Gold,Not supplied,Not supplied,16,4.7×3.4,5.5,,,
Platinum,Not supplied,Not supplied,20.87,4.7×3.4,5.5,,,
9KT Gold,Not supplied,Not supplied,10.6,4.3×3.0,5.2,,,
14KT Gold,Not supplied,Not supplied,12.32,4.3×3.0,5.2,,,
18KT Gold,Not supplied,Not supplied,14.74,4.3×3.0,5.2,,,
Platinum,Not supplied,Not supplied,19.24,4.3×3.0,5.2,,,
9KT Gold,Not supplied,Not supplied,9.1,3.7×2.7,4.1,,,
14KT Gold,Not supplied,Not supplied,10.58,3.7×2.7,4.1,,,
18KT Gold,Not supplied,Not supplied,12.66,3.7×2.7,4.1,,,
Platinum,Not supplied,Not supplied,16.52,3.7×2.7,4.1,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),5×3.0,28,7,0,12.5,14.53,17.39,22.69
7 Inches (estimated),4.7×3.4,28,5.5,0,11.5,13.37,16,20.87
7 Inches (estimated),4.3×3.0,35,5.2,0,10.6,12.32,14.74,19.24
7 Inches (estimated),3.7×2.7,41,4.1,0,9.1,10.58,12.66,16.52
PRODUCT DESCRIPTION,,,,,,,,
Description,This across set oval cut tennis bracelet showcases oval cut stones in a refined bezel setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Classic Oval Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 506 OV-BZ,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Classic,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,BEZEL SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 506 OV-BZ uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Oval Cut,,,,,,,
SETTING,BEZEL SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
5×3.0,25,0.25,27,6.8,0,BEZEL SETTING,DE,VVS/VS
4.7×3.4,20,0.2,30,5.9,0,BEZEL SETTING,DE,VVS/VS
4.3×3.0,15,0.15,34,5.1,0,BEZEL SETTING,DE,VVS/VS
3.7×2.7,10,0.1,42,4.2,0,BEZEL SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
5×3.0,6.8,10.2,11.86,14.19,18.51,,,
4.7×3.4,5.9,8.9,10.35,12.38,16.15,,,
4.3×3.0,5.1,8.2,9.53,11.41,14.88,,,
3.7×2.7,4.2,6.9,8.02,9.6,12.52,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,10.2,5×3.0,6.8,,,
14KT Gold,Not supplied,Not supplied,11.86,5×3.0,6.8,,,
18KT Gold,Not supplied,Not supplied,14.19,5×3.0,6.8,,,
Platinum,Not supplied,Not supplied,18.51,5×3.0,6.8,,,
9KT Gold,Not supplied,Not supplied,8.9,4.7×3.4,5.9,,,
14KT Gold,Not supplied,Not supplied,10.35,4.7×3.4,5.9,,,
18KT Gold,Not supplied,Not supplied,12.38,4.7×3.4,5.9,,,
Platinum,Not supplied,Not supplied,16.15,4.7×3.4,5.9,,,
9KT Gold,Not supplied,Not supplied,8.2,4.3×3.0,5.1,,,
14KT Gold,Not supplied,Not supplied,9.53,4.3×3.0,5.1,,,
18KT Gold,Not supplied,Not supplied,11.41,4.3×3.0,5.1,,,
Platinum,Not supplied,Not supplied,14.88,4.3×3.0,5.1,,,
9KT Gold,Not supplied,Not supplied,6.9,3.7×2.7,4.2,,,
14KT Gold,Not supplied,Not supplied,8.02,3.7×2.7,4.2,,,
18KT Gold,Not supplied,Not supplied,9.6,3.7×2.7,4.2,,,
Platinum,Not supplied,Not supplied,12.52,3.7×2.7,4.2,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),5×3.0,27,6.8,0,10.2,11.86,14.19,18.51
7 Inches (estimated),4.7×3.4,30,5.9,0,8.9,10.35,12.38,16.15
7 Inches (estimated),4.3×3.0,34,5.1,0,8.2,9.53,11.41,14.88
7 Inches (estimated),3.7×2.7,42,4.2,0,6.9,8.02,9.6,12.52
PRODUCT DESCRIPTION,,,,,,,,
Description,This classic oval cut tennis bracelet showcases oval cut stones in a refined bezel setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Across Set Oval Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 520 Across-OV-BZ,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Across Set,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,BEZEL SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 520 Across-OV-BZ uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Oval Cut,,,,,,,
SETTING,BEZEL SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
5×3.0,25,0.25,31,7.8,0,BEZEL SETTING,DE,VVS/VS
4.7×3.4,20,0.2,30,6.1,0,BEZEL SETTING,DE,VVS/VS
4.3×3.0,15,0.15,37,5.6,0,BEZEL SETTING,DE,VVS/VS
3.7×2.7,10,0.1,44,4.4,0,BEZEL SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
5×3.0,7.8,12.5,14.53,17.39,22.69,,,
4.7×3.4,6.1,11.5,13.37,16,20.87,,,
4.3×3.0,5.6,10.6,12.32,14.74,19.24,,,
3.7×2.7,4.4,9.1,10.58,12.66,16.52,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,12.5,5×3.0,7.8,,,
14KT Gold,Not supplied,Not supplied,14.53,5×3.0,7.8,,,
18KT Gold,Not supplied,Not supplied,17.39,5×3.0,7.8,,,
Platinum,Not supplied,Not supplied,22.69,5×3.0,7.8,,,
9KT Gold,Not supplied,Not supplied,11.5,4.7×3.4,6.1,,,
14KT Gold,Not supplied,Not supplied,13.37,4.7×3.4,6.1,,,
18KT Gold,Not supplied,Not supplied,16,4.7×3.4,6.1,,,
Platinum,Not supplied,Not supplied,20.87,4.7×3.4,6.1,,,
9KT Gold,Not supplied,Not supplied,10.6,4.3×3.0,5.6,,,
14KT Gold,Not supplied,Not supplied,12.32,4.3×3.0,5.6,,,
18KT Gold,Not supplied,Not supplied,14.74,4.3×3.0,5.6,,,
Platinum,Not supplied,Not supplied,19.24,4.3×3.0,5.6,,,
9KT Gold,Not supplied,Not supplied,9.1,3.7×2.7,4.4,,,
14KT Gold,Not supplied,Not supplied,10.58,3.7×2.7,4.4,,,
18KT Gold,Not supplied,Not supplied,12.66,3.7×2.7,4.4,,,
Platinum,Not supplied,Not supplied,16.52,3.7×2.7,4.4,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),5×3.0,31,7.8,0,12.5,14.53,17.39,22.69
7 Inches (estimated),4.7×3.4,30,6.1,0,11.5,13.37,16,20.87
7 Inches (estimated),4.3×3.0,37,5.6,0,10.6,12.32,14.74,19.24
7 Inches (estimated),3.7×2.7,44,4.4,0,9.1,10.58,12.66,16.52
PRODUCT DESCRIPTION,,,,,,,,
Description,This across set oval cut tennis bracelet showcases oval cut stones in a refined bezel setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Classic Emerald Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 520 EM-BZ,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Classic,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,BEZEL SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 520 EM-BZ uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Emerald Cut,,,,,,,
SETTING,BEZEL SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
4.2×3.0,25,0.25,30,7.5,0,BEZEL SETTING,DE,VVS/VS
4×2.8,20,0.2,33,6.6,0,BEZEL SETTING,DE,VVS/VS
3.5×2.5,15,0.15,38,5.7,0,BEZEL SETTING,DE,VVS/VS
3×2,10,0.1,46,4.6,0,BEZEL SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
4.2×3.0,7.5,11.4,13.25,15.86,20.69,,,
4×2.8,6.6,10.1,11.74,14.05,18.33,,,
3.5×2.5,5.7,8.6,10,11.96,15.61,,,
3×2,4.6,7.9,9.18,10.99,14.34,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,11.4,4.2×3.0,7.5,,,
14KT Gold,Not supplied,Not supplied,13.25,4.2×3.0,7.5,,,
18KT Gold,Not supplied,Not supplied,15.86,4.2×3.0,7.5,,,
Platinum,Not supplied,Not supplied,20.69,4.2×3.0,7.5,,,
9KT Gold,Not supplied,Not supplied,10.1,4×2.8,6.6,,,
14KT Gold,Not supplied,Not supplied,11.74,4×2.8,6.6,,,
18KT Gold,Not supplied,Not supplied,14.05,4×2.8,6.6,,,
Platinum,Not supplied,Not supplied,18.33,4×2.8,6.6,,,
9KT Gold,Not supplied,Not supplied,8.6,3.5×2.5,5.7,,,
14KT Gold,Not supplied,Not supplied,10,3.5×2.5,5.7,,,
18KT Gold,Not supplied,Not supplied,11.96,3.5×2.5,5.7,,,
Platinum,Not supplied,Not supplied,15.61,3.5×2.5,5.7,,,
9KT Gold,Not supplied,Not supplied,7.9,3×2,4.6,,,
14KT Gold,Not supplied,Not supplied,9.18,3×2,4.6,,,
18KT Gold,Not supplied,Not supplied,10.99,3×2,4.6,,,
Platinum,Not supplied,Not supplied,14.34,3×2,4.6,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),4.2×3.0,30,7.5,0,11.4,13.25,15.86,20.69
7 Inches (estimated),4×2.8,33,6.6,0,10.1,11.74,14.05,18.33
7 Inches (estimated),3.5×2.5,38,5.7,0,8.6,10,11.96,15.61
7 Inches (estimated),3×2,46,4.6,0,7.9,9.18,10.99,14.34
PRODUCT DESCRIPTION,,,,,,,,
Description,This classic emerald cut tennis bracelet showcases emerald cut stones in a refined bezel setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Classic Oval Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 520 OV-BZ,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Classic,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,BEZEL SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 520 OV-BZ uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Oval Cut,,,,,,,
SETTING,BEZEL SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
5×3.0,25,0.25,29,7.2,0,BEZEL SETTING,DE,VVS/VS
4.7×3.4,20,0.2,32,6.35,0,BEZEL SETTING,DE,VVS/VS
4.3×3.0,15,0.15,37,5.6,0,BEZEL SETTING,DE,VVS/VS
3.7×2.7,10,0.1,46,4.6,0,BEZEL SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
5×3.0,7.2,11.3,13.14,15.72,20.51,,,
4.7×3.4,6.35,9.3,10.81,12.94,16.88,,,
4.3×3.0,5.6,8.8,10.23,12.24,15.97,,,
3.7×2.7,4.6,7.2,8.37,10.02,13.07,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,11.3,5×3.0,7.2,,,
14KT Gold,Not supplied,Not supplied,13.14,5×3.0,7.2,,,
18KT Gold,Not supplied,Not supplied,15.72,5×3.0,7.2,,,
Platinum,Not supplied,Not supplied,20.51,5×3.0,7.2,,,
9KT Gold,Not supplied,Not supplied,9.3,4.7×3.4,6.35,,,
14KT Gold,Not supplied,Not supplied,10.81,4.7×3.4,6.35,,,
18KT Gold,Not supplied,Not supplied,12.94,4.7×3.4,6.35,,,
Platinum,Not supplied,Not supplied,16.88,4.7×3.4,6.35,,,
9KT Gold,Not supplied,Not supplied,8.8,4.3×3.0,5.6,,,
14KT Gold,Not supplied,Not supplied,10.23,4.3×3.0,5.6,,,
18KT Gold,Not supplied,Not supplied,12.24,4.3×3.0,5.6,,,
Platinum,Not supplied,Not supplied,15.97,4.3×3.0,5.6,,,
9KT Gold,Not supplied,Not supplied,7.2,3.7×2.7,4.6,,,
14KT Gold,Not supplied,Not supplied,8.37,3.7×2.7,4.6,,,
18KT Gold,Not supplied,Not supplied,10.02,3.7×2.7,4.6,,,
Platinum,Not supplied,Not supplied,13.07,3.7×2.7,4.6,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),5×3.0,29,7.2,0,11.3,13.14,15.72,20.51
7 Inches (estimated),4.7×3.4,32,6.35,0,9.3,10.81,12.94,16.88
7 Inches (estimated),4.3×3.0,37,5.6,0,8.8,10.23,12.24,15.97
7 Inches (estimated),3.7×2.7,46,4.6,0,7.2,8.37,10.02,13.07
PRODUCT DESCRIPTION,,,,,,,,
Description,This classic oval cut tennis bracelet showcases oval cut stones in a refined bezel setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Classic Pear Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 520 PE-BZ,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Classic,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,BEZEL SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 520 PE-BZ uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Pear Cut,,,,,,,
SETTING,BEZEL SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
5.5×3.5,25,0.25,24,6,0,BEZEL SETTING,DE,VVS/VS
5×3.2,20,0.2,27,5.4,0,BEZEL SETTING,DE,VVS/VS
4.6×3.0,15,0.15,31,4.65,0,BEZEL SETTING,DE,VVS/VS
4×2.6,10,0.1,31,3.1,0,BEZEL SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
5.5×3.5,6,10.6,12.32,14.74,19.24,,,
5×3.2,5.4,8.9,10.35,12.38,16.15,,,
4.6×3.0,4.65,8.3,9.65,11.55,15.06,,,
4×2.6,3.1,6.9,8.02,9.6,12.52,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,10.6,5.5×3.5,6,,,
14KT Gold,Not supplied,Not supplied,12.32,5.5×3.5,6,,,
18KT Gold,Not supplied,Not supplied,14.74,5.5×3.5,6,,,
Platinum,Not supplied,Not supplied,19.24,5.5×3.5,6,,,
9KT Gold,Not supplied,Not supplied,8.9,5×3.2,5.4,,,
14KT Gold,Not supplied,Not supplied,10.35,5×3.2,5.4,,,
18KT Gold,Not supplied,Not supplied,12.38,5×3.2,5.4,,,
Platinum,Not supplied,Not supplied,16.15,5×3.2,5.4,,,
9KT Gold,Not supplied,Not supplied,8.3,4.6×3.0,4.65,,,
14KT Gold,Not supplied,Not supplied,9.65,4.6×3.0,4.65,,,
18KT Gold,Not supplied,Not supplied,11.55,4.6×3.0,4.65,,,
Platinum,Not supplied,Not supplied,15.06,4.6×3.0,4.65,,,
9KT Gold,Not supplied,Not supplied,6.9,4×2.6,3.1,,,
14KT Gold,Not supplied,Not supplied,8.02,4×2.6,3.1,,,
18KT Gold,Not supplied,Not supplied,9.6,4×2.6,3.1,,,
Platinum,Not supplied,Not supplied,12.52,4×2.6,3.1,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),5.5×3.5,24,6,0,10.6,12.32,14.74,19.24
7 Inches (estimated),5×3.2,27,5.4,0,8.9,10.35,12.38,16.15
7 Inches (estimated),4.6×3.0,31,4.65,0,8.3,9.65,11.55,15.06
7 Inches (estimated),4×2.6,31,3.1,0,6.9,8.02,9.6,12.52
PRODUCT DESCRIPTION,,,,,,,,
Description,This classic pear cut tennis bracelet showcases pear cut stones in a refined bezel setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Classic Round Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 520 RD-BZ,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Classic,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,BEZEL SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 520 RD-BZ uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Round Cut,,,,,,,
SETTING,BEZEL SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
2.00,3,0.03,50,1.5,0,BEZEL SETTING,DE,VVS/VS
2.50,6,0.06,45,2.68,0,BEZEL SETTING,DE,VVS/VS
3.00,10,0.1,39,3.92,0,BEZEL SETTING,DE,VVS/VS
3.50,15,0.15,36,5.35,0,BEZEL SETTING,DE,VVS/VS
3.80,20,0.2,36,7.2,0,BEZEL SETTING,DE,VVS/VS
4.00,25,0.25,30,7.6,0,BEZEL SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
2.00,1.5,7.2,8.37,10.02,13.07,,,
2.50,2.68,8.2,9.53,11.41,14.88,,,
3.00,3.92,10.2,11.86,14.19,18.51,,,
3.50,5.35,11.2,13.02,15.58,20.33,,,
3.80,7.2,12.3,14.3,17.11,22.32,,,
4.00,7.6,13.2,15.35,18.36,23.96,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,7.2,2.00,1.5,,,
14KT Gold,Not supplied,Not supplied,8.37,2.00,1.5,,,
18KT Gold,Not supplied,Not supplied,10.02,2.00,1.5,,,
Platinum,Not supplied,Not supplied,13.07,2.00,1.5,,,
9KT Gold,Not supplied,Not supplied,8.2,2.50,2.68,,,
14KT Gold,Not supplied,Not supplied,9.53,2.50,2.68,,,
18KT Gold,Not supplied,Not supplied,11.41,2.50,2.68,,,
Platinum,Not supplied,Not supplied,14.88,2.50,2.68,,,
9KT Gold,Not supplied,Not supplied,10.2,3.00,3.92,,,
14KT Gold,Not supplied,Not supplied,11.86,3.00,3.92,,,
18KT Gold,Not supplied,Not supplied,14.19,3.00,3.92,,,
Platinum,Not supplied,Not supplied,18.51,3.00,3.92,,,
9KT Gold,Not supplied,Not supplied,11.2,3.50,5.35,,,
14KT Gold,Not supplied,Not supplied,13.02,3.50,5.35,,,
18KT Gold,Not supplied,Not supplied,15.58,3.50,5.35,,,
Platinum,Not supplied,Not supplied,20.33,3.50,5.35,,,
9KT Gold,Not supplied,Not supplied,12.3,3.80,7.2,,,
14KT Gold,Not supplied,Not supplied,14.3,3.80,7.2,,,
18KT Gold,Not supplied,Not supplied,17.11,3.80,7.2,,,
Platinum,Not supplied,Not supplied,22.32,3.80,7.2,,,
9KT Gold,Not supplied,Not supplied,13.2,4.00,7.6,,,
14KT Gold,Not supplied,Not supplied,15.35,4.00,7.6,,,
18KT Gold,Not supplied,Not supplied,18.36,4.00,7.6,,,
Platinum,Not supplied,Not supplied,23.96,4.00,7.6,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),2.00,50,1.5,0,7.2,8.37,10.02,13.07
7 Inches (estimated),2.50,45,2.68,0,8.2,9.53,11.41,14.88
7 Inches (estimated),3.00,39,3.92,0,10.2,11.86,14.19,18.51
7 Inches (estimated),3.50,36,5.35,0,11.2,13.02,15.58,20.33
7 Inches (estimated),3.80,36,7.2,0,12.3,14.3,17.11,22.32
7 Inches (estimated),4.00,30,7.6,0,13.2,15.35,18.36,23.96
PRODUCT DESCRIPTION,,,,,,,,
Description,This classic round cut tennis bracelet showcases round cut stones in a refined bezel setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Across Set Emerald Cut Tennis Bracelet,,,,,,,
Product Code,PJBR 521 Across-EM,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Across Set,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,PRONG SETTING,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied,,,,,,,
Metal Finish,High polish (visual identification),,,,,,,
Source,PJBR 521 Across-EM uploaded CAD image,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,White stones; diamond identity and requested grades not CAD-verified,,,,,,,
Stone Shape,Emerald Cut,,,,,,,
SETTING,PRONG SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
4.2×3.0,25,0.25,33,8.25,0,PRONG SETTING,DE,VVS/VS
4×2.8,20,0.2,31,6.2,0,PRONG SETTING,DE,VVS/VS
3.5×2.5,15,0.15,37,5.55,0,PRONG SETTING,DE,VVS/VS
3×2,10,0.1,41,4.1,0,PRONG SETTING,DE,VVS/VS
Calculation basis,PT assumed to mean points per stone; quantity rounded from CAD total CT / single CT. Mixed shapes lack confirmed allocation.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
4.2×3.0,8.25,9.2,10.7,12.8,16.7,,,
4×2.8,6.2,8.9,10.35,12.38,16.15,,,
3.5×2.5,5.55,7.7,8.95,10.71,13.98,,,
3×2,4.1,6.4,7.44,8.9,11.62,,,
Weight basis,"Exact CAD weights retained; clasp assumed included, not added twice.",,,,,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Metal purity,Without clasp,Clasp weight,Total weight,Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,9.2,4.2×3.0,8.25,,,
14KT Gold,Not supplied,Not supplied,10.7,4.2×3.0,8.25,,,
18KT Gold,Not supplied,Not supplied,12.8,4.2×3.0,8.25,,,
Platinum,Not supplied,Not supplied,16.7,4.2×3.0,8.25,,,
9KT Gold,Not supplied,Not supplied,8.9,4×2.8,6.2,,,
14KT Gold,Not supplied,Not supplied,10.35,4×2.8,6.2,,,
18KT Gold,Not supplied,Not supplied,12.38,4×2.8,6.2,,,
Platinum,Not supplied,Not supplied,16.15,4×2.8,6.2,,,
9KT Gold,Not supplied,Not supplied,7.7,3.5×2.5,5.55,,,
14KT Gold,Not supplied,Not supplied,8.95,3.5×2.5,5.55,,,
18KT Gold,Not supplied,Not supplied,10.71,3.5×2.5,5.55,,,
Platinum,Not supplied,Not supplied,13.98,3.5×2.5,5.55,,,
9KT Gold,Not supplied,Not supplied,6.4,3×2,4.1,,,
14KT Gold,Not supplied,Not supplied,7.44,3×2,4.1,,,
18KT Gold,Not supplied,Not supplied,8.9,3×2,4.1,,,
Platinum,Not supplied,Not supplied,11.62,3×2,4.1,,,
BRACELET SIZE AND CARAT WEIGHT VARIATIONS,,,,,,,,
Length,Stone size (MM),Quantity (est.),Center CT,Accent CT,9KT GM,14KT GM,18KT GM,Platinum GM
7 Inches (estimated),4.2×3.0,33,8.25,0,9.2,10.7,12.8,16.7
7 Inches (estimated),4×2.8,31,6.2,0,8.9,10.35,12.38,16.15
7 Inches (estimated),3.5×2.5,37,5.55,0,7.7,8.95,10.71,13.98
7 Inches (estimated),3×2,41,4.1,0,6.4,7.44,8.9,11.62
PRODUCT DESCRIPTION,,,,,,,,
Description,This across set emerald cut tennis bracelet showcases emerald cut stones in a refined prong setting design. The polished yellow gold appearance and articulated links create an elegant silhouette for special occasions and sophisticated styling.,,,,,,,
PRODUCT DETAILS,,,,,,,,
Product Name,Mixed Shape Tennis Bracelet,,,,,,,
Product Code,PJBR 516,,,,,,,
Product Type,Bracelet,,,,,,,
Product Style,Mixed Shape,,,,,,,
Bracelet Type,Flexible tennis bracelet,,,,,,,
Setting Type,Prong,,,,,,,
Metal Color,Yellow gold (as rendered),,,,,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,,,,
Metal Finish,High polish (visual estimate),,,,,,,
Source,Uploaded CAD image — PJBR 516,,,,,,,
CENTER STONE DETAILS,,,,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,,,,
Stone Shape,"Round, pear, oval, emerald, marquise and cushion",,,,,,,
SETTING,PRONG SETTING,,,,,,,
COLOR,DE,,,,,,,
CLARITY,VVS/VS,,,,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT,SETTING,COLOR,CLARITY
—,15,Not confirmed,Not confirmed,5.25,0,PRONG SETTING,DE,VVS/VS
—,20,Not confirmed,Not confirmed,5.61,0,PRONG SETTING,DE,VVS/VS
—,25,Not confirmed,Not confirmed,8.3,0,PRONG SETTING,DE,VVS/VS
—,35,Not confirmed,Not confirmed,10.4,0,PRONG SETTING,DE,VVS/VS
—,50,Not confirmed,Not confirmed,13.35,0,PRONG SETTING,DE,VVS/VS
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,,,,
ACCENT STONES,,,,,,,,
Stone Shape,Not Applicable,,,,,,,
Stone Size,Not Applicable,,,,,,,
Stone Quantity,0,,,,,,,
Total Weight,0.00 CT,,,,,,,
Setting,Not Applicable,,,,,,,
Color,Not Applicable,,,,,,,
Clarity,Not Applicable,,,,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum,,,
—,5.25,8.9,10.35,12.38,16.15,,,
—,5.61,10.75,12.5,14.95,19.51,,,
—,8.3,11.22,13.04,15.61,20.36,,,
—,10.4,11.63,13.52,16.18,21.11,,,
—,13.35,12.21,14.2,16.98,22.16,,,
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,8.9,—,5.25,,,
14KT Gold,Not supplied,Not supplied,10.35,—,5.25,,,
18KT Gold,Not supplied,Not supplied,12.38,—,5.25,,,
Platinum,Not supplied,Not supplied,16.15,—,5.25,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,10.75,—,5.61,,,
14KT Gold,Not supplied,Not supplied,12.5,—,5.61,,,
18KT Gold,Not supplied,Not supplied,14.95,—,5.61,,,
Platinum,Not supplied,Not supplied,19.51,—,5.61,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,11.22,—,8.3,,,
14KT Gold,Not supplied,Not supplied,13.04,—,8.3,,,
18KT Gold,Not supplied,Not supplied,15.61,—,8.3,,,
Platinum,Not supplied,Not supplied,20.36,—,8.3,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,11.63,—,10.4,,,
14KT Gold,Not supplied,Not supplied,13.52,—,10.4,,,
18KT Gold,Not supplied,Not supplied,16.18,—,10.4,,,
Platinum,Not supplied,Not supplied,21.11,—,10.4,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT,,,
9KT Gold,Not supplied,Not supplied,12.21,—,13.35,,,
14KT Gold,Not supplied,Not supplied,14.2,—,13.35,,,
18KT Gold,Not supplied,Not supplied,16.98,—,13.35,,,
Platinum,Not supplied,Not supplied,22.16,—,13.35,,,
PRODUCT DESCRIPTION,,,,,,,,
Description,"An elegant mixed shape tennis bracelet featuring round, pear, oval, emerald, marquise and cushion stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,,,,
PRODUCT DETAILS,,,,,
Product Name,East-West Emerald Cut Tennis Bracelet,,,,
Product Code,PJBR 201,,,,
Product Type,Bracelet,,,,
Product Style,East-West Emerald Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 201,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Emerald,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
4.2×3.0,25,0.25,27,6.75,0
4×2.8,20,0.2,28,5.6,0
3.5×2.5,15,0.15,31,4.65,0
3×2,10,0.1,37,3.7,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
4.2×3.0,6.75,10.1,11.74,14.05,18.33
4×2.8,5.6,10.25,11.92,14.26,18.6
3.5×2.5,4.65,8.7,10.11,12.1,15.79
3×2,3.7,7.6,8.84,10.57,13.79
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.1,4.2×3.0,6.75
14KT Gold,Not supplied,Not supplied,11.74,4.2×3.0,6.75
18KT Gold,Not supplied,Not supplied,14.05,4.2×3.0,6.75
Platinum,Not supplied,Not supplied,18.33,4.2×3.0,6.75
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.25,4×2.8,5.6
14KT Gold,Not supplied,Not supplied,11.92,4×2.8,5.6
18KT Gold,Not supplied,Not supplied,14.26,4×2.8,5.6
Platinum,Not supplied,Not supplied,18.6,4×2.8,5.6
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.7,3.5×2.5,4.65
14KT Gold,Not supplied,Not supplied,10.11,3.5×2.5,4.65
18KT Gold,Not supplied,Not supplied,12.1,3.5×2.5,4.65
Platinum,Not supplied,Not supplied,15.79,3.5×2.5,4.65
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.6,3×2,3.7
14KT Gold,Not supplied,Not supplied,8.84,3×2,3.7
18KT Gold,Not supplied,Not supplied,10.57,3×2,3.7
Platinum,Not supplied,Not supplied,13.79,3×2,3.7
PRODUCT DESCRIPTION,,,,,
Description,"An elegant east-west emerald cut tennis bracelet featuring emerald stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,North-South Emerald Cut Tennis Bracelet,,,,
Product Code,PJBR 202,,,,
Product Type,Bracelet,,,,
Product Style,North-South Emerald Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 202,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Emerald,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
4.2×3.0,25,0.25,33,8.25,0
4×2.8,20,0.2,31,6.2,0
3.5×2.5,15,0.15,37,5.55,0
3×2,10,0.1,41,4.1,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
4.2×3.0,8.25,9.2,10.7,12.8,16.7
4×2.8,6.2,8.9,10.35,12.38,16.15
3.5×2.5,5.55,7.7,8.95,10.71,13.98
3×2,4.1,6.4,7.44,8.9,11.62
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,9.2,4.2×3.0,8.25
14KT Gold,Not supplied,Not supplied,10.7,4.2×3.0,8.25
18KT Gold,Not supplied,Not supplied,12.8,4.2×3.0,8.25
Platinum,Not supplied,Not supplied,16.7,4.2×3.0,8.25
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.9,4×2.8,6.2
14KT Gold,Not supplied,Not supplied,10.35,4×2.8,6.2
18KT Gold,Not supplied,Not supplied,12.38,4×2.8,6.2
Platinum,Not supplied,Not supplied,16.15,4×2.8,6.2
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.7,3.5×2.5,5.55
14KT Gold,Not supplied,Not supplied,8.95,3.5×2.5,5.55
18KT Gold,Not supplied,Not supplied,10.71,3.5×2.5,5.55
Platinum,Not supplied,Not supplied,13.98,3.5×2.5,5.55
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.4,3×2,4.1
14KT Gold,Not supplied,Not supplied,7.44,3×2,4.1
18KT Gold,Not supplied,Not supplied,8.9,3×2,4.1
Platinum,Not supplied,Not supplied,11.62,3×2,4.1
PRODUCT DESCRIPTION,,,,,
Description,"An elegant north-south emerald cut tennis bracelet featuring emerald stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Classic Oval Cut Tennis Bracelet,,,,
Product Code,PJBR 203,,,,
Product Type,Bracelet,,,,
Product Style,Classic Oval Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 203,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Oval,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
5×3.0,25,0.25,31,7.75,0
4.7×3.4,20,0.2,28,5.6,0
4.3×3.0,15,0.15,39,5.85,0
3.7×2.7,10,0.1,42,4.2,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
5×3.0,7.75,11.5,13.37,16,20.87
4.7×3.4,5.6,10.9,12.67,15.16,19.78
4.3×3.0,5.85,10.2,11.86,14.19,18.51
3.7×2.7,4.2,8.2,9.53,11.41,14.88
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,11.5,5×3.0,7.75
14KT Gold,Not supplied,Not supplied,13.37,5×3.0,7.75
18KT Gold,Not supplied,Not supplied,16,5×3.0,7.75
Platinum,Not supplied,Not supplied,20.87,5×3.0,7.75
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.9,4.7×3.4,5.6
14KT Gold,Not supplied,Not supplied,12.67,4.7×3.4,5.6
18KT Gold,Not supplied,Not supplied,15.16,4.7×3.4,5.6
Platinum,Not supplied,Not supplied,19.78,4.7×3.4,5.6
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.2,4.3×3.0,5.85
14KT Gold,Not supplied,Not supplied,11.86,4.3×3.0,5.85
18KT Gold,Not supplied,Not supplied,14.19,4.3×3.0,5.85
Platinum,Not supplied,Not supplied,18.51,4.3×3.0,5.85
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.2,3.7×2.7,4.2
14KT Gold,Not supplied,Not supplied,9.53,3.7×2.7,4.2
18KT Gold,Not supplied,Not supplied,11.41,3.7×2.7,4.2
Platinum,Not supplied,Not supplied,14.88,3.7×2.7,4.2
PRODUCT DESCRIPTION,,,,,
Description,"An elegant classic oval cut tennis bracelet featuring oval stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
CAD review,Non-monotonic carat totals retained exactly as supplied; verify before publishing.,,,,
PRODUCT DETAILS,,,,,
Product Name,Marquise Cut Tennis Bracelet,,,,
Product Code,PJBR 204,,,,
Product Type,Bracelet,,,,
Product Style,Marquise Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 204,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Marquise,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
5×3,30,0.3,26,7.8,0
4.5×2.5,25,0.25,26,6.5,0
4×2.5,20,0.2,26,5.2,0
3.5×2.0,15,0.15,26,3.9,0
3×2,10,0.1,26,2.6,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
5×3,7.8,6.63,7.71,9.22,12.03
4.5×2.5,6.5,5.53,6.43,7.69,10.04
4×2.5,5.2,4.42,5.14,6.15,8.02
3.5×2.0,3.9,4.33,5.03,6.02,7.86
3×2,2.6,3.45,4.01,4.8,6.26
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.63,5×3,7.8
14KT Gold,Not supplied,Not supplied,7.71,5×3,7.8
18KT Gold,Not supplied,Not supplied,9.22,5×3,7.8
Platinum,Not supplied,Not supplied,12.03,5×3,7.8
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,5.53,4.5×2.5,6.5
14KT Gold,Not supplied,Not supplied,6.43,4.5×2.5,6.5
18KT Gold,Not supplied,Not supplied,7.69,4.5×2.5,6.5
Platinum,Not supplied,Not supplied,10.04,4.5×2.5,6.5
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,4.42,4×2.5,5.2
14KT Gold,Not supplied,Not supplied,5.14,4×2.5,5.2
18KT Gold,Not supplied,Not supplied,6.15,4×2.5,5.2
Platinum,Not supplied,Not supplied,8.02,4×2.5,5.2
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,4.33,3.5×2.0,3.9
14KT Gold,Not supplied,Not supplied,5.03,3.5×2.0,3.9
18KT Gold,Not supplied,Not supplied,6.02,3.5×2.0,3.9
Platinum,Not supplied,Not supplied,7.86,3.5×2.0,3.9
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,3.45,3×2,2.6
14KT Gold,Not supplied,Not supplied,4.01,3×2,2.6
18KT Gold,Not supplied,Not supplied,4.8,3×2,2.6
Platinum,Not supplied,Not supplied,6.26,3×2,2.6
PRODUCT DESCRIPTION,,,,,
Description,"An elegant marquise cut tennis bracelet featuring marquise stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Oval and Round Cut Tennis Bracelet,,,,
Product Code,PJBR 205,,,,
Product Type,Bracelet,,,,
Product Style,Oval and Round Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 205,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Oval / Round,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
5×3.6 / 3,30-10,Not confirmed,Not confirmed,5.7,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
5×3.6 / 3,5.7,7.3,8.49,10.15,13.25
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.3,5×3.6 / 3,5.7
14KT Gold,Not supplied,Not supplied,8.49,5×3.6 / 3,5.7
18KT Gold,Not supplied,Not supplied,10.15,5×3.6 / 3,5.7
Platinum,Not supplied,Not supplied,13.25,5×3.6 / 3,5.7
PRODUCT DESCRIPTION,,,,,
Description,"An elegant oval and round cut tennis bracelet featuring oval / round stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Classic Round Cut Tennis Bracelet,,,,
Product Code,PJBR 206,,,,
Product Type,Bracelet,,,,
Product Style,Classic Round Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 206,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Round,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
2.00,3,0.03,43,1.3,0
2.50,6,0.06,42,2.5,0
3.00,10,0.1,38,3.8,0
3.50,15,0.15,33,5,0
3.80,20,0.2,34,6.8,0
4.00,25,0.25,29,7.3,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
2.00,1.3,6,6.98,8.35,10.89
2.50,2.5,7.3,8.49,10.15,13.25
3.00,3.8,9,10.46,12.52,16.34
3.50,5,9.8,11.39,13.63,17.79
3.80,6.8,11,12.79,15.3,19.97
4.00,7.3,11.8,13.72,16.41,21.42
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6,2.00,1.3
14KT Gold,Not supplied,Not supplied,6.98,2.00,1.3
18KT Gold,Not supplied,Not supplied,8.35,2.00,1.3
Platinum,Not supplied,Not supplied,10.89,2.00,1.3
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.3,2.50,2.5
14KT Gold,Not supplied,Not supplied,8.49,2.50,2.5
18KT Gold,Not supplied,Not supplied,10.15,2.50,2.5
Platinum,Not supplied,Not supplied,13.25,2.50,2.5
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,9,3.00,3.8
14KT Gold,Not supplied,Not supplied,10.46,3.00,3.8
18KT Gold,Not supplied,Not supplied,12.52,3.00,3.8
Platinum,Not supplied,Not supplied,16.34,3.00,3.8
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,9.8,3.50,5
14KT Gold,Not supplied,Not supplied,11.39,3.50,5
18KT Gold,Not supplied,Not supplied,13.63,3.50,5
Platinum,Not supplied,Not supplied,17.79,3.50,5
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,11,3.80,6.8
14KT Gold,Not supplied,Not supplied,12.79,3.80,6.8
18KT Gold,Not supplied,Not supplied,15.3,3.80,6.8
Platinum,Not supplied,Not supplied,19.97,3.80,6.8
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,11.8,4.00,7.3
14KT Gold,Not supplied,Not supplied,13.72,4.00,7.3
18KT Gold,Not supplied,Not supplied,16.41,4.00,7.3
Platinum,Not supplied,Not supplied,21.42,4.00,7.3
PRODUCT DESCRIPTION,,,,,
Description,"An elegant classic round cut tennis bracelet featuring round stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Oval and Marquise Cut Tennis Bracelet,,,,
Product Code,PJBR 207,,,,
Product Type,Bracelet,,,,
Product Style,Oval and Marquise Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 207,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Oval / Marquise,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
5×3.6 / 5.2×3.2,30-24,Not confirmed,Not confirmed,6.84,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
5×3.6 / 5.2×3.2,6.84,6.4,7.44,8.9,11.62
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.4,5×3.6 / 5.2×3.2,6.84
14KT Gold,Not supplied,Not supplied,7.44,5×3.6 / 5.2×3.2,6.84
18KT Gold,Not supplied,Not supplied,8.9,5×3.6 / 5.2×3.2,6.84
Platinum,Not supplied,Not supplied,11.62,5×3.6 / 5.2×3.2,6.84
PRODUCT DESCRIPTION,,,,,
Description,"An elegant oval and marquise cut tennis bracelet featuring oval / marquise stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Pear and Marquise Cut Tennis Bracelet,,,,
Product Code,PJBR 208,,,,
Product Type,Bracelet,,,,
Product Style,Pear and Marquise Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 208,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Pear / Marquise,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
4.6×3 / 5.2×3,17-21,Not confirmed,Not confirmed,4.69,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
4.6×3 / 5.2×3,4.69,5,5.81,6.96,9.08
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,5,4.6×3 / 5.2×3,4.69
14KT Gold,Not supplied,Not supplied,5.81,4.6×3 / 5.2×3,4.69
18KT Gold,Not supplied,Not supplied,6.96,4.6×3 / 5.2×3,4.69
Platinum,Not supplied,Not supplied,9.08,4.6×3 / 5.2×3,4.69
PRODUCT DESCRIPTION,,,,,
Description,"An elegant pear and marquise cut tennis bracelet featuring pear / marquise stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Emerald and Round Cut Tennis Bracelet,,,,
Product Code,PJBR 209,,,,
Product Type,Bracelet,,,,
Product Style,Emerald and Round Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 209,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Emerald / Round,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
4.2×3 / 3.5,25-17,Not confirmed,Not confirmed,6.63,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
4.2×3 / 3.5,6.63,6.8,7.91,9.46,12.34
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.8,4.2×3 / 3.5,6.63
14KT Gold,Not supplied,Not supplied,7.91,4.2×3 / 3.5,6.63
18KT Gold,Not supplied,Not supplied,9.46,4.2×3 / 3.5,6.63
Platinum,Not supplied,Not supplied,12.34,4.2×3 / 3.5,6.63
PRODUCT DESCRIPTION,,,,,
Description,"An elegant emerald and round cut tennis bracelet featuring emerald / round stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Pear and Round Cut Tennis Bracelet,,,,
Product Code,PJBR 210,,,,
Product Type,Bracelet,,,,
Product Style,Pear and Round Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 210,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Pear / Round,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
4.6×3 / 3.5,17-17,Not confirmed,Not confirmed,5.27,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
4.6×3 / 3.5,5.27,6.5,7.56,9.04,11.8
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.5,4.6×3 / 3.5,5.27
14KT Gold,Not supplied,Not supplied,7.56,4.6×3 / 3.5,5.27
18KT Gold,Not supplied,Not supplied,9.04,4.6×3 / 3.5,5.27
Platinum,Not supplied,Not supplied,11.8,4.6×3 / 3.5,5.27
PRODUCT DESCRIPTION,,,,,
Description,"An elegant pear and round cut tennis bracelet featuring pear / round stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Spaced Oval Cut Tennis Bracelet,,,,
Product Code,PJBR 211,,,,
Product Type,Bracelet,,,,
Product Style,Spaced Oval Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 211,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Oval,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
5×3.0,25,0.25,26,6.5,0
4.7×3.4,20,0.2,28,5.6,0
4.3×3.0,15,0.15,32,4.8,0
3.7×2.7,10,0.1,37,3.7,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
5×3.0,6.5,9.9,11.51,13.77,17.97
4.7×3.4,5.6,8.75,10.17,12.17,15.88
4.3×3.0,4.8,7.9,9.18,10.99,14.34
3.7×2.7,3.7,6.45,7.5,8.97,11.71
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,9.9,5×3.0,6.5
14KT Gold,Not supplied,Not supplied,11.51,5×3.0,6.5
18KT Gold,Not supplied,Not supplied,13.77,5×3.0,6.5
Platinum,Not supplied,Not supplied,17.97,5×3.0,6.5
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.75,4.7×3.4,5.6
14KT Gold,Not supplied,Not supplied,10.17,4.7×3.4,5.6
18KT Gold,Not supplied,Not supplied,12.17,4.7×3.4,5.6
Platinum,Not supplied,Not supplied,15.88,4.7×3.4,5.6
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.9,4.3×3.0,4.8
14KT Gold,Not supplied,Not supplied,9.18,4.3×3.0,4.8
18KT Gold,Not supplied,Not supplied,10.99,4.3×3.0,4.8
Platinum,Not supplied,Not supplied,14.34,4.3×3.0,4.8
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.45,3.7×2.7,3.7
14KT Gold,Not supplied,Not supplied,7.5,3.7×2.7,3.7
18KT Gold,Not supplied,Not supplied,8.97,3.7×2.7,3.7
Platinum,Not supplied,Not supplied,11.71,3.7×2.7,3.7
PRODUCT DESCRIPTION,,,,,
Description,"An elegant spaced oval cut tennis bracelet featuring oval stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Pear Cut Tennis Bracelet,,,,
Product Code,PJBR 212,,,,
Product Type,Bracelet,,,,
Product Style,Pear Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 212,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Pear,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
5.5×3.5,25,0.25,24,6,0
5×3.2,20,0.2,27,5.4,0
4.6×3.0,15,0.15,31,4.65,0
4×2.6,10,0.1,31,3.1,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
5.5×3.5,6,9.5,11.04,13.21,17.24
5×3.2,5.4,8,9.3,11.13,14.52
4.6×3.0,4.65,7.5,8.72,10.43,13.61
4×2.6,3.1,6.5,7.56,9.04,11.8
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,9.5,5.5×3.5,6
14KT Gold,Not supplied,Not supplied,11.04,5.5×3.5,6
18KT Gold,Not supplied,Not supplied,13.21,5.5×3.5,6
Platinum,Not supplied,Not supplied,17.24,5.5×3.5,6
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8,5×3.2,5.4
14KT Gold,Not supplied,Not supplied,9.3,5×3.2,5.4
18KT Gold,Not supplied,Not supplied,11.13,5×3.2,5.4
Platinum,Not supplied,Not supplied,14.52,5×3.2,5.4
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.5,4.6×3.0,4.65
14KT Gold,Not supplied,Not supplied,8.72,4.6×3.0,4.65
18KT Gold,Not supplied,Not supplied,10.43,4.6×3.0,4.65
Platinum,Not supplied,Not supplied,13.61,4.6×3.0,4.65
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.5,4×2.6,3.1
14KT Gold,Not supplied,Not supplied,7.56,4×2.6,3.1
18KT Gold,Not supplied,Not supplied,9.04,4×2.6,3.1
Platinum,Not supplied,Not supplied,11.8,4×2.6,3.1
PRODUCT DESCRIPTION,,,,,
Description,"An elegant pear cut tennis bracelet featuring pear stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Round Crown Setting Tennis Bracelet,,,,
Product Code,PJBR 500,,,,
Product Type,Bracelet,,,,
Product Style,Round Crown Setting,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Crown prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 500,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Round,,,,
SETTING,CROWN PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
1.30,1,0.01,102,1.02,0
1.50,1.5,0.015,102,1.53,0
1.80,2.5,0.025,89,2.23,0
2.00,3,0.03,75,2.25,0
2.50,6,0.06,64,3.84,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
1.30,1.02,4.2,4.88,5.84,7.62
1.50,1.53,5.3,6.16,7.37,9.62
1.80,2.23,6.21,7.22,8.64,11.27
2.00,2.25,6.9,8.02,9.6,12.52
2.50,3.84,7.2,8.37,10.02,13.07
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,4.2,1.30,1.02
14KT Gold,Not supplied,Not supplied,4.88,1.30,1.02
18KT Gold,Not supplied,Not supplied,5.84,1.30,1.02
Platinum,Not supplied,Not supplied,7.62,1.30,1.02
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,5.3,1.50,1.53
14KT Gold,Not supplied,Not supplied,6.16,1.50,1.53
18KT Gold,Not supplied,Not supplied,7.37,1.50,1.53
Platinum,Not supplied,Not supplied,9.62,1.50,1.53
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.21,1.80,2.23
14KT Gold,Not supplied,Not supplied,7.22,1.80,2.23
18KT Gold,Not supplied,Not supplied,8.64,1.80,2.23
Platinum,Not supplied,Not supplied,11.27,1.80,2.23
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.9,2.00,2.25
14KT Gold,Not supplied,Not supplied,8.02,2.00,2.25
18KT Gold,Not supplied,Not supplied,9.6,2.00,2.25
Platinum,Not supplied,Not supplied,12.52,2.00,2.25
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.2,2.50,3.84
14KT Gold,Not supplied,Not supplied,8.37,2.50,3.84
18KT Gold,Not supplied,Not supplied,10.02,2.50,3.84
Platinum,Not supplied,Not supplied,13.07,2.50,3.84
PRODUCT DESCRIPTION,,,,,
Description,"An elegant round crown setting tennis bracelet featuring round stones in a refined crown prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Fine Round Cut Tennis Bracelet,,,,
Product Code,PJBR 501,,,,
Product Type,Bracelet,,,,
Product Style,Fine Round Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 501,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Round,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
1.30,1,0.01,102,1.02,0
1.50,1.5,0.015,102,1.53,0
1.80,2.5,0.025,89,2.23,0
2.00,3,0.03,75,2.25,0
2.50,6,0.06,64,3.84,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
1.30,1.02,5.12,5.95,7.12,9.29
1.50,1.53,5.89,6.85,8.19,10.69
1.80,2.23,6.21,7.22,8.64,11.27
2.00,2.25,6.9,8.02,9.6,12.52
2.50,3.84,7.32,8.51,10.18,13.29
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,5.12,1.30,1.02
14KT Gold,Not supplied,Not supplied,5.95,1.30,1.02
18KT Gold,Not supplied,Not supplied,7.12,1.30,1.02
Platinum,Not supplied,Not supplied,9.29,1.30,1.02
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,5.89,1.50,1.53
14KT Gold,Not supplied,Not supplied,6.85,1.50,1.53
18KT Gold,Not supplied,Not supplied,8.19,1.50,1.53
Platinum,Not supplied,Not supplied,10.69,1.50,1.53
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.21,1.80,2.23
14KT Gold,Not supplied,Not supplied,7.22,1.80,2.23
18KT Gold,Not supplied,Not supplied,8.64,1.80,2.23
Platinum,Not supplied,Not supplied,11.27,1.80,2.23
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.9,2.00,2.25
14KT Gold,Not supplied,Not supplied,8.02,2.00,2.25
18KT Gold,Not supplied,Not supplied,9.6,2.00,2.25
Platinum,Not supplied,Not supplied,12.52,2.00,2.25
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.32,2.50,3.84
14KT Gold,Not supplied,Not supplied,8.51,2.50,3.84
18KT Gold,Not supplied,Not supplied,10.18,2.50,3.84
Platinum,Not supplied,Not supplied,13.29,2.50,3.84
PRODUCT DESCRIPTION,,,,,
Description,"An elegant fine round cut tennis bracelet featuring round stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Pear Cut Bezel Tennis Bracelet,,,,
Product Code,PJBR 506 PE-BZ,,,,
Product Type,Bracelet,,,,
Product Style,Pear Cut Bezel,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Bezel,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 506 PE-BZ,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Pear,,,,
SETTING,BEZEL SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
5.5×3.5,25,0.25,24,6,0
5×3.2,20,0.2,27,5.4,0
4.6×3.0,15,0.15,31,4.65,0
4×2.6,10,0.1,31,3.1,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
5.5×3.5,6,10.2,11.86,14.19,18.51
5×3.2,5.4,8.6,10,11.96,15.61
4.6×3.0,4.65,7.9,9.18,10.99,14.34
4×2.6,3.1,6.5,7.56,9.04,11.8
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.2,5.5×3.5,6
14KT Gold,Not supplied,Not supplied,11.86,5.5×3.5,6
18KT Gold,Not supplied,Not supplied,14.19,5.5×3.5,6
Platinum,Not supplied,Not supplied,18.51,5.5×3.5,6
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.6,5×3.2,5.4
14KT Gold,Not supplied,Not supplied,10,5×3.2,5.4
18KT Gold,Not supplied,Not supplied,11.96,5×3.2,5.4
Platinum,Not supplied,Not supplied,15.61,5×3.2,5.4
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.9,4.6×3.0,4.65
14KT Gold,Not supplied,Not supplied,9.18,4.6×3.0,4.65
18KT Gold,Not supplied,Not supplied,10.99,4.6×3.0,4.65
Platinum,Not supplied,Not supplied,14.34,4.6×3.0,4.65
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.5,4×2.6,3.1
14KT Gold,Not supplied,Not supplied,7.56,4×2.6,3.1
18KT Gold,Not supplied,Not supplied,9.04,4×2.6,3.1
Platinum,Not supplied,Not supplied,11.8,4×2.6,3.1
PRODUCT DESCRIPTION,,,,,
Description,"An elegant pear cut bezel tennis bracelet featuring pear stones in a refined bezel setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Round Cut Bezel Tennis Bracelet,,,,
Product Code,PJBR 506 RD-BZ,,,,
Product Type,Bracelet,,,,
Product Style,Round Cut Bezel,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Bezel,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 506 RD-BZ,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Round,,,,
SETTING,BEZEL SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
2.00,3,0.03,43,1.3,0
2.50,6,0.06,42,2.5,0
3.00,10,0.1,38,3.8,0
3.50,15,0.15,33,5,0
3.80,20,0.2,34,6.8,0
4.00,25,0.25,29,7.3,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
2.00,1.3,6.6,7.67,9.18,11.98
2.50,2.5,7.8,9.07,10.85,14.16
3.00,3.8,9.8,11.39,13.63,17.79
3.50,5,10.3,11.97,14.33,18.69
3.80,6.8,11.6,13.49,16.14,21.05
4.00,7.3,12.3,14.3,17.11,22.32
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.6,2.00,1.3
14KT Gold,Not supplied,Not supplied,7.67,2.00,1.3
18KT Gold,Not supplied,Not supplied,9.18,2.00,1.3
Platinum,Not supplied,Not supplied,11.98,2.00,1.3
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.8,2.50,2.5
14KT Gold,Not supplied,Not supplied,9.07,2.50,2.5
18KT Gold,Not supplied,Not supplied,10.85,2.50,2.5
Platinum,Not supplied,Not supplied,14.16,2.50,2.5
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,9.8,3.00,3.8
14KT Gold,Not supplied,Not supplied,11.39,3.00,3.8
18KT Gold,Not supplied,Not supplied,13.63,3.00,3.8
Platinum,Not supplied,Not supplied,17.79,3.00,3.8
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.3,3.50,5
14KT Gold,Not supplied,Not supplied,11.97,3.50,5
18KT Gold,Not supplied,Not supplied,14.33,3.50,5
Platinum,Not supplied,Not supplied,18.69,3.50,5
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,11.6,3.80,6.8
14KT Gold,Not supplied,Not supplied,13.49,3.80,6.8
18KT Gold,Not supplied,Not supplied,16.14,3.80,6.8
Platinum,Not supplied,Not supplied,21.05,3.80,6.8
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,12.3,4.00,7.3
14KT Gold,Not supplied,Not supplied,14.3,4.00,7.3
18KT Gold,Not supplied,Not supplied,17.11,4.00,7.3
Platinum,Not supplied,Not supplied,22.32,4.00,7.3
PRODUCT DESCRIPTION,,,,,
Description,"An elegant round cut bezel tennis bracelet featuring round stones in a refined bezel setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Classic Pear Cut Tennis Bracelet,,,,
Product Code,PJBR 508,,,,
Product Type,Bracelet,,,,
Product Style,Classic Pear Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 508,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Pear,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
4×2.6,10,0.1,65,6.48,0
4.6×3,15,0.15,36,5.44,0
5×3.2,20,0.2,40,8,0
5.5×3.5,25,0.25,37,9.24,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
4×2.6,6.48,6.76,7.86,9.4,12.27
4.6×3,5.44,8.86,10.3,12.32,16.08
5×3.2,8,8.9,10.35,12.38,16.15
5.5×3.5,9.24,10.35,12.03,14.4,18.79
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.76,4×2.6,6.48
14KT Gold,Not supplied,Not supplied,7.86,4×2.6,6.48
18KT Gold,Not supplied,Not supplied,9.4,4×2.6,6.48
Platinum,Not supplied,Not supplied,12.27,4×2.6,6.48
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.86,4.6×3,5.44
14KT Gold,Not supplied,Not supplied,10.3,4.6×3,5.44
18KT Gold,Not supplied,Not supplied,12.32,4.6×3,5.44
Platinum,Not supplied,Not supplied,16.08,4.6×3,5.44
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.9,5×3.2,8
14KT Gold,Not supplied,Not supplied,10.35,5×3.2,8
18KT Gold,Not supplied,Not supplied,12.38,5×3.2,8
Platinum,Not supplied,Not supplied,16.15,5×3.2,8
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.35,5.5×3.5,9.24
14KT Gold,Not supplied,Not supplied,12.03,5.5×3.5,9.24
18KT Gold,Not supplied,Not supplied,14.4,5.5×3.5,9.24
Platinum,Not supplied,Not supplied,18.79,5.5×3.5,9.24
PRODUCT DESCRIPTION,,,,,
Description,"An elegant classic pear cut tennis bracelet featuring pear stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,East-West Pear Cut Tennis Bracelet,,,,
Product Code,PJBR 513,,,,
Product Type,Bracelet,,,,
Product Style,East-West Pear Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 513,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Pear,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
5.5×3.5,25,0.25,23,5.8,0
5×3.2,20,0.2,25,5.1,0
4.6×3.0,15,0.15,29,4.3,0
4×2.6,10,0.1,31,3.1,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
5.5×3.5,5.8,10,11.63,13.91,18.15
5×3.2,5.1,8.6,10,11.96,15.61
4.6×3.0,4.3,7.9,9.18,10.99,14.34
4×2.6,3.1,6.8,7.91,9.46,12.34
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10,5.5×3.5,5.8
14KT Gold,Not supplied,Not supplied,11.63,5.5×3.5,5.8
18KT Gold,Not supplied,Not supplied,13.91,5.5×3.5,5.8
Platinum,Not supplied,Not supplied,18.15,5.5×3.5,5.8
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.6,5×3.2,5.1
14KT Gold,Not supplied,Not supplied,10,5×3.2,5.1
18KT Gold,Not supplied,Not supplied,11.96,5×3.2,5.1
Platinum,Not supplied,Not supplied,15.61,5×3.2,5.1
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7.9,4.6×3.0,4.3
14KT Gold,Not supplied,Not supplied,9.18,4.6×3.0,4.3
18KT Gold,Not supplied,Not supplied,10.99,4.6×3.0,4.3
Platinum,Not supplied,Not supplied,14.34,4.6×3.0,4.3
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,6.8,4×2.6,3.1
14KT Gold,Not supplied,Not supplied,7.91,4×2.6,3.1
18KT Gold,Not supplied,Not supplied,9.46,4×2.6,3.1
Platinum,Not supplied,Not supplied,12.34,4×2.6,3.1
PRODUCT DESCRIPTION,,,,,
Description,"An elegant east-west pear cut tennis bracelet featuring pear stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,
PRODUCT DETAILS,,,,,
Product Name,Continuous Round Cut Tennis Bracelet,,,,
Product Code,PJBR 514,,,,
Product Type,Bracelet,,,,
Product Style,Continuous Round Cut,,,,
Bracelet Type,Flexible tennis bracelet,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as rendered),,,,
Bracelet Length,7 Inches (estimated; CAD length not stated),,,,
Clasp Type,Box clasp with safety catch (visual identification),,,,
Clasp Metal Weight,Not separately supplied; all four purities unverified,,,,
Metal Finish,High polish (visual estimate),,,,
Source,Uploaded CAD image — PJBR 514,,,,
CENTER STONE DETAILS,,,,,
Stone Type,"White stones; DE and VVS/VS are requested diamond grades, not CAD-verified.",,,,
Stone Shape,Round,,,,
SETTING,PRONG SETTING,,,,
COLOR,DE,,,,
CLARITY,VVS/VS,,,,
Stone size (MM),CAD PT,Single CT (est.),Quantity (est.),Center total CT,Accent CT
2.00,3,0.03,49,1.47,0
2.50,6,0.06,48,2.88,0
3.00,10,0.1,40,4,0
3.50,15,0.15,37,5.55,0
3.80,20,0.2,35,7,0
4.00,25,0.25,31,7.75,0
Calculation basis,PT interpreted as points per stone (100 PT = 1 CT); quantity rounded from total CT / single CT. Mixed shapes have no verified allocation or count.,,,,
ACCENT STONES,,,,,
Stone Shape,Not Applicable,,,,
Stone Size,Not Applicable,,,,
Stone Quantity,0,,,,
Total Weight,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT — ALL VARIATIONS,,,,,
Stone size (MM),Center total CT,9KT Gold,14KT Gold,18KT Gold,Platinum
2.00,1.47,5.5,6.39,7.65,9.98
2.50,2.88,7,8.14,9.74,12.71
3.00,4,8.7,10.11,12.1,15.79
3.50,5.55,9.3,10.81,12.94,16.88
3.80,7,10.6,12.32,14.74,19.24
4.00,7.75,10.9,12.67,15.16,19.78
TOTAL BRACELET METAL WEIGHT WITH CLASP,,,,,
Weight basis,CAD weights retained as assumed complete bracelet weights; clasp inclusion not confirmed. No additional clasp weight added.,,,,
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,5.5,2.00,1.47
14KT Gold,Not supplied,Not supplied,6.39,2.00,1.47
18KT Gold,Not supplied,Not supplied,7.65,2.00,1.47
Platinum,Not supplied,Not supplied,9.98,2.00,1.47
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,7,2.50,2.88
14KT Gold,Not supplied,Not supplied,8.14,2.50,2.88
18KT Gold,Not supplied,Not supplied,9.74,2.50,2.88
Platinum,Not supplied,Not supplied,12.71,2.50,2.88
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,8.7,3.00,4
14KT Gold,Not supplied,Not supplied,10.11,3.00,4
18KT Gold,Not supplied,Not supplied,12.1,3.00,4
Platinum,Not supplied,Not supplied,15.79,3.00,4
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,9.3,3.50,5.55
14KT Gold,Not supplied,Not supplied,10.81,3.50,5.55
18KT Gold,Not supplied,Not supplied,12.94,3.50,5.55
Platinum,Not supplied,Not supplied,16.88,3.50,5.55
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.6,3.80,7
14KT Gold,Not supplied,Not supplied,12.32,3.80,7
18KT Gold,Not supplied,Not supplied,14.74,3.80,7
Platinum,Not supplied,Not supplied,19.24,3.80,7
Metal purity,Without clasp,Clasp weight,Total with clasp (assumed),Stone size (MM),Center CT
9KT Gold,Not supplied,Not supplied,10.9,4.00,7.75
14KT Gold,Not supplied,Not supplied,12.67,4.00,7.75
18KT Gold,Not supplied,Not supplied,15.16,4.00,7.75
Platinum,Not supplied,Not supplied,19.78,4.00,7.75
PRODUCT DESCRIPTION,,,,,,,,
Description,"An elegant continuous round cut tennis bracelet featuring round stones in a refined prong setting. Articulated links create a graceful line of brilliance around the wrist, complemented by a polished metal finish and a box-style clasp. A sophisticated choice for everyday luxury, celebrations and layered jewellery styling.",,,,`;

const CODE_TO_SLUG = {
  'GBG-RD-26': 'gbg-rd-26',
  'PJBR 21': 'pjbr-21-mix-bug-round',
  'PJBR 201': 'pjbr-201-emerald',
  'PJBR 202': 'pjbr-202-emerald',
  'PJBR 203': 'pjbr-203-oval',
  'PJBR 204': 'pjbr-204-marquise',
  'PJBR 205': 'pjbr-205-mix-oval',
  'PJBR 206': 'pjbr-206-round',
  'PJBR 207': 'pjbr-207-mix-ov-mq',
  'PJBR 208': 'pjbr-208-mix-pe-mq',
  'PJBR 209': 'pjbr-209-mix-em-rd',
  'PJBR 210': 'pjbr-210-mix-pe-rd',
  'PJBR 211': 'pjbr-211-oval',
  'PJBR 212': 'pjbr-212-pear',
  'PJBR 500': 'pjbr-500-round',
  'PJBR 501': 'pjbr-501-round',
  'PJBR 506 Across-EM-BZ': 'pjbr-506-across-em-bz',
  'PJBR 506 Across-OV-BZ': 'pjbr-506-across-ov-bz',
  'PJBR 506 OV-BZ': 'pjbr-506-ov-bz',
  'PJBR 506 PE-BZ': 'pjbr-506-pe-bz',
  'PJBR 506 RD-BZ': 'pjbr-506-rd-bz',
  'PJBR 508': 'pjbr-508-pear',
  'PJBR 513': 'pjbr-513-pear',
  'PJBR 514': 'pjbr-514-round',
  'PJBR 516': 'pjbr-516-mlt-rd-pr',
  'PJBR 520 Across-OV-BZ': 'pjbr-520-across-ov-bz',
  'PJBR 520 EM-BZ': 'pjbr-520-em-bz',
  'PJBR 520 OV-BZ': 'pjbr-520-ov-bz',
  'PJBR 520 PE-BZ': 'pjbr-520-pe-bz',
  'PJBR 520 RD-BZ': 'pjbr-520-rd-bz',
  'PJBR 521': 'pjbr-521-emerald',
  'PJBR 521 Across-EM': 'pjbr-521-across-em',
  'PJBR 522': 'pjbr-522-across-oval',
  'PJBR 523': 'pjbr-523-pear',
  'PJBR 524': 'pjbr-524-round',
  'PJBR 525': 'pjbr-525-mlt',
};

function splitCsvRow(line) {
  const result = [];
  let cur = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      inQuotes = !inQuotes;
    } else if (ch === ',' && !inQuotes) {
      result.push(cur.trim());
      cur = '';
    } else {
      cur += ch;
    }
  }
  result.push(cur.trim());
  return result;
}

function cleanValue(key, val) {
  let v = String(val || '').trim();
  if (key === 'Metal Color') {
    v = v.replace(/\s*\(as rendered\)\s*/i, '').trim();
    if (v.toLowerCase() === 'yellow gold') v = 'Yellow Gold';
  } else if (key === 'Setting Type') {
    if (v === 'PRONG SETTING') v = 'Prong Setting';
    else if (v === 'BEZEL SETTING') v = 'Bezel Setting';
    else if (v === 'PAVÉ SETTING') v = 'Pavé Setting';
  } else if (key === 'Bracelet Length') {
    v = v
      .replace(/\(estimated;[^)]*\)/i, '')
      .replace(/\(estimated\)/i, '')
      .replace(/\(CAD;\s*/i, '(')
      .trim();
  } else if (key === 'Clasp Type') {
    v = v.replace(/\s*\(visual identification\)\s*/i, '').trim();
  } else if (key === 'Finish') {
    v = v.replace(/\s*\(visual[^)]*\)\s*/i, '').trim();
    if (v.toLowerCase() === 'high polish') v = 'High Polish';
  }
  return v;
}

function inferStoneShape(name) {
  const s = String(name || '').toLowerCase();
  if (s.includes('asscher')) return 'Asscher';
  if (s.includes('marquise')) return 'Marquise';
  if (s.includes('pear')) return 'Pear';
  if (s.includes('emerald')) return 'Emerald';
  if (s.includes('oval')) return 'Oval';
  if (s.includes('baguette')) return 'Baguette';
  if (s.includes('mixed')) return 'Mixed';
  return 'Round';
}

const SKIP_PRODUCT_DETAIL_KEYS = new Set(['Clasp Metal Weight', 'Source']);
const ALLOWED_ACCENT_KEYS = new Map([
  ['TOTAL WEIGHT', 'Total Weight'],
  ['SETTING', 'Setting'],
  ['COLOR', 'Color'],
  ['CLARITY', 'Clarity'],
]);

function parseBraceletsCsv(csv) {
  const lines = csv.split(/\r?\n/);
  const items = [];
  let current = null;
  let activeSection = null;

  for (let i = 0; i < lines.length; i++) {
    const cols = splitCsvRow(lines[i]);
    const c0 = cols[0] || '';
    const c1 = cols[1] || '';

    if (!c0 && !c1) continue;

    const upper0 = c0.toUpperCase();
    if (!c1 && cols.slice(1).every((x) => !x)) {
      if (upper0 === 'PRODUCT DETAILS') {
        current = {
          productInformation: {},
          accentStones: {},
        };
        items.push(current);
        activeSection = 'PRODUCT_DETAILS';
      } else if (upper0 === 'ACCENT STONES') {
        activeSection = 'ACCENT_STONES';
      } else if (
        upper0 === 'CENTER STONE DETAILS' ||
        upper0.startsWith('METAL WEIGHT') ||
        upper0.startsWith('TOTAL BRACELET METAL WEIGHT') ||
        upper0.startsWith('TOTAL BANGLE METAL WEIGHT') ||
        upper0.startsWith('BRACELET SIZE AND CARAT') ||
        upper0 === 'PRODUCT DESCRIPTION'
      ) {
        activeSection = 'SKIP';
      }
      continue;
    }

    if (!current) continue;

    if (activeSection === 'PRODUCT_DETAILS' && c0 && c1) {
      if (SKIP_PRODUCT_DETAIL_KEYS.has(c0)) continue;
      const outKey = c0 === 'Metal Finish' ? 'Finish' : c0;
      current.productInformation[outKey] = cleanValue(outKey, c1);
    } else if (activeSection === 'ACCENT_STONES' && c0 && c1) {
      const mapped = ALLOWED_ACCENT_KEYS.get(upper0);
      if (mapped) {
        current.accentStones[mapped] = c1;
      }
    }
  }

  return items;
}

async function main() {
  const parsedItems = parseBraceletsCsv(RAW_BRACELETS_CSV);
  console.log(`Parsed ${parsedItems.length} bracelet items from sheet.`);

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  let updatedCount = 0;
  let missingSlugs = [];

  for (const item of parsedItems) {
    const prodCode = item.productInformation['Product Code'];
    const displayName = item.productInformation['Product Name'] || prodCode;
    const slug = CODE_TO_SLUG[prodCode];

    if (!slug) {
      throw new Error(`No slug mapping found for Product Code: "${prodCode}"`);
    }

    const idx = productsJson.findIndex((p) => p.slug === slug);
    if (idx === -1) {
      missingSlugs.push(slug);
      continue;
    }

    const existing = productsJson[idx];
    const stoneShape = existing.specifications?.stone_shape || inferStoneShape(displayName);
    const productDetails = {
      productInformation: item.productInformation,
      accentStones: item.accentStones,
    };

    const record = {
      ...existing,
      name: displayName,
      productDetails,
      specifications: {
        stone_shape: stoneShape,
        productInformation: item.productInformation,
        accentStones: item.accentStones,
        productDetails,
      },
    };
    productsJson[idx] = record;

    const dbProduct = await withDbRetry(() =>
      prisma.product.findUnique({ where: { slug } })
    );
    if (!dbProduct) {
      missingSlugs.push(`DB:${slug}`);
      continue;
    }

    await withDbRetry(() =>
      prisma.product.update({
        where: { id: dbProduct.id },
        data: { name: displayName },
      })
    );

    const variantSku = `${slug}-default`;
    await withDbRetry(() =>
      prisma.productVariant.upsert({
        where: { sku: variantSku },
        update: {
          specifications: JSON.stringify(record.specifications),
        },
        create: {
          productId: dbProduct.id,
          sku: variantSku,
          price: record.price || 0,
          stock: record.stock || 20,
          specifications: JSON.stringify(record.specifications),
        },
      })
    );

    updatedCount++;
    console.log(`Updated "${slug}" (${prodCode}) -> "${displayName}"`);
  }

  if (missingSlugs.length > 0) {
    console.warn('Missing slugs:', missingSlugs);
  }

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(productsJson, null, 2)}\n`, 'utf8');
  console.log(`Saved ${PRODUCTS_JSON_PATH}. Updated: ${updatedCount}`);

  try {
    await invalidateCache();
    console.log('In-process cache invalidated.');
  } catch (e) {
    console.warn('Cache invalidation note:', e.message);
  }
}

main()
  .catch((err) => {
    console.error('Fatal error:', err);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());

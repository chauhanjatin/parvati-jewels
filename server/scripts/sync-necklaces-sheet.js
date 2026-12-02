const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');
const PUBLIC_DIR = path.join(__dirname, '..', '..', 'public');
const DUMMY_IMAGE_PATTERN = /\/assets\/dummy-data\/(ring|earring|bracelet|necklace|pendant)\d+\.webp$/i;

const RAW_NECKLACES_CSV = `PRODUCT DETAILS,,,,,,,,,
Product name,Pavé Smiley Face Link Necklace,,,,,,,,
Product code,GNK-RD-27,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Motif choker,,,,,,,,
Setting type,Pavé,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),15,,,,,,,,
Chain type,Linked motifs,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Not confirmed,,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,9.4 mm motifs; 1.3 mm profile,,,,,,,,
CAD source,GNK-RD-27-3D.webp,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Accent Stone Color,Accent Stone Clarity,Weight basis
Unconfirmed gemstone,Round,1.4,76,0.0102,0.775,Pavé,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.2,190,0.0064,1.216,Pavé,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,0.9,76,0.0027,0.205,Pavé,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,0.8,608,0.0019,1.155,Pavé,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.1,190,0.0049,0.931,Pavé,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1,76,0.0037,0.281,Pavé,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,27.52,Estimated,,,,,,,
14KT,32,CAD,,,,,,,
18KT,38.24,Estimated,,,,,,,
Platinum,49.92,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,Playful smiley face motifs covered in sparkling pavé stones form a distinctive statement choker.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate center stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Mixed Cut Graduated Drop Necklace,,,,,,,,
Product code,A26,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Riviera drop,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),18 (estimated),,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
CAD source,A26-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Round,6.5,6,1.0161,6.097,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,6.25,2,0.9033,1.807,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,6,2,0.7992,1.598,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,5.7,2,0.6852,1.37,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,5.4,2,0.5826,1.165,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,5.25,4,0.5354,2.142,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,4.6,4,0.3601,1.44,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,4.5,2,0.3372,0.674,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Heart,8.05×8.65,1,2.2888,2.289,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,6×3.6,2,0.2799,0.56,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,9.4×5.4,2,0.9868,1.974,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,8×5,2,0.72,1.44,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,7.35×4.55,2,0.5478,1.096,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,13.15×7.9,1,2.9545,2.954,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Marquise,10.6×5.35,4,1.0619,4.248,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Marquise,10.2×5.15,2,0.9469,1.894,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Marquise,9.95×5,2,0.8706,1.741,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Marquise,8.85×4.75,2,0.6989,1.398,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Marquise,8.25×4.28,2,0.5289,1.058,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Marquise,8.55×4.08,2,0.4981,0.996,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Marquise,8.15×3.75,2,0.4011,0.802,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,40.28,Estimated,,,,,,,
14KT,46.84,CAD,,,,,,,
18KT,56.65,CAD,,,,,,,
Platinum,73.07,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"Graduated round, marquise and pear stones frame a heart and pear drop for an elegant evening necklace.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Graduated Round Cut Riviera Necklace,,,,,,,,
Product code,A41,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Graduated tennis,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,White gold,,,,,,,,
Length (inches),15,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Not shown,,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,7.2 mm profile,,,,,,,,
CAD source,A41.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Round,9.4,1,3.0732,3.073,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,8.2,2,2.0401,4.08,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,7.9,2,1.8242,3.648,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,7.8,2,1.7558,3.512,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,7.6,2,1.6242,3.248,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,7.2,2,1.381,2.762,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,7,2,1.2691,2.538,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,6.8,2,1.1634,2.327,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,6.6,2,1.0637,2.127,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,6.5,2,1.0161,2.032,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,6.3,2,0.9252,1.85,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,6.1,2,0.8398,1.68,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,5.8,2,0.7219,1.444,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,5.6,2,0.6498,1.3,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,5.4,2,0.5826,1.165,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,5,2,0.4625,0.925,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,4.8,2,0.4092,0.818,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,4.6,2,0.3601,0.72,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,4.4,2,0.3152,0.63,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,44.2,Estimated,,,,,,,
14KT,51.4,CAD,,,,,,,
18KT,61.45,CAD,,,,,,,
Platinum,80.18,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"A refined graduated round cut riviera necklace featuring graduated tennis styling in a white gold finish, ideal for elegant occasions.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Graduated Round Cut Half Tennis Necklace,,,,,,,,
Product code,A42,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Half tennis,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,White gold,,,,,,,,
Length (inches),15,,,,,,,,
Chain type,Plain round links and extender,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Hook and extender,,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,Stone section 8 in; plain section 7.45 in; CAD lengths differ from nominal 15 in,,,,,,,,
CAD source,A42 lock change.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Diamond (CAD label),Round,9.8,1,3.4824,3.482,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,8.7,2,2.4365,4.873,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,8,2,1.8944,3.789,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,7.8,2,1.7558,3.512,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,7.4,2,1.4993,2.999,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,6.8,2,1.1634,2.327,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,6.6,2,1.0637,2.127,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,6.5,4,1.0161,4.064,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,6.3,2,0.9252,1.85,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,6,2,0.7992,1.598,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,5.4,2,0.5826,1.165,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Diamond (CAD label),Round,5,10,0.4625,4.625,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,27.9,Estimated,,,,,,,
14KT,32.44,CAD,,,,,,,
18KT,38.81,CAD,,,,,,,
Platinum,50.61,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"A refined graduated round cut half tennis necklace featuring half tennis styling in a white gold finish, ideal for elegant occasions.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Green Pear Floral Filigree Fringe Choker,,,,,,,,
Product code,A73,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Statement choker,,,,,,,,
Setting type,Prong and pavé,,,,,,,,
Metal color,White gold,,,,,,,,
Length (inches),Not specified,,,,,,,,
Chain type,Curved front panel,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Not shown,,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,6-inch front curve; orange decorative material unconfirmed,,,,,,,,
CAD source,A73.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Pear,9×6,4,,,Prong,Green,Not specified / To confirm,Not supplied
ACCENT STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Accent Stone Color,Accent Stone Clarity,Weight basis
Unconfirmed gemstone,Pear,4×3,45,,,Prong,Mixed / allocation unconfirmed,Not specified / To confirm,Not supplied
Unconfirmed gemstone,Round,2.7,6,0.0728,0.437,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,3.3,2,0.133,0.266,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,2.1,4,0.0343,0.137,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,2,59,0.0296,1.746,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.6,36,0.0152,0.547,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.4,52,0.0102,0.53,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.5,94,0.0125,1.175,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.2,8,0.0064,0.051,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.7,2,0.0182,0.036,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.3,4,0.0081,0.032,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.1,8,0.0049,0.039,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.9,12,0.0254,0.305,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,57.62,Estimated,,,,,,,
14KT,67,CAD,,,,,,,
18KT,80,CAD,,,,,,,
Platinum,104.52,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,Ornate floral filigree surrounds green pear stones and cascading fringe drops for a dramatic bridal choker.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Pearl and Marquise Gemstone Y Drop Necklace,,,,,,,,
Product code,A74,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Lariat / Y drop,,,,,,,,
Setting type,Prong and halo,,,,,,,,
Metal color,White gold,,,,,,,,
Length (inches),Not specified,,,,,,,,
Chain type,Fine linked chain,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Not shown,,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,Neck size 4.5 in; inside curve 6.5 in; outside curve 7.5 in; silver CAD 6.45 g,,,,,,,,
CAD source,A74 new dia carat.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Marquise,8×4.7,1,0.65,0.65,Prong,Yellow,Not specified / To confirm,CAD
ACCENT STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Accent Stone Color,Accent Stone Clarity,Weight basis
Unconfirmed gemstone,Round,1.2,14,0.009,0.126,Prong,D–E,VVS/VS,CAD
Unconfirmed gemstone,Round,1.3,4,0.01,0.04,Prong,D–E,VVS/VS,CAD
Unconfirmed gemstone,Round,3,17,0.1,1.7,Prong,D–E,VVS/VS,CAD
Unconfirmed gemstone,Round,2.2,1,0.04,0.04,Prong,D–E,VVS/VS,CAD
Unconfirmed gemstone,Round,3.7,1,0.21,0.21,Prong,D–E,VVS/VS,CAD
Unconfirmed gemstone,Marquise,4×2,6,0.1,0.6,Prong,D–E,VVS/VS,CAD
Unconfirmed gemstone,Marquise,5×2.5,9,0.14,1.26,Prong,D–E,VVS/VS,CAD
Pearl,Round,3,17,0.2,3.4,Not specified,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,6.88,Estimated,,,,,,,
14KT,8,CAD,,,,,,,
18KT,9.56,Estimated,,,,,,,
Platinum,12.48,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"A refined pearl and marquise gemstone y drop necklace featuring lariat / y drop styling in a white gold finish, ideal for elegant occasions.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Two Tone Floral Open Collar Necklace,,,,,,,,
Product code,A140,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Open collar,,,,,,,,
Setting type,Pavé and prong,,,,,,,,
Metal color,Rose and white gold,,,,,,,,
Length (inches),13.5,,,,,,,,
Chain type,None,,,,,,,,
Chain length (inches),N/A,,,,,,,,
Clasp type,Open collar,,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
CAD source,A140-3D.webp,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Accent Stone Color,Accent Stone Clarity,Weight basis
Unconfirmed gemstone,Round,1.2,25,0.0064,0.16,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.3,4,0.0081,0.032,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.4,4,0.0102,0.041,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.6,4,0.0152,0.061,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.1,32,0.0049,0.157,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,0.8,36,0.0019,0.068,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1,71,0.0037,0.263,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,1.35,19,0.0091,0.173,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,2.1,5,0.0343,0.171,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,0.9,30,0.0027,0.081,Pavé / prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,3.5×2.5,6,0.0788,0.473,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,31.12,Estimated,,,,,,,
14KT,36.19,CAD,,,,,,,
18KT,43.3,CAD,,,,,,,
Platinum,56.46,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"A refined two tone floral open collar necklace featuring open collar styling in a rose and white gold finish, ideal for elegant occasions.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate center stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Blue Topaz Green Gemstone Floral Halo Bracelet,,,,,,,,
Product code,A149,,,,,,,,
Product type,Bracelet,,,,,,,,
Necklace / product style,Gemstone link bracelet,,,,,,,,
Setting type,Prong and pavé,,,,,,,,
Metal color,White gold,,,,,,,,
Length (inches),7.3,,,,,,,,
Chain type,Motif links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,185 mm length; 12.8 mm width; 3.1 mm profile,,,,,,,,
CAD source,A149-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Blue topaz,Oval,5×3.5,10,,,Prong,Blue,Not specified / To confirm,Not supplied
ACCENT STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Accent Stone Color,Accent Stone Clarity,Weight basis
Unconfirmed gemstone,Round,1.1,240,0.0049,1.176,Pavé,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,2,30,0.0296,0.888,Pavé,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Round,2,20,,,Pavé,Green,Not specified / To confirm,Not supplied
Unconfirmed gemstone,Round,1.9,60,,,Pavé,Green,Not specified / To confirm,Not supplied
Unconfirmed gemstone,Round,1.8,40,,,Pavé,Green,Not specified / To confirm,Not supplied
Unconfirmed gemstone,Round,1.2,20,,,Pavé,Green,Not specified / To confirm,Not supplied
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,22.36,Estimated,,,,,,,
14KT,26,CAD,,,,,,,
18KT,30,CAD,,,,,,,
Platinum,40.56,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"A refined blue topaz green gemstone floral halo bracelet featuring gemstone link bracelet styling in a white gold finish, ideal for elegant occasions.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,White Four Leaf Clover Station Necklace,,,,,,,,
Product code,GNK-03,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Station,,,,,,,,
Setting type,Bezel-style inlay,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),18,,,,,,,,
Chain type,Cable chain,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Integrated clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,9 clover motifs; 13 mm motif size; white insert material unconfirmed,,,,,,,,
CAD source,GNK-03.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed white inlay,Clover,13,9,,,Bezel-style inlay,D–E,VVS/VS,Not supplied
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,25.19,Estimated,,,,,,,
14KT,29.29,Estimated,,,,,,,
18KT,35,CAD,,,,,,,
Platinum,45.69,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"A refined white four leaf clover station necklace featuring station styling in a yellow gold finish, ideal for elegant occasions.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,
Product name,Polished U Link Gold Chain Necklace,
Product code,GNK-39,
Product type,Necklace,
Necklace / product style,Link chain,
Setting type,N/A,
Metal color,Yellow gold,
Length (inches),18,
Chain type,U-shaped links,
Chain length (inches),Not separately specified,
Clasp type,Not confirmed,
Metal finish,High polish (suggested),
CAD source,GNK-39-3D.webp,
"METAL WEIGHT (COMPLETE DESIGN, GM)",,
Metal purity,Weight (gm),Basis
9KT,61.06,Estimated
14KT,71,CAD
18KT,85,CAD
Platinum,110.76,Estimated
FINISHED METAL WEIGHT (GM),,
Metal purity,Weight (gm),Basis
9KT,53.66,Estimated
14KT,62.4,CAD
18KT,74,CAD
Platinum,97.34,Estimated
PRODUCT DESCRIPTION,,
Description,"A bold polished gold-tone chain with sculptural U-shaped links, designed for standalone wear or layering.",
NOTES,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",
,,
CENTER STONE DETAILS,,
Stone details,Not applicable — no separate center stones shown,
Stone Color,Not applicable,
Stone Clarity,Not applicable,
,,
ACCENT STONE DETAILS,,
Stone details,Not applicable — no separate accent stones shown,
Stone Color,Not applicable,
Stone Clarity,Not applicable,
PRODUCT DETAILS,,,,,,,,,
Product name,Emerald Cut Prong Set Tennis Necklace,,,,,,,,
Product code,GNK-EM-30,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),16,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,3.6 mm profile,,,,,,,,
CAD source,GNK-EM-30-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Emerald,4×2.75,83,0.2,16.6,Prong,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,21.5,Estimated,,,,,,,
14KT,25,CAD,,,,,,,
18KT,29.88,Estimated,,,,,,,
Platinum,39,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,A continuous row of emerald cut white stones in prong settings creates an elegant 16-inch tennis necklace for special occasions and refined layering.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Emerald Cut Bezel Set Tennis Necklace,,,,,,,,
Product code,GNK-EM-31,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Bezel,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),16,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,3.2 mm profile,,,,,,,,
CAD source,GNK-EM-31-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Emerald,3.5×2.5,87,0.15,13.05,Bezel,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,23.22,Estimated,,,,,,,
14KT,27,CAD,,,,,,,
18KT,32.27,Estimated,,,,,,,
Platinum,42.12,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,A continuous row of emerald cut white stones in bezel settings creates an elegant 16-inch tennis necklace for special occasions and refined layering.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Oval Cut Prong Set Tennis Necklace,,,,,,,,
Product code,GNK-OV-32,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,White gold,,,,,,,,
Length (inches),17,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,2.4 mm profile,,,,,,,,
CAD source,GNK-OV-32-3d.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Oval,4.75×3.58,110,0.2455,27,Prong,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,35.26,Estimated,,,,,,,
14KT,41,CAD,,,,,,,
18KT,49,Estimated,,,,,,,
Platinum,63.96,Estimated,,,,,,,
10KT,36,CAD,,,,,,,
FINISHED METAL WEIGHT (GM),,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,30.96,Estimated,,,,,,,
14KT,36,CAD,,,,,,,
18KT,43.02,Estimated,,,,,,,
Platinum,56.16,Estimated,,,,,,,
10KT,31.6,CAD,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,A continuous row of oval cut white stones in prong settings creates an elegant 17-inch tennis necklace for special occasions and refined layering.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Oval Cut Bezel Set Tennis Necklace,,,,,,,,
Product code,GNK-OV-35,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Bezel,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),16,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,3.3 mm profile,,,,,,,,
CAD source,GNK-OV-35-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Oval,5.5×3.75,61,0.32,19.52,Bezel,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,24.94,Estimated,,,,,,,
14KT,29,CAD,,,,,,,
18KT,34.66,Estimated,,,,,,,
Platinum,45.24,Estimated,,,,,,,
FINISHED METAL WEIGHT (GM),,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,21.5,Estimated,,,,,,,
14KT,25,CAD,,,,,,,
18KT,29.88,Estimated,,,,,,,
Platinum,39,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,A continuous row of oval cut white stones in bezel settings creates an elegant 16-inch tennis necklace for special occasions and refined layering.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Oval Cut Prong Set Tennis Necklace,,,,,,,,
Product code,GNK-OV-36,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),16,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,2 mm profile,,,,,,,,
CAD source,GNK-OV-36-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Oval,4.1×2.9,121,0.1488–0.1653,18–20,Prong,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,23.91,Estimated,,,,,,,
14KT,27.8,CAD,,,,,,,
18KT,33.22,Estimated,,,,,,,
Platinum,43.37,Estimated,,,,,,,
FINISHED METAL WEIGHT (GM),,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,21.04,Estimated,,,,,,,
14KT,24.46,CAD,,,,,,,
18KT,29.23,Estimated,,,,,,,
Platinum,38.16,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,A continuous row of oval cut white stones in prong settings creates an elegant 16-inch tennis necklace for special occasions and refined layering.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Oval Cut Prong Set Tennis Necklace,,,,,,,,
Product code,GNK-OV-37,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),16,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,1.9 mm profile,,,,,,,,
CAD source,GNK-OV-37-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Oval,3.75×2.75,133,0.0977–0.1128,13–15,Prong,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,18.92,Estimated,,,,,,,
14KT,22,CAD,,,,,,,
18KT,26.29,Estimated,,,,,,,
Platinum,34.32,Estimated,,,,,,,
FINISHED METAL WEIGHT (GM),,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,16.64,Estimated,,,,,,,
14KT,19.35,CAD,,,,,,,
18KT,23.12,Estimated,,,,,,,
Platinum,30.19,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,A continuous row of oval cut white stones in prong settings creates an elegant 16-inch tennis necklace for special occasions and refined layering.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Oval Cut Bezel Set Tennis Necklace,,,,,,,,
Product code,GNK-OV-38,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Bezel,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),16,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,3 mm profile,,,,,,,,
CAD source,GNK-OV-38-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Oval,4.5×3.5,71,0.169–0.1972,12–14,Bezel,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,24.08,Estimated,,,,,,,
14KT,28,CAD,,,,,,,
18KT,33.46,Estimated,,,,,,,
Platinum,43.68,Estimated,,,,,,,
FINISHED METAL WEIGHT (GM),,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,21.16,Estimated,,,,,,,
14KT,24.6,CAD,,,,,,,
18KT,29.4,Estimated,,,,,,,
Platinum,38.38,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,A continuous row of oval cut white stones in bezel settings creates an elegant 16-inch tennis necklace for special occasions and refined layering.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Pear Cut Prong Set Tennis Necklace,,,,,,,,
Product code,GNK-PE-29,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,White gold,,,,,,,,
Length (inches),16,,,,,,,,
Chain type,Stone-set links and cable chain,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Not confirmed,,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,2.3 mm profile,,,,,,,,
CAD source,GNK-PE-29-3D.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Pear,4×2.5,96,0.12,11.52,Prong,D–E,VVS/VS,CAD
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,13.76,Estimated,,,,,,,
14KT,16,CAD,,,,,,,
18KT,19.12,Estimated,,,,,,,
Platinum,24.96,Estimated,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,A continuous row of pear cut white stones in prong settings creates an elegant 16-inch tennis necklace for special occasions and refined layering.,,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Graduated Pear Cut Drop Necklace,,,,,,,,
Product code,GNK-PE-34,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Graduated drop,,,,,,,,
Setting type,Prong / decorative frame,,,,,,,,
Metal color,Yellow gold,,,,,,,,
Length (inches),16,,,,,,,,
Chain type,Cable chain,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Lobster clasp,,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
CAD source,GNK-PE-34-3d.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Pear,9.9×6.45,1,1.4827,1.483,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,9×5.5,2,0.9801,1.96,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,8.65×5.55,2,0.9592,1.918,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,7.7×5,2,0.693,1.386,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,7.2×4.7,2,0.5726,1.145,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,6×4,4,0.3456,1.382,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,5×3.25,4,0.1901,0.76,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
Unconfirmed gemstone,Pear,4.05×2.65,8,0.1024,0.819,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,16.77,Estimated,,,,,,,
14KT,19.5,CAD,,,,,,,
18KT,23.3,Estimated,,,,,,,
Platinum,30.42,Estimated,,,,,,,
10KT,16.5,CAD,,,,,,,
FINISHED METAL WEIGHT (GM),,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,14.75,Estimated,,,,,,,
14KT,17.15,CAD,,,,,,,
18KT,20.49,Estimated,,,,,,,
Platinum,26.75,Estimated,,,,,,,
10KT,14.52,CAD,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"A refined graduated pear cut drop necklace featuring graduated drop styling in a yellow gold finish, ideal for elegant occasions.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,
PRODUCT DETAILS,,,,,,,,,
Product name,Round Cut Classic Long Tennis Necklace,,,,,,,,
Product code,GNK-RD-09,,,,,,,,
Product type,Necklace,,,,,,,,
Necklace / product style,Tennis,,,,,,,,
Setting type,Prong,,,,,,,,
Metal color,White gold,,,,,,,,
Length (inches),24,,,,,,,,
Chain type,Stone-set links,,,,,,,,
Chain length (inches),Not separately specified,,,,,,,,
Clasp type,Box clasp (visual estimate),,,,,,,,
Metal finish,High polish (suggested),,,,,,,,
Other details,3.4 mm profile,,,,,,,,
CAD source,GNK-RD-09.webp,,,,,,,,
CENTER STONE DETAILS,,,,,,,,,
Stone type,Shape,Size (mm),Quantity,Single weight (ct),Total row weight (ct),Setting,Center Stone Color,Center Stone Clarity,Weight basis
Unconfirmed gemstone,Round,4.2,145,0.2741,39.745,Prong,D–E,VVS/VS,Estimated diamond-equivalent; identity/depth unconfirmed
"METAL WEIGHT (COMPLETE DESIGN, GM)",,,,,,,,,
Metal purity,Weight (gm),Basis,,,,,,,
9KT,44.72,Estimated,,,,,,,
14KT,52,CAD,,,,,,,
18KT,62.14,Estimated,,,,,,,
Platinum,82,CAD,,,,,,,
PRODUCT DESCRIPTION,,,,,,,,,
Description,"A refined round cut classic long tennis necklace featuring tennis styling in a white gold finish, ideal for elegant occasions.",,,,,,,,
NOTES,,,,,,,,,
Weight basis,"Full design weight assumed to include shown chain. Estimated metal factors vs 14KT: 9KT 0.86, 18KT 1.195, Platinum 1.56.",,,,,,,,
Stone basis,"Estimated carats are diamond-equivalent where indicated; actual stone identity, grade and weight require confirmation. D–E and VVS/VS are user-specified listing grades, not CAD-verified.",,,,,,,,
,,,,,,,,,
ACCENT STONE DETAILS,,,,,,,,,
Stone details,Not applicable — no separate accent stones shown,,,,,,,,
Stone Color,Not applicable,,,,,,,,
Stone Clarity,Not applicable,,,,,,,,`;

const CODE_TO_SLUG = {
  'A26': 'a26',
  'A41': 'a41',
  'A42': 'a42',
  'A73': 'a73',
  'A74': 'a74',
  'A140': 'a140',
  'A149': 'a149',
  'GNK-03': 'gnk-03',
  'GNK-39': 'gnk-39-62gm',
  'GNK-EM-30': 'gnk-em-30',
  'GNK-EM-31': 'gnk-em-31',
  'GNK-OV-32': 'gnk-ov-32',
  'GNK-OV-35': 'gnk-ov-35',
  'GNK-OV-36': 'gnk-ov-36',
  'GNK-OV-37': 'gnk-ov-37',
  'GNK-OV-38': 'gnk-ov-38',
  'GNK-PE-29': 'gnk-pe-29',
  'GNK-PE-34': 'gnk-pe-34',
  'GNK-RD-09': 'gnk-rd-09',
  'GNK-RD-27': 'gnk-rd-27',
};

const PRODUCT_DETAIL_KEY_MAP = new Map([
  ['PRODUCT NAME', 'Product Name'],
  ['PRODUCT CODE', 'Product Code'],
  ['PRODUCT TYPE', 'Product Type'],
  ['NECKLACE / PRODUCT STYLE', 'Product Style'],
  ['SETTING TYPE', 'Setting Type'],
  ['METAL COLOR', 'Metal Colour'],
  ['LENGTH (INCHES)', 'Length'],
  ['CHAIN TYPE', 'Chain Type'],
  ['CLASP TYPE', 'Clasp Type'],
  ['OTHER DETAILS', 'Dimensions'],
  ['METAL FINISH', 'Finish'],
]);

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

function cleanProductValue(key, rawVal) {
  let v = String(rawVal || '').trim();
  if (!v) return '';

  if (key === 'Metal Colour') {
    if (v.toLowerCase() === 'yellow gold') return 'Yellow Gold';
    if (v.toLowerCase() === 'white gold') return 'White Gold';
    if (v.toLowerCase() === 'rose and white gold') return 'Rose and White Gold';
    return v;
  }
  if (key === 'Length') {
    v = v.replace(/\s*\(estimated\)\s*/i, '').trim();
    if (/^not specified$/i.test(v)) return '';
    return `${v} Inches`;
  }
  if (key === 'Clasp Type') {
    v = v.replace(/\s*\(visual estimate\)\s*/i, '').trim();
    if (/^(not shown|not confirmed)$/i.test(v)) return '';
    return v;
  }
  if (key === 'Dimensions') {
    // Strip internal CAD/estimation caveats while keeping factual millimeter/inch dimensions
    const parts = v
      .split(';')
      .map((s) => s.trim())
      .filter(
        (s) =>
          s &&
          !/unconfirmed|cad lengths differ|silver cad|^\d+\s*mm length$/i.test(s)
      );
    return parts.join('; ');
  }
  if (key === 'Finish') {
    v = v.replace(/\s*\(suggested\)\s*/i, '').trim();
    if (v.toLowerCase() === 'high polish') return 'High Polish';
    return v;
  }
  return v;
}

function hasRealImage(product) {
  const img = String(product.image || '').trim();
  if (!img || DUMMY_IMAGE_PATTERN.test(img)) return false;
  const rel = img.replace(/^\/+/, '');
  return fs.existsSync(path.join(PUBLIC_DIR, rel));
}

function formatShapesLabel(rows) {
  const shapes = [];
  for (const r of rows) {
    const s = String(r.shape || '').trim();
    if (s && !shapes.includes(s)) shapes.push(s);
  }
  if (shapes.length === 0) return '';
  if (shapes.length === 1) return shapes[0];
  if (shapes.length === 2) return `${shapes[0]} & ${shapes[1]}`;
  return `${shapes.slice(0, -1).join(', ')} & ${shapes[shapes.length - 1]}`;
}

function normalizeSettingTokens(rows) {
  const tokens = new Set();
  for (const r of rows) {
    const raw = String(r.setting || '').trim();
    if (!raw || /not specified/i.test(raw)) continue;
    for (const part of raw.split('/')) {
      const p = part.trim();
      if (!p) continue;
      if (p.toLowerCase() === 'prong') tokens.add('Prong');
      else if (p.toLowerCase() === 'pavé' || p.toLowerCase() === 'pave') tokens.add('Pavé');
      else tokens.add(p);
    }
  }
  return [...tokens].join(' / ');
}

function summarizeStoneGroup(rows) {
  if (rows.length === 0) return null;
  let totalNum = 0;
  let rangeText = '';
  const colors = new Set();
  const clarities = new Set();

  for (const row of rows) {
    const rawCt = String(row.rowCt || '').trim();
    if (rawCt) {
      const n = Number(rawCt);
      if (!Number.isNaN(n) && n > 0) {
        totalNum += n;
      } else if (/^\d+(\.\d+)?[–-]\d+(\.\d+)?$/.test(rawCt)) {
        rangeText = rawCt;
      }
    }
    const c = String(row.color || '').trim();
    if (c && !/not specified|mixed/i.test(c)) {
      colors.add(c.replace(/D–E/g, 'DE'));
    }
    const cl = String(row.clarity || '').trim();
    if (cl && !/not specified/i.test(cl)) {
      clarities.add(cl);
    }
  }

  let totalWeight = '';
  if (totalNum > 0) {
    totalWeight = `Approx. ${Number(totalNum.toFixed(3))} CT`;
  } else if (rangeText) {
    totalWeight = `Approx. ${rangeText} CT`;
  }

  return {
    shapesLabel: formatShapesLabel(rows),
    stoneType: String(rows[0].stoneType || '').trim(),
    totalWeight,
    setting: normalizeSettingTokens(rows),
    color: [...colors].join(', '),
    clarity: [...clarities].join(', '),
  };
}

function buildNecklaceDetails(item) {
  const raw = item.rawInfo;
  const centerSummary = summarizeStoneGroup(item.centerRows);
  const accentSummary = summarizeStoneGroup(item.accentRows);

  const purityOrder = ['9KT', '10KT', '14KT', '18KT', 'Platinum'];
  const purities = purityOrder.filter((p) => item.purities.has(p));

  const info = {};
  if (raw['Product Name']) info['Product Name'] = raw['Product Name'];
  if (raw['Product Code']) info['Product Code'] = raw['Product Code'];
  if (raw['Metal Colour']) info['Metal Colour'] = raw['Metal Colour'];
  if (purities.length > 0) info['Metal Purity'] = purities.join(' / ');

  if (centerSummary) {
    let mainStone = centerSummary.shapesLabel;
    if (/blue topaz/i.test(centerSummary.stoneType)) {
      mainStone = `Blue Topaz (${centerSummary.shapesLabel})`;
    } else if (centerSummary.color && !/^DE$/i.test(centerSummary.color)) {
      mainStone = `${centerSummary.color} ${centerSummary.shapesLabel}`;
    } else if (/inlay/i.test(centerSummary.stoneType)) {
      mainStone = `${centerSummary.shapesLabel} Inlay`;
    } else if (mainStone) {
      mainStone = `${mainStone} Diamonds`;
    }
    info['Main Stone'] = mainStone;
    if (centerSummary.totalWeight) info['Main Stone Weight'] = centerSummary.totalWeight;
    if (centerSummary.color) info['Stone Color'] = centerSummary.color;
    if (centerSummary.clarity) info['Stone Clarity'] = centerSummary.clarity;
  } else {
    info['Main Stone'] = 'Not Applicable';
  }

  if (accentSummary) {
    const sideShapes = accentSummary.shapesLabel;
    info['Side Stones'] = /pearl/i.test(item.accentRows.map((r) => r.stoneType).join(' '))
      ? `${sideShapes} & Pearl`
      : `${sideShapes} Diamonds`;
  } else {
    info['Side Stones'] = 'Not Applicable';
  }

  if (raw['Setting Type']) info['Setting Type'] = raw['Setting Type'];
  if (raw['Product Style']) info['Product Style'] = raw['Product Style'];
  if (raw['Chain Type']) info['Chain Type'] = raw['Chain Type'];
  if (raw['Length']) info['Length'] = raw['Length'];
  if (raw['Dimensions']) info['Profile / Dimensions'] = raw['Dimensions'];
  if (raw['Clasp Type']) info['Clasp Type'] = raw['Clasp Type'];
  if (raw['Finish']) info['Finish'] = raw['Finish'];

  const accentStones = accentSummary
    ? {
        'Total Weight': accentSummary.totalWeight || '0.00 CT',
        'Setting': accentSummary.setting || 'Not Applicable',
        'Color': accentSummary.color || 'Not Applicable',
        'Clarity': accentSummary.clarity || 'Not Applicable',
      }
    : {
        'Total Weight': '0.00 CT',
        'Setting': 'Not Applicable',
        'Color': 'Not Applicable',
        'Clarity': 'Not Applicable',
      };

  return {
    productInformation: info,
    accentStones,
  };
}

function parseNecklacesCsv(csv) {
  const lines = csv.split(/\r?\n/);
  const items = [];
  let current = null;
  let activeSection = null;

  for (let i = 0; i < lines.length; i++) {
    const cols = splitCsvRow(lines[i]);
    const c0 = cols[0] || '';
    const c1 = cols[1] || '';

    if (cols.every((x) => !x)) continue;

    const upper0 = c0.toUpperCase();
    if (!c1 && cols.slice(1).every((x) => !x)) {
      if (upper0 === 'PRODUCT DETAILS') {
        current = {
          rawInfo: {},
          centerRows: [],
          accentRows: [],
          purities: new Set(),
        };
        items.push(current);
        activeSection = 'PRODUCT_DETAILS';
      } else if (upper0 === 'CENTER STONE DETAILS') {
        activeSection = 'CENTER_STONES';
      } else if (upper0 === 'ACCENT STONE DETAILS') {
        activeSection = 'ACCENT_STONES';
      } else if (
        upper0.startsWith('METAL WEIGHT') ||
        upper0.startsWith('FINISHED METAL WEIGHT')
      ) {
        activeSection = 'METAL_WEIGHT';
      } else if (upper0 === 'PRODUCT DESCRIPTION' || upper0 === 'NOTES') {
        activeSection = 'SKIP';
      }
      continue;
    }

    if (!current) continue;

    if (activeSection === 'PRODUCT_DETAILS' && c0 && c1) {
      const outKey = PRODUCT_DETAIL_KEY_MAP.get(upper0);
      if (!outKey) continue;
      const cleaned = cleanProductValue(outKey, c1);
      if (cleaned) {
        current.rawInfo[outKey] = cleaned;
      }
    } else if (activeSection === 'CENTER_STONES' || activeSection === 'ACCENT_STONES') {
      if (
        upper0 === 'STONE TYPE' ||
        upper0 === 'STONE DETAILS' ||
        upper0 === 'STONE COLOR' ||
        upper0 === 'STONE CLARITY'
      ) {
        continue;
      }
      if (cols[1] && cols.length >= 9) {
        const rowObj = {
          stoneType: cols[0],
          shape: cols[1],
          rowCt: cols[5],
          setting: cols[6],
          color: cols[7],
          clarity: cols[8],
        };
        if (activeSection === 'CENTER_STONES') current.centerRows.push(rowObj);
        else current.accentRows.push(rowObj);
      }
    } else if (activeSection === 'METAL_WEIGHT') {
      if (/^(9KT|10KT|14KT|18KT|PLATINUM)$/i.test(c0)) {
        const norm = c0.toLowerCase() === 'platinum' ? 'Platinum' : c0.toUpperCase();
        current.purities.add(norm);
      }
    }
  }

  return items.map(buildNecklaceDetails);
}

async function main() {
  const parsedItems = parseNecklacesCsv(RAW_NECKLACES_CSV);
  console.log(`Parsed ${parsedItems.length} necklace items from sheet.`);

  const bySlug = new Map();
  for (const item of parsedItems) {
    const code = item.productInformation['Product Code'];
    const slug = CODE_TO_SLUG[code];
    if (!slug) throw new Error(`Missing slug mapping for Product Code: "${code}"`);
    bySlug.set(slug, item);
  }

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  const keptJson = [];
  const keptNecklaceSlugs = new Set();
  const removedNecklaces = [];

  for (const p of productsJson) {
    if (p.category !== 'necklaces') {
      keptJson.push(p);
      continue;
    }

    const sheetItem = bySlug.get(p.slug);
    const hasImg = hasRealImage(p);

    if (sheetItem && hasImg) {
      const displayName = sheetItem.productInformation['Product Name'] || p.name;
      const productDetails = {
        productInformation: sheetItem.productInformation,
        accentStones: sheetItem.accentStones,
      };
      const updatedRecord = {
        ...p,
        name: displayName,
        productDetails,
        specifications: {
          stone_shape: p.specifications?.stone_shape || 'Round',
          productInformation: sheetItem.productInformation,
          accentStones: sheetItem.accentStones,
          productDetails,
        },
      };
      keptJson.push(updatedRecord);
      keptNecklaceSlugs.add(p.slug);

      const dbProduct = await withDbRetry(() =>
        prisma.product.findUnique({ where: { slug: p.slug } })
      );
      if (dbProduct) {
        await withDbRetry(() =>
          prisma.product.update({
            where: { id: dbProduct.id },
            data: { name: displayName },
          })
        );
        await withDbRetry(() =>
          prisma.productVariant.upsert({
            where: { sku: `${p.slug}-default` },
            update: { specifications: JSON.stringify(updatedRecord.specifications) },
            create: {
              productId: dbProduct.id,
              sku: `${p.slug}-default`,
              price: updatedRecord.price || 0,
              stock: updatedRecord.stock || 20,
              specifications: JSON.stringify(updatedRecord.specifications),
            },
          })
        );
      }
      console.log(`Updated necklace "${p.slug}" (${sheetItem.productInformation['Product Code']}) -> "${displayName}"`);
    } else {
      removedNecklaces.push({ slug: p.slug, hasImg, inSheet: Boolean(sheetItem) });
    }
  }

  // Delete necklaces from DB that lack both real image and sheet details
  const dbNecklaces = await withDbRetry(() =>
    prisma.product.findMany({
      include: { category: { include: { parent: true } } },
    })
  );

  const idsToDelete = dbNecklaces
    .filter((p) => {
      const catSlug = (p.category?.slug || '').toLowerCase();
      const parentSlug = (p.category?.parent?.slug || '').toLowerCase();
      return (
        (catSlug === 'necklace' || catSlug === 'necklaces' ||
         parentSlug === 'necklace' || parentSlug === 'necklaces') &&
        !keptNecklaceSlugs.has(p.slug)
      );
    })
    .map((p) => p.id);

  console.log(`Kept necklaces: ${keptNecklaceSlugs.size} | Removing incomplete necklaces: ${removedNecklaces.length}`, removedNecklaces);

  if (idsToDelete.length > 0) {
    await withDbRetry(() =>
      prisma.inquiry.updateMany({ where: { productId: { in: idsToDelete } }, data: { productId: null } })
    );
    const delImgs = await withDbRetry(() =>
      prisma.productImage.deleteMany({ where: { productId: { in: idsToDelete } } })
    );
    const delVars = await withDbRetry(() =>
      prisma.productVariant.deleteMany({ where: { productId: { in: idsToDelete } } })
    );
    const delProds = await withDbRetry(() =>
      prisma.product.deleteMany({ where: { id: { in: idsToDelete } } })
    );
    console.log(
      `DB deleted -> ProductImage: ${delImgs.count}, ProductVariant: ${delVars.count}, Product: ${delProds.count}`
    );
  }

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(keptJson, null, 2)}\n`, 'utf8');
  console.log(`Saved ${PRODUCTS_JSON_PATH}. Total products now: ${keptJson.length}`);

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

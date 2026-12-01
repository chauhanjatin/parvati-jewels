const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');

const RAW_SINGLE_STONE_CSV = `GER-1MX-28 | JEWELLERY PRODUCT LISTING,,,,,
PRODUCT DETAILS,,,,,
Product Name,Yellow Radiant and White Pear Two-Stone Drop Earrings,,,,
Product Code,GER-1MX-28,,,,
Product Type,Earrings – pair,,,,
Product Style,Drop / dangle,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as shown),,,,
Earring Back Type,Post / butterfly suggested; not visible,,,,
Finish,High polish (visual inference),,,,
CENTER STONE DETAILS,,,,,
Stone Shape,Radiant,,,,
Setting,Prong,,,,
Color,Yellow; grade and clarity unverified,,,,
Clarity,VVS/VS requested for white diamonds only; colored stones unverified,,,,
Stone size (MM),Qty single,Qty pair,Pair weight,Single weight,Basis
6.9 × 5 / 6.85 × 4.9,1,2,2.1,1.05,CAD pair total / single average
ACCENT STONES,,,,,
Shape / size (MM),Qty pair,Pair CT,Single CT,Setting,Basis
Pear 7 × 4.5,2,2.14,1.07,Prong,Estimated pair: CAD lists 1 pc at 1.07 CT; render shows 2
TOTAL,,2.14,1.07,,
Color / Clarity,DE / VVS/VS (requested white diamond specification),,,,
METAL WEIGHT,,,,,
Weight basis,CAD assumed pair. Backs not shown; assume excluded for provisional totals.,,,,
Estimated back reference,"14KT 0.15 GM each; 9KT 0.13, 18KT 0.18, Platinum 0.23 GM each.",,,,
Conversion basis,9KT / 14KT / 18KT / Platinum factors: 0.86 / 1 / 1.195 / 1.56; estimates only.,,,,
STONE SIZE 6.9 × 5 / 6.85 × 4.9 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,2.28,0.13,1.14,2.28,2.54
14KT GOLD,2.65,0.15,1.33,2.65,2.95
18KT GOLD,3.17,0.18,1.59,3.17,3.53
PLATINUM,4.13,0.23,2.07,4.13,4.59
PRODUCT DESCRIPTION,,,,,
Description,"Discover the timeless elegance of these yellow radiant and white pear two-stone drop earrings, featuring a refined prong that highlights the beauty of each stone. A sophisticated choice for everyday styling, celebrations and meaningful gifts.",,,,
VERIFICATION NOTES,,,,,
CAD / assumptions,Radiant stones each 1.05 CT. Pear quantity conflicts with render; 2.14 CT assumes two matching stones. Related codes PD-1RA-68 / PD-1RA-73. Stone identity and origin are not certified by the render. Pair and back inclusion assumptions require confirmation before publication.,,,,
GER-1MX-29 | JEWELLERY PRODUCT LISTING,,,,,
PRODUCT DETAILS,,,,,
Product Name,Yellow Pear and White Three-Stone Drop Earrings,,,,
Product Code,GER-1MX-29,,,,
Product Type,Earrings – pair,,,,
Product Style,Drop / dangle,,,,
Setting Type,Prong,,,,
Metal Color,Yellow gold (as shown),,,,
Earring Back Type,Post / butterfly suggested,,,,
Finish,High polish (visual inference),,,,
CENTER STONE DETAILS,,,,,
Stone Shape,Pear,,,,
Setting,Prong,,,,
Color,Yellow; grade and clarity unverified,,,,
Clarity,VVS/VS requested for white diamonds only; colored stones unverified,,,,
Stone size (MM),Qty single,Qty pair,Pair weight,Single weight,Basis
8.45 × 5.3 / 8.26 × 5.34,1,2,2.12,1.06,CAD pair total / single average
ACCENT STONES,,,,,
Shape / size (MM),Qty pair,Pair CT,Single CT,Setting,Basis
Pear 7 × 4.5,2,1,0.5,Prong,"Estimated diamond size-based, 0.50 CT each"
Round 3,2,0.2,0.1,Prong,Estimated 0.10 CT each
TOTAL,,1.2,0.6,,
Color / Clarity,DE / VVS/VS (requested white diamond specification),,,,
METAL WEIGHT,,,,,
Weight basis,CAD assumed pair. Backs not shown; assume excluded for provisional totals.,,,,
Estimated back reference,"14KT 0.15 GM each; 9KT 0.13, 18KT 0.18, Platinum 0.23 GM each.",,,,
Conversion basis,9KT / 14KT / 18KT / Platinum factors: 0.86 / 1 / 1.195 / 1.56; estimates only.,,,,
STONE SIZE 8.45 × 5.3 / 8.26 × 5.34 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,3.14,0.13,1.57,3.14,3.4
14KT GOLD,3.65,0.15,1.83,3.65,3.95
18KT GOLD,4.36,0.18,2.18,4.36,4.72
PLATINUM,5.69,0.23,2.85,5.69,6.15
PRODUCT DESCRIPTION,,,,,
Description,"Discover the timeless elegance of these yellow pear and white three-stone drop earrings, featuring a refined prong that highlights the beauty of each stone. A sophisticated choice for everyday styling, celebrations and meaningful gifts.",,,,
VERIFICATION NOTES,,,,,
CAD / assumptions,2.12 CT interpreted as combined yellow pear weight; CAD placement is ambiguous. Related code ER-1PE-60. Stone identity and origin are not certified by the render. Pair and back inclusion assumptions require confirmation before publication.,,,,
GER-65 | JEWELLERY PRODUCT LISTING,,,,,
PRODUCT DETAILS,,,,,
Product Name,Round Three-Prong Martini Solitaire Stud Earrings,,,,
Product Code,GER-65,,,,
Product Type,Earrings – pair,,,,
Product Style,Solitaire stud,,,,
Setting Type,Three-prong martini,,,,
Metal Color,Yellow gold (as shown),,,,
Earring Back Type,Butterfly push back,,,,
Finish,High polish (visual inference),,,,
CENTER STONE DETAILS,,,,,
Stone Shape,Round,,,,
Setting,Three-prong martini,,,,
Color,White (DE requested),,,,
Clarity,VVS/VS requested; not CAD-certified,,,,
Stone size (MM),Qty single,Qty pair,Pair weight,Single weight,Basis
6.4,1,2,2,1,CAD pair total / single average
ACCENT STONES,,,,,
Total weight – single,0.00 CT,,,,
Total weight – pair,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT,,,,,
Weight basis,CAD assumed pair. Backs shown; assume included to avoid double counting.,,,,
Estimated back reference,"14KT 0.15 GM each; 9KT 0.13, 18KT 0.18, Platinum 0.23 GM each.",,,,
Conversion basis,9KT / 14KT / 18KT / Platinum factors: 0.86 / 1 / 1.195 / 1.56; estimates only.,,,,
STONE SIZE 6.4 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.57,0.13,0.66,1.31,1.57
14KT GOLD,1.83,0.15,0.77,1.53,1.83
18KT GOLD,2.19,0.18,0.92,1.83,2.19
PLATINUM,2.85,0.23,1.2,2.39,2.85
PRODUCT DESCRIPTION,,,,,
Description,"Discover the timeless elegance of these round three-prong martini solitaire stud earrings, featuring a refined three-prong martini that highlights the beauty of each stone. A sophisticated choice for everyday styling, celebrations and meaningful gifts.",,,,
VERIFICATION NOTES,,,,,
CAD / assumptions,14KT CAD weight 2.09 GM; finished weight 1.83 GM used for listing calculations. Stone identity and origin are not certified by the render. Pair and back inclusion assumptions require confirmation before publication.,,,,
GER-PE-67 | JEWELLERY PRODUCT LISTING,,,,,
PRODUCT DETAILS,,,,,
Product Name,Pear Bezel Solitaire Stud Earrings,,,,
Product Code,GER-PE-67,,,,
Product Type,Earrings – pair,,,,
Product Style,Solitaire stud,,,,
Setting Type,Full bezel,,,,
Metal Color,Yellow gold (as shown),,,,
Earring Back Type,Butterfly push back,,,,
Finish,High polish (visual inference),,,,
CENTER STONE DETAILS,,,,,
Stone Shape,Pear,,,,
Setting,Full bezel,,,,
Color,White (DE requested),,,,
Clarity,VVS/VS requested; not CAD-certified,,,,
Stone size (MM),Qty single,Qty pair,Pair weight,Single weight,Basis
8.65 × 5.55,1,2,2.04,1.02,CAD pair total / single average
ACCENT STONES,,,,,
Total weight – single,0.00 CT,,,,
Total weight – pair,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT,,,,,
Weight basis,CAD assumed pair. Backs shown; assume included to avoid double counting.,,,,
Estimated back reference,"14KT 0.15 GM each; 9KT 0.13, 18KT 0.18, Platinum 0.23 GM each.",,,,
Conversion basis,9KT / 14KT / 18KT / Platinum factors: 0.86 / 1 / 1.195 / 1.56; estimates only.,,,,
STONE SIZE 8.65 × 5.55 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.98,0.13,0.86,1.72,1.98
14KT GOLD,2.3,0.15,1,2,2.3
18KT GOLD,2.75,0.18,1.2,2.39,2.75
PLATINUM,3.59,0.23,1.57,3.13,3.59
PRODUCT DESCRIPTION,,,,,
Description,"Discover the timeless elegance of these pear bezel solitaire stud earrings, featuring a refined full bezel that highlights the beauty of each stone. A sophisticated choice for everyday styling, celebrations and meaningful gifts.",,,,
VERIFICATION NOTES,,,,,
CAD / assumptions, Stone identity and origin are not certified by the render. Pair and back inclusion assumptions require confirmation before publication.,,,,
PJE 53 | JEWELLERY PRODUCT LISTING,,,,,
PRODUCT DETAILS,,,,,
Product Name,Round Stepped Bezel Solitaire Stud Earrings,,,,
Product Code,PJE 53,,,,
Product Type,Earrings – pair,,,,
Product Style,Solitaire stud,,,,
Setting Type,Stepped bezel,,,,
Metal Color,Yellow gold (as shown),,,,
Earring Back Type,Butterfly push back,,,,
Finish,High polish (visual inference),,,,
CENTER STONE DETAILS,,,,,
Stone Shape,Round,,,,
Setting,Stepped bezel,,,,
Color,White (DE requested),,,,
Clarity,VVS/VS requested; not CAD-certified,,,,
Stone size (MM),Qty single,Qty pair,Pair weight,Single weight,Basis
2.5,1,2,0.1,0.05,CAD pair total / single average
3,1,2,0.2,0.1,CAD pair total / single average
3.3,1,2,0.3,0.15,CAD pair total / single average
3.7,1,2,0.4,0.2,CAD pair total / single average
4,1,2,0.5,0.25,CAD pair total / single average
4.5,1,2,0.7,0.35,CAD pair total / single average
5,1,2,1,0.5,CAD pair total / single average
ACCENT STONES,,,,,
Total weight – single,0.00 CT,,,,
Total weight – pair,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT,,,,,
Weight basis,CAD assumed pair. Backs shown; assume included to avoid double counting.,,,,
Estimated back reference,"14KT 0.15 GM each; 9KT 0.13, 18KT 0.18, Platinum 0.23 GM each.",,,,
Conversion basis,9KT / 14KT / 18KT / Platinum factors: 0.86 / 1 / 1.195 / 1.56; estimates only.,,,,
STONE SIZE 2.5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.5,0.13,0.12,0.24,0.5
14KT GOLD,0.58,0.15,0.14,0.28,0.58
18KT GOLD,0.7,0.18,0.17,0.34,0.7
PLATINUM,0.91,0.23,0.23,0.45,0.91
STONE SIZE 3 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.8,0.13,0.27,0.54,0.8
14KT GOLD,0.93,0.15,0.32,0.63,0.93
18KT GOLD,1.11,0.18,0.38,0.75,1.11
PLATINUM,1.45,0.23,0.5,0.99,1.45
STONE SIZE 3.3 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.88,0.13,0.31,0.62,0.88
14KT GOLD,1.02,0.15,0.36,0.72,1.02
18KT GOLD,1.22,0.18,0.43,0.86,1.22
PLATINUM,1.6,0.23,0.57,1.14,1.6
STONE SIZE 3.7 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.28,0.13,0.51,1.02,1.28
14KT GOLD,1.49,0.15,0.6,1.19,1.49
18KT GOLD,1.78,0.18,0.71,1.42,1.78
PLATINUM,2.32,0.23,0.93,1.86,2.32
STONE SIZE 4 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.4,0.13,0.57,1.14,1.4
14KT GOLD,1.63,0.15,0.67,1.33,1.63
18KT GOLD,1.95,0.18,0.8,1.59,1.95
PLATINUM,2.54,0.23,1.04,2.08,2.54
STONE SIZE 4.5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,2,0.13,0.87,1.74,2
14KT GOLD,2.33,0.15,1.02,2.03,2.33
18KT GOLD,2.78,0.18,1.21,2.42,2.78
PLATINUM,3.63,0.23,1.59,3.17,3.63
STONE SIZE 5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,2.3,0.13,1.02,2.04,2.3
14KT GOLD,2.67,0.15,1.19,2.37,2.67
18KT GOLD,3.2,0.18,1.42,2.84,3.2
PLATINUM,4.17,0.23,1.86,3.71,4.17
PRODUCT DESCRIPTION,,,,,
Description,"Discover the timeless elegance of these round stepped bezel solitaire stud earrings, featuring a refined stepped bezel that highlights the beauty of each stone. A sophisticated choice for everyday styling, celebrations and meaningful gifts.",,,,
VERIFICATION NOTES,,,,,
CAD / assumptions, Stone identity and origin are not certified by the render. Pair and back inclusion assumptions require confirmation before publication.,,,,
PJE 54 | JEWELLERY PRODUCT LISTING,,,,,
PRODUCT DETAILS,,,,,
Product Name,Round Four-Prong Solitaire Stud Earrings,,,,
Product Code,PJE 54,,,,
Product Type,Earrings – pair,,,,
Product Style,Solitaire stud,,,,
Setting Type,Four-prong,,,,
Metal Color,Yellow gold (as shown),,,,
Earring Back Type,Butterfly push back,,,,
Finish,High polish (visual inference),,,,
CENTER STONE DETAILS,,,,,
Stone Shape,Round,,,,
Setting,Four-prong,,,,
Color,White (DE requested),,,,
Clarity,VVS/VS requested; not CAD-certified,,,,
Stone size (MM),Qty single,Qty pair,Pair weight,Single weight,Basis
3,1,2,0.2,0.1,CAD pair total / single average
3.5,1,2,0.3,0.15,CAD pair total / single average
4,1,2,0.5,0.25,CAD pair total / single average
4.5,1,2,0.7,0.35,CAD pair total / single average
5,1,2,1,0.5,CAD pair total / single average
5.8,1,2,1.5,0.75,CAD pair total / single average
6.4,1,2,2,1,CAD pair total / single average
6.9,1,2,2.5,1.25,CAD pair total / single average
7,1,2,3,1.5,CAD pair total / single average
7.4,1,2,3.5,1.75,CAD pair total / single average
7.7,1,2,4,2,CAD pair total / single average
ACCENT STONES,,,,,
Total weight – single,0.00 CT,,,,
Total weight – pair,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT,,,,,
Weight basis,CAD assumed pair. Backs shown; assume included to avoid double counting.,,,,
Estimated back reference,"14KT 0.15 GM each; 9KT 0.13, 18KT 0.18, Platinum 0.23 GM each.",,,,
Conversion basis,9KT / 14KT / 18KT / Platinum factors: 0.86 / 1 / 1.195 / 1.56; estimates only.,,,,
STONE SIZE 3 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.37,0.13,0.06,0.11,0.37
14KT GOLD,0.43,0.15,0.07,0.13,0.43
18KT GOLD,0.51,0.18,0.08,0.15,0.51
PLATINUM,0.67,0.23,0.11,0.21,0.67
STONE SIZE 3.5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.45,0.13,0.1,0.19,0.45
14KT GOLD,0.52,0.15,0.11,0.22,0.52
18KT GOLD,0.63,0.18,0.14,0.27,0.63
PLATINUM,0.82,0.23,0.18,0.36,0.82
STONE SIZE 4 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.85,0.13,0.3,0.59,0.85
14KT GOLD,0.99,0.15,0.35,0.69,0.99
18KT GOLD,1.18,0.18,0.41,0.82,1.18
PLATINUM,1.54,0.23,0.54,1.08,1.54
STONE SIZE 4.5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.95,0.13,0.35,0.69,0.95
14KT GOLD,1.1,0.15,0.4,0.8,1.1
18KT GOLD,1.32,0.18,0.48,0.96,1.32
PLATINUM,1.72,0.23,0.63,1.26,1.72
STONE SIZE 5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.2,0.13,0.47,0.94,1.2
14KT GOLD,1.4,0.15,0.55,1.1,1.4
18KT GOLD,1.67,0.18,0.66,1.31,1.67
PLATINUM,2.18,0.23,0.86,1.72,2.18
STONE SIZE 5.8 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,2.5,0.13,1.12,2.24,2.5
14KT GOLD,2.91,0.15,1.31,2.61,2.91
18KT GOLD,3.48,0.18,1.56,3.12,3.48
PLATINUM,4.54,0.23,2.04,4.08,4.54
STONE SIZE 6.4 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,2.8,0.13,1.27,2.54,2.8
14KT GOLD,3.26,0.15,1.48,2.96,3.26
18KT GOLD,3.89,0.18,1.77,3.53,3.89
PLATINUM,5.08,0.23,2.31,4.62,5.08
STONE SIZE 6.9 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,3.2,0.13,1.47,2.94,3.2
14KT GOLD,3.72,0.15,1.71,3.42,3.72
18KT GOLD,4.45,0.18,2.05,4.09,4.45
PLATINUM,5.81,0.23,2.68,5.35,5.81
STONE SIZE 7 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,4,0.13,1.87,3.74,4
14KT GOLD,4.65,0.15,2.18,4.35,4.65
18KT GOLD,5.56,0.18,2.6,5.2,5.56
PLATINUM,7.26,0.23,3.4,6.8,7.26
STONE SIZE 7.4 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,4.2,0.13,1.97,3.94,4.2
14KT GOLD,4.88,0.15,2.29,4.58,4.88
18KT GOLD,5.84,0.18,2.74,5.48,5.84
PLATINUM,7.62,0.23,3.58,7.16,7.62
STONE SIZE 7.7 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.46,0.13,0.1,0.2,0.46
14KT GOLD,0.53,0.15,0.12,0.23,0.53
18KT GOLD,0.64,0.18,0.14,0.28,0.64
PLATINUM,0.83,0.23,0.19,0.37,0.83
PRODUCT DESCRIPTION,,,,,
Description,"Discover the timeless elegance of these round four-prong solitaire stud earrings, featuring a refined four-prong that highlights the beauty of each stone. A sophisticated choice for everyday styling, celebrations and meaningful gifts.",,,,
VERIFICATION NOTES,,,,,
CAD / assumptions,7.70 MM / 4.00 CT row has unusually low CAD metal weights; preserved exactly. Verify before publishing. Stone identity and origin are not certified by the render. Pair and back inclusion assumptions require confirmation before publication.,,,,
PJE 58 | JEWELLERY PRODUCT LISTING,,,,,
PRODUCT DETAILS,,,,,
Product Name,Asscher Four-Prong Solitaire Stud Earrings,,,,
Product Code,PJE 58,,,,
Product Type,Earrings – pair,,,,
Product Style,Solitaire stud,,,,
Setting Type,Four-prong basket,,,,
Metal Color,Yellow gold (as shown),,,,
Earring Back Type,Butterfly push back,,,,
Finish,High polish (visual inference),,,,
CENTER STONE DETAILS,,,,,
Stone Shape,Asscher,,,,
Setting,Four-prong basket,,,,
Color,White (DE requested),,,,
Clarity,VVS/VS requested; not CAD-certified,,,,
Stone size (MM),Qty single,Qty pair,Pair weight,Single weight,Basis
4.5,1,2,1,0.5,CAD pair total / single average
5,1,2,1.5,0.75,CAD pair total / single average
5.6,1,2,2,1,CAD pair total / single average
6,1,2,3,1.5,CAD pair total / single average
6.4,1,2,4,2,CAD pair total / single average
7.5,1,2,5,2.5,CAD pair total / single average
ACCENT STONES,,,,,
Total weight – single,0.00 CT,,,,
Total weight – pair,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT,,,,,
Weight basis,CAD assumed pair. Backs shown; assume included to avoid double counting.,,,,
Estimated back reference,"14KT 0.15 GM each; 9KT 0.13, 18KT 0.18, Platinum 0.23 GM each.",,,,
Conversion basis,9KT / 14KT / 18KT / Platinum factors: 0.86 / 1 / 1.195 / 1.56; estimates only.,,,,
STONE SIZE 4.5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.53,0.13,0.64,1.27,1.53
14KT GOLD,1.78,0.15,0.74,1.48,1.78
18KT GOLD,2.13,0.18,0.89,1.77,2.13
PLATINUM,2.78,0.23,1.16,2.32,2.78
STONE SIZE 5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.78,0.13,0.76,1.52,1.78
14KT GOLD,2.07,0.15,0.89,1.77,2.07
18KT GOLD,2.48,0.18,1.06,2.12,2.48
PLATINUM,3.23,0.23,1.39,2.77,3.23
STONE SIZE 5.6 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,2.25,0.13,1,1.99,2.25
14KT GOLD,2.62,0.15,1.16,2.32,2.62
18KT GOLD,3.13,0.18,1.39,2.77,3.13
PLATINUM,4.08,0.23,1.81,3.62,4.08
STONE SIZE 6 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,2.8,0.13,1.27,2.54,2.8
14KT GOLD,3.26,0.15,1.48,2.96,3.26
18KT GOLD,3.89,0.18,1.77,3.53,3.89
PLATINUM,5.08,0.23,2.31,4.62,5.08
STONE SIZE 6.4 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,3.2,0.13,1.47,2.94,3.2
14KT GOLD,3.72,0.15,1.71,3.42,3.72
18KT GOLD,4.45,0.18,2.05,4.09,4.45
PLATINUM,5.81,0.23,2.68,5.35,5.81
STONE SIZE 7.5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,4.4,0.13,2.07,4.14,4.4
14KT GOLD,5.12,0.15,2.41,4.82,5.12
18KT GOLD,6.12,0.18,2.88,5.76,6.12
PLATINUM,7.99,0.23,3.77,7.53,7.99
PRODUCT DESCRIPTION,,,,,
Description,"Discover the timeless elegance of these asscher four-prong solitaire stud earrings, featuring a refined four-prong basket that highlights the beauty of each stone. A sophisticated choice for everyday styling, celebrations and meaningful gifts.",,,,
VERIFICATION NOTES,,,,,
CAD / assumptions, Stone identity and origin are not certified by the render. Pair and back inclusion assumptions require confirmation before publication.,,,,
PJE 93 | JEWELLERY PRODUCT LISTING,,,,,
PRODUCT DETAILS,,,,,
Product Name,Round Four-Prong Basket Solitaire Stud Earrings,,,,
Product Code,PJE 93,,,,
Product Type,Earrings – pair,,,,
Product Style,Solitaire stud,,,,
Setting Type,Four-prong basket,,,,
Metal Color,Yellow gold (as shown),,,,
Earring Back Type,Butterfly push back,,,,
Finish,High polish (visual inference),,,,
CENTER STONE DETAILS,,,,,
Stone Shape,Round,,,,
Setting,Four-prong basket,,,,
Color,White (DE requested),,,,
Clarity,VVS/VS requested; not CAD-certified,,,,
Stone size (MM),Qty single,Qty pair,Pair weight,Single weight,Basis
2.5,1,2,0.14,0.07,CAD pair total / single average
3,1,2,0.22,0.11,CAD pair total / single average
3.5,1,2,0.34,0.17,CAD pair total / single average
4,1,2,0.5,0.25,CAD pair total / single average
5,1,2,1,0.5,CAD pair total / single average
6,1,2,1.68,0.84,CAD pair total / single average
7,1,2,2.6,1.3,CAD pair total / single average
8,1,2,4,2,CAD pair total / single average
9,1,2,5.5,2.75,CAD pair total / single average
10,1,2,7.74,3.87,CAD pair total / single average
11,1,2,10,5,CAD pair total / single average
12,1,2,13.68,6.84,CAD pair total / single average
13,1,2,17.02,8.51,CAD pair total / single average
ACCENT STONES,,,,,
Total weight – single,0.00 CT,,,,
Total weight – pair,0.00 CT,,,,
Setting,Not Applicable,,,,
Color,Not Applicable,,,,
Clarity,Not Applicable,,,,
METAL WEIGHT,,,,,
Weight basis,CAD assumed pair. Backs shown; assume included to avoid double counting.,,,,
Estimated back reference,"14KT 0.15 GM each; 9KT 0.13, 18KT 0.18, Platinum 0.23 GM each.",,,,
Conversion basis,9KT / 14KT / 18KT / Platinum factors: 0.86 / 1 / 1.195 / 1.56; estimates only.,,,,
STONE SIZE 2.5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.44,0.13,0.09,0.18,0.44
14KT GOLD,0.51,0.15,0.11,0.21,0.51
18KT GOLD,0.61,0.18,0.13,0.25,0.61
PLATINUM,0.8,0.23,0.17,0.34,0.8
STONE SIZE 3 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.64,0.13,0.19,0.38,0.64
14KT GOLD,0.74,0.15,0.22,0.44,0.74
18KT GOLD,0.89,0.18,0.27,0.53,0.89
PLATINUM,1.16,0.23,0.35,0.7,1.16
STONE SIZE 3.5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,0.96,0.13,0.35,0.7,0.96
14KT GOLD,1.12,0.15,0.41,0.82,1.12
18KT GOLD,1.34,0.18,0.49,0.98,1.34
PLATINUM,1.74,0.23,0.64,1.28,1.74
STONE SIZE 4 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.08,0.13,0.41,0.82,1.08
14KT GOLD,1.26,0.15,0.48,0.96,1.26
18KT GOLD,1.5,0.18,0.57,1.14,1.5
PLATINUM,1.96,0.23,0.75,1.5,1.96
STONE SIZE 5 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,1.6,0.13,0.67,1.34,1.6
14KT GOLD,1.86,0.15,0.78,1.56,1.86
18KT GOLD,2.23,0.18,0.94,1.87,2.23
PLATINUM,2.9,0.23,1.22,2.44,2.9
STONE SIZE 6 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,2.8,0.13,1.27,2.54,2.8
14KT GOLD,3.26,0.15,1.48,2.96,3.26
18KT GOLD,3.89,0.18,1.77,3.53,3.89
PLATINUM,5.08,0.23,2.31,4.62,5.08
STONE SIZE 7 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,3.6,0.13,1.67,3.34,3.6
14KT GOLD,4.19,0.15,1.95,3.89,4.19
18KT GOLD,5.01,0.18,2.33,4.65,5.01
PLATINUM,6.53,0.23,3.04,6.07,6.53
STONE SIZE 8 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,4.8,0.13,2.27,4.54,4.8
14KT GOLD,5.58,0.15,2.64,5.28,5.58
18KT GOLD,6.68,0.18,3.16,6.32,6.68
PLATINUM,8.71,0.23,4.13,8.25,8.71
STONE SIZE 9 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,6.2,0.13,2.97,5.94,6.2
14KT GOLD,7.21,0.15,3.46,6.91,7.21
18KT GOLD,8.62,0.18,4.13,8.26,8.62
PLATINUM,11.25,0.23,5.4,10.79,11.25
STONE SIZE 10 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,7.8,0.13,3.77,7.54,7.8
14KT GOLD,9.07,0.15,4.39,8.77,9.07
18KT GOLD,10.85,0.18,5.25,10.49,10.85
PLATINUM,14.16,0.23,6.85,13.7,14.16
STONE SIZE 11 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,9.4,0.13,4.57,9.14,9.4
14KT GOLD,10.93,0.15,5.32,10.63,10.93
18KT GOLD,13.08,0.18,6.36,12.72,13.08
PLATINUM,17.06,0.23,8.3,16.6,17.06
STONE SIZE 12 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,12.4,0.13,6.07,12.14,12.4
14KT GOLD,14.42,0.15,7.06,14.12,14.42
18KT GOLD,17.25,0.18,8.45,16.89,17.25
PLATINUM,22.51,0.23,11.03,22.05,22.51
STONE SIZE 13 MM | METAL WEIGHTS,,,,,
Metal,CAD pair / est.,Back single (est.),Single without back,Pair without back,Total pair with backs
9KT GOLD,15,0.13,7.37,14.74,15
14KT GOLD,17.44,0.15,8.57,17.14,17.44
18KT GOLD,20.87,0.18,10.26,20.51,20.87
PLATINUM,27.23,0.23,13.39,26.77,27.23
PRODUCT DESCRIPTION,,,,,
Description,"Discover the timeless elegance of these round four-prong basket solitaire stud earrings, featuring a refined four-prong basket that highlights the beauty of each stone. A sophisticated choice for everyday styling, celebrations and meaningful gifts.",,,,
VERIFICATION NOTES,,,,,
CAD / assumptions, Stone identity and origin are not certified by the render. Pair and back inclusion assumptions require confirmation before publication.,,,,`;

const CODE_TO_SLUG = {
  'GER-65': 'ger-65',
  'PJE 53': 'pje-53-round',
  'PJE 54': 'pje-54-round',
  'PJE 58': 'pje-58-asscher',
  'PJE 93': 'pje-93-emerald',
};

const DUMMY_EARRING_IMAGES = [
  '/assets/dummy-data/earring8.webp',
  '/assets/dummy-data/earring9.webp',
  '/assets/dummy-data/earring10.webp',
  '/assets/dummy-data/earring1.webp',
  '/assets/dummy-data/earring2.webp',
];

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

function makeSlug(rawCode) {
  return String(rawCode || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function inferStoneShape(name) {
  const s = String(name || '').toLowerCase();
  if (s.includes('asscher')) return 'Asscher';
  if (s.includes('heart')) return 'Heart';
  if (s.includes('marquise')) return 'Marquise';
  if (s.includes('pear')) return 'Pear';
  if (s.includes('emerald')) return 'Emerald';
  if (s.includes('oval')) return 'Oval';
  if (s.includes('princess')) return 'Princess';
  if (s.includes('cushion')) return 'Cushion';
  if (s.includes('radiant')) return 'Radiant';
  return 'Round';
}

function cleanValue(key, val) {
  let v = String(val || '').trim();
  if (key === 'Metal Color') {
    v = v.replace(/\s*\(as shown\)\s*/i, '').trim();
    if (v.toLowerCase() === 'yellow gold') v = 'Yellow Gold';
  }
  if (key === 'Finish') {
    v = v.replace(/\s*\(visual inference\)\s*/i, '').trim();
    if (v.toLowerCase() === 'high polish') v = 'High Polish';
  }
  if (key === 'Earring Back Type') {
    v = v.replace(/;\s*not visible/i, '').trim();
  }
  return v;
}

function parseSingleStoneEarringCsv(csv) {
  const lines = csv.split(/\r?\n/);
  const items = [];
  let current = null;
  let activeSection = null;

  for (let i = 0; i < lines.length; i++) {
    const cols = splitCsvRow(lines[i]);
    const c0 = cols[0] || '';
    const c1 = cols[1] || '';

    if (!c0 && !c1) continue;

    if (c0.includes('| JEWELLERY PRODUCT LISTING')) {
      current = {
        banner: c0,
        productInformation: {},
        accentStones: {},
      };
      items.push(current);
      activeSection = null;
      continue;
    }

    if (!current) continue;

    const upper0 = c0.toUpperCase();
    if (!c1 && cols.slice(1).every((x) => !x)) {
      if (upper0 === 'PRODUCT DETAILS') {
        activeSection = 'PRODUCT_DETAILS';
      } else if (upper0 === 'ACCENT STONES') {
        activeSection = 'ACCENT_STONES';
      } else if (
        upper0 === 'CENTER STONE DETAILS' ||
        upper0 === 'METAL WEIGHT' ||
        upper0.includes('METAL WEIGHTS') ||
        upper0 === 'PRODUCT DESCRIPTION' ||
        upper0 === 'VERIFICATION NOTES'
      ) {
        activeSection = 'SKIP';
      }
      continue;
    }

    if (activeSection === 'PRODUCT_DETAILS' && c0 && c1) {
      current.productInformation[c0] = cleanValue(c0, c1);
    } else if (activeSection === 'ACCENT_STONES') {
      if (upper0 === 'TOTAL') {
        const pairCt = cols[2] || '';
        const num = Number(pairCt);
        current.accentStones['Total Weight'] = !Number.isNaN(num)
          ? `Approx. ${Number(num.toFixed(3))} CT (pair)`
          : pairCt;
      } else if (upper0 === 'TOTAL WEIGHT – PAIR' && c1) {
        current.accentStones['Total Weight'] = c1;
      } else if (upper0 === 'SHAPE / SIZE (MM)') {
        // table header - skip
      } else if (cols[4] && cols[5] && upper0 !== 'SETTING') {
        // stone breakdown row like Pear 7 x 4.5,2,2.14,1.07,Prong,Estimated...
        if (!current.accentStones['Setting']) {
          current.accentStones['Setting'] = cols[4];
        }
      } else if (upper0 === 'SETTING' && c1) {
        current.accentStones['Setting'] = c1;
      } else if (upper0 === 'COLOR / CLARITY' && c1) {
        const parts = c1.split('/').map((s) => s.trim());
        current.accentStones['Color'] = parts[0] || 'DE';
        const clarityRaw = (parts[1] || 'VVS/VS').replace(/\s*\([^)]*\)\s*/g, '').trim();
        current.accentStones['Clarity'] = parts.length > 2 ? `${parts[1]}/${clarityRaw}` : clarityRaw;
      } else if (upper0 === 'COLOR' && c1) {
        current.accentStones['Color'] = c1;
      } else if (upper0 === 'CLARITY' && c1) {
        current.accentStones['Clarity'] = c1;
      }
    }
  }

  return items;
}

async function main() {
  const parsedItems = parseSingleStoneEarringCsv(RAW_SINGLE_STONE_CSV);
  console.log(`Parsed ${parsedItems.length} single-stone-earring items from sheet.`);

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  let nextJsonId = Math.max(0, ...productsJson.map((p) => Number(p.id) || 0)) + 1;

  const singleStoneCat = await withDbRetry(() =>
    prisma.category.findUnique({ where: { slug: 'single-stone-earring' } })
  );
  if (!singleStoneCat) {
    throw new Error('Category "single-stone-earring" not found in PostgreSQL.');
  }

  let updatedCount = 0;
  let createdCount = 0;
  let dummyCounter = 0;

  for (const item of parsedItems) {
    const prodCode = item.productInformation['Product Code'];
    const displayName = item.productInformation['Product Name'] || prodCode;
    const slug = CODE_TO_SLUG[prodCode] || makeSlug(prodCode);

    // Fix Color / Clarity split for "DE / VVS/VS (requested...)" where VVS/VS itself contains /
    if (item.accentStones['Clarity'] && item.accentStones['Clarity'].includes('VVS')) {
      item.accentStones['Clarity'] = 'VVS/VS';
    }

    const productDetails = {
      productInformation: item.productInformation,
      accentStones: item.accentStones,
    };

    const idx = productsJson.findIndex((p) => p.slug === slug);
    let record;

    if (idx === -1) {
      const i = dummyCounter++;
      const img1 = DUMMY_EARRING_IMAGES[i % DUMMY_EARRING_IMAGES.length];
      const img2 = DUMMY_EARRING_IMAGES[(i + 1) % DUMMY_EARRING_IMAGES.length];
      const img3 = DUMMY_EARRING_IMAGES[(i + 2) % DUMMY_EARRING_IMAGES.length];
      const stoneShape = inferStoneShape(displayName);

      record = {
        id: nextJsonId++,
        name: displayName,
        slug,
        category: 'earrings',
        subCategory: 'single-stone-earring',
        isBestseller: false,
        isFeatured: false,
        price: 0,
        comparePrice: null,
        description: '',
        shortDescription: '',
        material: '',
        metal: '',
        brand: 'Parvati Jewels',
        rating: 0,
        reviewCount: 0,
        size: '',
        stock: 20,
        image: img1,
        additionalImages: [img2, img3],
        specifications: {
          stone_shape: stoneShape,
          productInformation: item.productInformation,
          accentStones: item.accentStones,
          productDetails,
        },
        productDetails,
        sku: prodCode,
      };
      productsJson.push(record);
      createdCount++;
      console.log(`Created NEW single-stone-earring "${slug}" (${prodCode}) -> "${displayName}" (dummy img: ${img1})`);
    } else {
      const existing = productsJson[idx];
      const stoneShape = existing.specifications?.stone_shape || inferStoneShape(displayName);
      record = {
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
      updatedCount++;
      console.log(`Updated "${slug}" (${prodCode}) -> "${displayName}"`);
    }

    let dbProduct = await withDbRetry(() =>
      prisma.product.findUnique({
        where: { slug },
        include: { images: true },
      })
    );

    if (!dbProduct) {
      dbProduct = await withDbRetry(() =>
        prisma.product.create({
          data: {
            categoryId: singleStoneCat.id,
            name: record.name,
            slug: record.slug,
            brand: 'Parvati Jewels',
            isBestseller: false,
            isFeatured: false,
            status: true,
          },
          include: { images: true },
        })
      );

      await withDbRetry(() =>
        prisma.productImage.create({
          data: {
            productId: dbProduct.id,
            imageUrl: record.image,
            isPrimary: true,
            sortOrder: 1,
            altText: record.name,
          },
        })
      );
      for (let k = 0; k < (record.additionalImages || []).length; k++) {
        await withDbRetry(() =>
          prisma.productImage.create({
            data: {
              productId: dbProduct.id,
              imageUrl: record.additionalImages[k],
              isPrimary: false,
              sortOrder: k + 2,
              altText: `${record.name} - ${k + 2}`,
            },
          })
        );
      }
    } else {
      await withDbRetry(() =>
        prisma.product.update({
          where: { id: dbProduct.id },
          data: { name: record.name },
        })
      );
    }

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
  }

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(productsJson, null, 2)}\n`, 'utf8');
  console.log(`Saved ${PRODUCTS_JSON_PATH}. Updated: ${updatedCount}, Newly created: ${createdCount}`);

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

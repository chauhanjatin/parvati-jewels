const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');

const RAW_HALO_EARRING_CSV = `GER-1ECU-55 – Blue Elongated Cushion Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,GER-1ECU-55,,,
Product Name,Blue Elongated Cushion Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Elongated Cushion,,,
Stone Color,Blue,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
7.45x5,2,0.24,,
,,,,
Side stone details: Round white 1.1 mm (40 pcs),,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.45x5,3.01,3.5,4.18,5.46
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.45x5,1.51,1.75,2.09,2.73
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.45x5,3.27,3.8,4.54,5.92
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Blue Elongated Cushion Halo Stud Earrings with a polished yellow gold finish and elegant elongated cushion stones.,,,,
,,,,
NOTES,,,,
14KT supplied; other metals estimated; 2 center stones per pair; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
Estimated CT assumes diamond-equivalent density and typical cut proportions; actual gemstone weight may differ. Pair basis assumed.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.24 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
GER-1OV-61 – Blue Oval Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,GER-1OV-61,,,
Product Name,Blue Oval Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,White Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Oval,,,
Stone Color,Blue,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
7x5,1.46,0.28,,
,,,,
Side stone details: Round white 1.2 mm (36 pcs),,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7x5,2.67,3.1,3.7,4.84
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7x5,1.34,1.55,1.85,2.42
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7x5,2.93,3.4,4.06,5.3
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Blue Oval Halo Stud Earrings with a polished white gold finish and elegant oval stones.,,,,
,,,,
NOTES,,,,
14KT supplied; other metals estimated; 2 center stones per pair; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
Estimated CT assumes diamond-equivalent density and typical cut proportions; actual gemstone weight may differ. Pair basis assumed.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.28 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
GER-1RAD-56 – Yellow Radiant Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,GER-1RAD-56,,,
Product Name,Yellow Radiant Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Radiant,,,
Stone Color,Yellow,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
6.75x4.75,2.03,0.24,,
,,,,
Side stone details: Round white 1.1 mm (40 pcs),,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
6.75x4.75,3.01,3.5,4.18,5.46
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
6.75x4.75,1.51,1.75,2.09,2.73
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
6.75x4.75,3.27,3.8,4.54,5.92
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Yellow Radiant Halo Stud Earrings with a polished yellow gold finish and elegant radiant stones.,,,,
,,,,
NOTES,,,,
14KT supplied; other metals estimated; 2 center stones per pair; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
Estimated CT assumes diamond-equivalent density and typical cut proportions; actual gemstone weight may differ. Pair basis assumed.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.24 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
GER-1SH-38 – Shield Geometric Drop Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,GER-1SH-38,,,
Product Name,Shield Geometric Drop Earrings,,,
Product Type,Earrings,,,
Earring Style,Drop,,,
Setting Type,Prong / geometric frame,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Shield,,,
Stone Color,White,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
9.5x3.4 / 11.8x4.7,3.1,4.1,,
,,,,
Side stone details: Baguette: 4.5x1.6 (2); 3.1x1.6 (6); 4x1.6 (2); 3.8x2.8 (1); 5x2.1 (2); 3.75x2.1 (2); 3.5x2.1 (2); 4x2.1 (2); 5.75x2.1 (2),,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
9.5x3.4 / 11.8x4.7,10.58,12.3,14.7,19.19
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
9.5x3.4 / 11.8x4.7,5.29,6.15,7.35,9.6
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
9.5x3.4 / 11.8x4.7,10.84,12.6,15.06,19.65
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Shield Geometric Drop Earrings with a polished yellow gold finish and elegant shield stones.,,,,
,,,,
NOTES,,,,
14KT supplied; other metals estimated; finish weight 10.8 g; CAD counts basis unclear; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
Estimated CT assumes diamond-equivalent density and typical cut proportions; actual gemstone weight may differ. Pair basis assumed.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 4.10 CT (pair),,,
SETTING,Channel / prong; verify,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 55 – Round Floral Cluster Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 55,,,
Product Name,Round Floral Cluster Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong cluster,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Round,,,
Stone Color,White,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
1.30,0.14,N/A – cluster,,
1.70,0.32,N/A – cluster,,
2.10,0.56,N/A – cluster,,
2.40,0.84,N/A – cluster,,
2.65,1.05,N/A – cluster,,
2.90,1.4,N/A – cluster,,
3.10,1.68,N/A – cluster,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
1.30,0.48,0.56,0.67,0.87
1.70,1.14,1.33,1.59,2.07
2.10,1.96,2.28,2.73,3.56
2.40,2.51,2.92,3.49,4.56
2.65,3.27,3.8,4.55,5.94
2.90,3.98,4.63,5.54,7.22
3.10,3.98,4.63,5.54,7.22
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
1.30,0.24,0.28,0.34,0.44
1.70,0.57,0.67,0.8,1.03
2.10,0.98,1.14,1.37,1.78
2.40,1.25,1.46,1.75,2.28
2.65,1.64,1.9,2.28,2.97
2.90,1.99,2.32,2.77,3.61
3.10,1.99,2.32,2.77,3.61
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
1.30,0.74,0.86,1.03,1.33
1.70,1.4,1.63,1.95,2.53
2.10,2.22,2.58,3.09,4.02
2.40,2.77,3.22,3.85,5.02
2.65,3.53,4.1,4.91,6.4
2.90,4.24,4.93,5.9,7.68
3.10,4.24,4.93,5.9,7.68
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Round Floral Cluster Stud Earrings with a polished yellow gold finish and elegant round stones.,,,,
,,,,
NOTES,,,,
Source table; pair weight assumed; CT as supplied.; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,N/A – cluster; no separate accents,,,
SETTING,N/A – cluster,,,
COLOR,N/A – no separate accents,,,
CLARITY,N/A – no separate accents,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 61 – Round Swirl Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 61,,,
Product Name,Round Swirl Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Round,,,
Stone Color,White,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
5.00,1,1.31,,
5.80,1.5,1.31,,
6.40,2,1.9,,
7.40,3,2.98,,
8.20,4,3.75,,
,,,,
Side stone details: White accents; count not specified,,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.00,5.3,6.16,7.37,9.62
5.80,5.3,6.16,7.37,9.62
6.40,7.3,8.49,10.15,13.25
7.40,9.8,11.39,13.63,17.79
8.20,12.8,14.88,17.8,23.23
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.00,2.65,3.08,3.69,4.81
5.80,2.65,3.08,3.69,4.81
6.40,3.65,4.25,5.08,6.63
7.40,4.9,5.7,6.82,8.9
8.20,6.4,7.44,8.9,11.62
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.00,5.56,6.46,7.73,10.08
5.80,5.56,6.46,7.73,10.08
6.40,7.56,8.79,10.51,13.71
7.40,10.06,11.69,13.99,18.25
8.20,13.06,15.18,18.16,23.69
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Round Swirl Halo Stud Earrings with a polished yellow gold finish and elegant round stones.,,,,
,,,,
NOTES,,,,
Source table; pair weight assumed; CT as supplied.; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 1.31–3.75 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 62 – Emerald Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 62,,,
Product Name,Emerald Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Emerald,,,
Stone Color,White,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
5.5x3.8,1,0.34,,
6x4.2,1.5,0.48,,
7x5,2,0.65,,
7.8x5.8,3,1.1,,
8.5x6,4,1.1,,
,,,,
Side stone details: White accents; count not specified,,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.5x3.8,2,2.33,2.78,3.63
6x4.2,2.8,3.26,3.89,5.08
7x5,3.5,4.07,4.87,6.35
7.8x5.8,3.7,4.3,5.15,6.72
8.5x6,5,5.81,6.96,9.08
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.5x3.8,1,1.17,1.39,1.82
6x4.2,1.4,1.63,1.95,2.54
7x5,1.75,2.04,2.44,3.18
7.8x5.8,1.85,2.15,2.58,3.36
8.5x6,2.5,2.91,3.48,4.54
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.5x3.8,2.26,2.63,3.14,4.09
6x4.2,3.06,3.56,4.25,5.54
7x5,3.76,4.37,5.23,6.81
7.8x5.8,3.96,4.6,5.51,7.18
8.5x6,5.26,6.11,7.32,9.54
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Emerald Halo Stud Earrings with a polished yellow gold finish and elegant emerald stones.,,,,
,,,,
NOTES,,,,
Source table; pair weight assumed; CT as supplied.; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.34–1.10 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 75 – Emerald Art Deco Drop Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 75,,,
Product Name,Emerald Art Deco Drop Earrings,,,
Product Type,Earrings,,,
Earring Style,Drop,,,
Setting Type,Prong and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Emerald,,,
Stone Color,White,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
6x4.2,1.5,0.61,,
7x5,2,0.74,,
7.3x5.3,2.5,0.86,,
7.8x5.8,3,0.93,,
8.2x5.5,3.5,1.2,,
,,,,
Side stone details: White accents; count not specified,,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
6x4.2,6.8,7.91,9.46,12.34
7x5,7.1,8.25,9.88,12.89
7.3x5.3,7.3,8.49,10.15,13.25
7.8x5.8,7.6,8.84,10.57,13.79
8.2x5.5,8.1,9.42,11.27,14.7
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
6x4.2,3.4,3.96,4.73,6.17
7x5,3.55,4.13,4.94,6.45
7.3x5.3,3.65,4.25,5.08,6.63
7.8x5.8,3.8,4.42,5.29,6.9
8.2x5.5,4.05,4.71,5.64,7.35
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
6x4.2,7.06,8.21,9.82,12.8
7x5,7.36,8.55,10.24,13.35
7.3x5.3,7.56,8.79,10.51,13.71
7.8x5.8,7.86,9.14,10.93,14.25
8.2x5.5,8.36,9.72,11.63,15.16
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Emerald Art Deco Drop Earrings with a polished yellow gold finish and elegant emerald stones.,,,,
,,,,
NOTES,,,,
Source table; pair weight assumed; CT as supplied.; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.61–1.20 CT (pair),,,
SETTING,Channel / prong; verify,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 82 – Round Cushion Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 82,,,
Product Name,Round Cushion Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Round,,,
Stone Color,White,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
5.80,1.5,0.35,,
6.40,2,0.42,,
7.00,2.5,0.55,,
7.40,3,0.64,,
7.70,3.5,0.72,,
,,,,
Side stone details: White accents; count not specified,,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.80,3.1,3.6,4.31,5.63
6.40,3.26,3.79,4.53,5.92
7.00,3.47,4.03,4.83,6.3
7.40,3.56,4.14,4.95,6.46
7.70,3.76,4.37,5.23,6.82
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.80,1.55,1.8,2.15,2.82
6.40,1.63,1.9,2.27,2.96
7.00,1.74,2.02,2.42,3.15
7.40,1.78,2.07,2.48,3.23
7.70,1.88,2.19,2.62,3.41
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.80,3.36,3.9,4.67,6.09
6.40,3.52,4.09,4.89,6.38
7.00,3.73,4.33,5.19,6.76
7.40,3.82,4.44,5.31,6.92
7.70,4.02,4.67,5.59,7.28
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Round Cushion Halo Stud Earrings with a polished yellow gold finish and elegant round stones.,,,,
,,,,
NOTES,,,,
Source table; pair weight assumed; CT as supplied.; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.35–0.72 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 86 – Emerald Floral Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 86,,,
Product Name,Emerald Floral Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Emerald,,,
Stone Color,White,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
5.4x3.3,0.7,0.42,,
5.5x3.8,1,0.5,,
7x5,2,0.82,,
7.3x5.3,2.5,0.95,,
7.8x5.8,3,1.1,,
,,,,
Side stone details: White accents; count not specified,,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.4x3.3,2.9,3.37,4.03,5.26
5.5x3.8,3.4,3.95,4.73,6.17
7x5,5.7,6.63,7.93,10.35
7.3x5.3,6.3,7.32,8.76,11.43
7.8x5.8,7.36,8.56,10.24,13.36
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.4x3.3,1.45,1.69,2.02,2.63
5.5x3.8,1.7,1.98,2.37,3.09
7x5,2.85,3.32,3.97,5.18
7.3x5.3,3.15,3.66,4.38,5.72
7.8x5.8,3.68,4.28,5.12,6.68
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.4x3.3,3.16,3.67,4.39,5.72
5.5x3.8,3.66,4.25,5.09,6.63
7x5,5.96,6.93,8.29,10.81
7.3x5.3,6.56,7.62,9.12,11.89
7.8x5.8,7.62,8.86,10.6,13.82
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Emerald Floral Halo Stud Earrings with a polished yellow gold finish and elegant emerald stones.,,,,
,,,,
NOTES,,,,
Source table; pair weight assumed; CT as supplied.; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.42–1.10 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 89 – Pear Floral Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 89,,,
Product Name,Pear Floral Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Pear,,,
Stone Color,White,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
5.5x3.5,0.5,0.36,,
7x4.5,1,0.6,,
8x5,1.5,0.85,,
9x5.5,2,1.04,,
9.8x6.1,2.5,1.29,,
10.2x6.5,3,1.4,,
,,,,
Side stone details: White accents; count not specified,,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.5x3.5,2.5,2.91,3.48,4.54
7x4.5,4.21,4.89,5.86,7.64
8x5,5.55,6.45,7.72,10.07
9x5.5,7,8.14,9.74,12.71
9.8x6.1,8.25,9.59,11.48,14.97
10.2x6.5,8.9,10.35,12.38,16.15
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.5x3.5,1.25,1.46,1.74,2.27
7x4.5,2.11,2.44,2.93,3.82
8x5,2.78,3.23,3.86,5.04
9x5.5,3.5,4.07,4.87,6.36
9.8x6.1,4.13,4.8,5.74,7.49
10.2x6.5,4.45,5.18,6.19,8.07
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
5.5x3.5,2.76,3.21,3.84,5
7x4.5,4.47,5.19,6.22,8.1
8x5,5.81,6.75,8.08,10.53
9x5.5,7.26,8.44,10.1,13.17
9.8x6.1,8.51,9.89,11.84,15.43
10.2x6.5,9.16,10.65,12.74,16.61
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Pear Floral Halo Stud Earrings with a polished yellow gold finish and elegant pear stones.,,,,
,,,,
NOTES,,,,
Source table; pair weight assumed; CT as supplied.; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.36–1.40 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 1 – Aqua Blue Detachable Halo Jacket Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 1,,,
Product Name,Aqua Blue Detachable Halo Jacket Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Bezel and halo,,,
Metal Color,Yellow Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Round,,,
Stone Color,Aqua Blue,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
7.0,2.6,0.6,,
,,,,
Side stone details: Round dark blue 1.5 mm (40 pcs),,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.0,3.87,4.5,5.38,7.02
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.0,1.94,2.25,2.69,3.51
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.0,4.13,4.8,5.74,7.48
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Aqua Blue Detachable Halo Jacket Stud Earrings with a polished yellow gold finish and elegant round stones.,,,,
,,,,
NOTES,,,,
14KT supplied; other metals estimated; 2 center stones per pair; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
Estimated CT assumes diamond-equivalent density and typical cut proportions; actual gemstone weight may differ. Pair basis assumed.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.60 CT (pair),,,
SETTING,Halo setting; verify,,,
COLOR,Dark blue (DE not applicable),,,
CLARITY,Not confirmed,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,
PJE 2 – Aqua Blue Asscher Halo Stud Earrings,,,,
,,,,
PRODUCT DETAILS,,,,
Product Code,PJE 2,,,
Product Name,Aqua Blue Asscher Halo Stud Earrings,,,
Product Type,Earrings,,,
Earring Style,Stud,,,
Setting Type,Prong and halo,,,
Metal Color,White Gold,,,
Finish,High Polish,,,
Back Type,Butterfly Push Back (suggested if not shown),,,
Stone Shape,Asscher,,,
Stone Color,Aqua Blue,,,
,,,,
GEMSTONE DETAILS,,,,
Stone Size (mm),Approx. CT (pair*),Side CT,,
7.05x6.8x5.3 / 7.25x6.8x4.3,4.1,0.4,,
,,,,
Side stone details: Round white 1.3 mm (40 pcs),,,,
,,,,
"EARRING METAL WEIGHT (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.05x6.8x5.3 / 7.25x6.8x4.3,3.72,4.32,5.16,6.74
,,,,
"EARRING METAL WEIGHT (SINGLE PIECE, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.05x6.8x5.3 / 7.25x6.8x4.3,1.86,2.16,2.58,3.37
,,,,
EARRING BACK METAL WEIGHT (ESTIMATED),,,,
Metal,Single Back (gm),Pair Back (gm),,
9KT,0.13,0.26,,
14KT,0.15,0.3,,
18KT,0.18,0.36,,
Platinum,0.23,0.46,,
,,,,
"TOTAL METAL WEIGHT WITH BACK (PAIR, GM)",,,,
Stone Size (mm),9KT,14KT,18KT,Platinum
7.05x6.8x5.3 / 7.25x6.8x4.3,3.98,4.62,5.52,7.2
,,,,
Conditional total: add backs only if excluded from original weight. Confirm back inclusion before listing.,,,,
,,,,
PRODUCT DESCRIPTION,,,,
Aqua Blue Asscher Halo Stud Earrings with a polished white gold finish and elegant asscher stones.,,,,
,,,,
NOTES,,,,
14KT supplied; other metals estimated; 2 center stones per pair; gemstone identity requires confirmation. *Carat basis assumed where unclear.,,,,
,,,,
Estimated CT assumes diamond-equivalent density and typical cut proportions; actual gemstone weight may differ. Pair basis assumed.,,,,
,,,,
,,,,
ACCENT STONES DETAILS,,,,
TOTAL WEIGHT,Approx. 0.40 CT (pair),,,
SETTING,Prong Setting,,,
COLOR,DE,,,
CLARITY,VVS/VS,,,
"CT from existing side-stone table; color/clarity are requested specifications, not independently verified.",,,,`;

const CODE_TO_SLUG = {
  'GER-1ECU-55': 'ger-1ecu-55-dia',
  'GER-1OV-61': 'ger-1ov-61',
  'GER-1RAD-56': 'ger-1rad-56',
  'GER-1SH-38': 'ger-1sh-38',
  'PJE 55': 'pje-55-round',
  'PJE 61': 'pje-61-round',
  'PJE 62': 'pje-62-emerald',
  'PJE 75': 'pje-75-emerald',
  'PJE 82': 'pje-82-round',
  'PJE 86': 'pje-86-emerald',
  'PJE 89': 'pje-89-pear',
  'PJE 1': 'pje1',
  'PJE 2': 'pje2',
};

const VALID_STONE_SHAPES = new Set([
  'Round',
  'Marquise',
  'Princess',
  'Radiant',
  'Emerald',
  'Oval',
  'Asscher',
  'Pear',
  'Cushion',
  'Heart',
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

function normalizeAccentKey(k) {
  const clean = String(k || '').trim().toUpperCase();
  if (clean === 'TOTAL WEIGHT') return 'Total Weight';
  if (clean === 'SETTING') return 'Setting';
  if (clean === 'COLOR') return 'Color';
  if (clean === 'CLARITY') return 'Clarity';
  return clean;
}

function cleanValue(key, val) {
  let v = String(val || '').trim();
  if (key === 'Back Type') {
    v = v.replace(/\s*\(suggested if not shown\)\s*/i, '').trim();
  }
  return v;
}

// Parse ONLY PRODUCT DETAILS and ACCENT STONES DETAILS; skip GEMSTONE DETAILS, weight tables, description, notes
function parseHaloEarringCsv(csv) {
  const lines = csv.split(/\r?\n/);
  const items = [];
  let current = null;
  let activeSection = null;

  for (const rawLine of lines) {
    const cols = splitCsvRow(rawLine);
    const c0 = cols[0] || '';
    const c1 = cols[1] || '';

    if (!c0 && !c1) continue;

    // Product title banner row like "GER-1ECU-55 – Blue Elongated Cushion Halo Stud Earrings,,,,"
    if (c0.includes('–') && !c1 && (c0.startsWith('GER-') || c0.startsWith('PJE '))) {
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

    // Section switches — ONLY allow PRODUCT DETAILS & ACCENT STONES DETAILS; skip all others
    if (!c1) {
      const upper = c0.toUpperCase();
      if (upper === 'PRODUCT DETAILS') {
        activeSection = 'PRODUCT_DETAILS';
      } else if (upper === 'ACCENT STONES DETAILS') {
        activeSection = 'ACCENT_STONES';
      } else if (
        upper.includes('GEMSTONE DETAILS') ||
        upper.includes('METAL WEIGHT') ||
        upper.includes('PRODUCT DESCRIPTION') ||
        upper === 'NOTES' ||
        upper.startsWith('CONDITIONAL TOTAL') ||
        upper.startsWith('SIDE STONE DETAILS') ||
        upper.startsWith('CT FROM EXISTING') ||
        upper.startsWith('ESTIMATED CT') ||
        upper.includes('14KT SUPPLIED') ||
        upper.includes('SOURCE TABLE')
      ) {
        activeSection = 'SKIP';
      }
      continue;
    }

    if (activeSection === 'PRODUCT_DETAILS' && c0 && c1) {
      current.productInformation[c0] = cleanValue(c0, c1);
    } else if (activeSection === 'ACCENT_STONES' && c0 && c1) {
      const normKey = normalizeAccentKey(c0);
      if (['Total Weight', 'Setting', 'Color', 'Clarity'].includes(normKey)) {
        current.accentStones[normKey] = cleanValue(normKey, c1);
      }
    }
  }

  return items;
}

async function main() {
  const parsedItems = parseHaloEarringCsv(RAW_HALO_EARRING_CSV);
  console.log(`Parsed ${parsedItems.length} halo-earring items from sheet.`);

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  let updatedCount = 0;

  for (const item of parsedItems) {
    const prodCode = item.productInformation['Product Code'];
    const slug = CODE_TO_SLUG[prodCode];
    if (!slug) {
      throw new Error(`No slug mapping for Product Code: "${prodCode}"`);
    }

    const idx = productsJson.findIndex((p) => p.slug === slug);
    if (idx === -1) {
      throw new Error(`Product "${slug}" not found in products.json`);
    }

    const existing = productsJson[idx];
    const displayName = item.productInformation['Product Name'] || existing.name;

    // Map Stone Shape cleanly onto specifications.stone_shape if valid
    const rawShape = item.productInformation['Stone Shape'] || '';
    let stoneShape = existing.specifications?.stone_shape || 'Round';
    if (rawShape.toLowerCase().includes('cushion')) stoneShape = 'Cushion';
    else if (VALID_STONE_SHAPES.has(rawShape)) stoneShape = rawShape;

    const productDetails = {
      productInformation: item.productInformation,
      accentStones: item.accentStones,
    };

    const updatedRecord = {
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

    productsJson[idx] = updatedRecord;

    // Sync to PostgreSQL database
    const dbProduct = await withDbRetry(() =>
      prisma.product.findUnique({
        where: { slug },
        select: { id: true },
      })
    );

    if (dbProduct) {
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
            specifications: JSON.stringify(updatedRecord.specifications),
          },
          create: {
            productId: dbProduct.id,
            sku: variantSku,
            price: existing.price || 0,
            stock: existing.stock || 20,
            specifications: JSON.stringify(updatedRecord.specifications),
          },
        })
      );
    }

    updatedCount++;
    console.log(
      `Updated "${slug}" (${prodCode}) -> "${displayName}" | ProductInfo keys: ${Object.keys(item.productInformation).length} | Accent keys: ${Object.keys(item.accentStones).length}`
    );
  }

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(productsJson, null, 2)}\n`, 'utf8');
  console.log(`Saved ${PRODUCTS_JSON_PATH}. Updated ${updatedCount} halo-earring products.`);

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

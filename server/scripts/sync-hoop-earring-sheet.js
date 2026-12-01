const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');

const RAW_HOOP_EARRING_CSV = `Round Diamond Inside-Out Hoop Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Round Diamond Inside-Out Hoop Earrings,,,,
Product Code,PJE 64 Round,,,,
Product Type,Hoop earrings,,,,
Product Style,Round Diamond Inside-Out Hoop,,,,
Setting Type,Prong,,,,
Metal Color,Yellow,,,,
Earring Back Type,Hinged clasp,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Round,1.7,,0.69,1.38,CAD approx.
TOTAL WEIGHT,,,0.69,1.38,
Setting,Prong,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,2.335,4.67,0,0,4.67
14KT GOLD,2.715,5.43,0,0,5.43
18KT GOLD,3.25,6.5,0,0,6.5
PLATINUM,4.24,8.48,0,0,8.48
Metal weight source,"CAD: 9KT, 14KT, 18KT, Platinum",,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Integrated closure or charm loop; no separate back added.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these round diamond inside-out hoop earrings. The prong setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,Stone quantities and weights assumed to refer to a pair.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Baguette Diamond Channel Set Hoop Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Baguette Diamond Channel Set Hoop Earrings,,,,
Product Code,PJE 66 Bug,,,,
Product Type,Hoop earrings,,,,
Product Style,Baguette Diamond Channel Set Hoop,,,,
Setting Type,Channel,,,,
Metal Color,Yellow,,,,
Earring Back Type,Hinged clasp,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Baguette,2.5 × 1.5,,1.125,2.25,CAD approx.
TOTAL WEIGHT,,,1.125,2.25,
Setting,Channel,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,1.95,3.9,0,0,3.9
14KT GOLD,2.265,4.53,0,0,4.53
18KT GOLD,2.71,5.42,0,0,5.42
PLATINUM,3.54,7.08,0,0,7.08
Metal weight source,"CAD: 9KT, 14KT, 18KT, Platinum",,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Integrated closure or charm loop; no separate back added.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these baguette diamond channel set hoop earrings. The channel setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,Stone quantities and weights assumed to refer to a pair.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Baguette and Round Diamond Triple Row Hoop Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Baguette and Round Diamond Triple Row Hoop Earrings,,,,
Product Code,PJE 68 Bug,,,,
Product Type,Hoop earrings,,,,
Product Style,Baguette and Round Diamond Triple Row Hoop,,,,
Setting Type,Channel and pavé,,,,
Metal Color,Yellow,,,,
Earring Back Type,Hinged clasp,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Baguette,2 × 1.5,,0.84,1.68,CAD approx.; interpretation
Round,Not stated,,0.402,0.804,CAD side stone CT
TOTAL WEIGHT,,,1.242,2.484,
Setting,Channel and pavé,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,3.45,6.9,0,0,6.9
14KT GOLD,4.01,8.02,0,0,8.02
18KT GOLD,4.8,9.6,0,0,9.6
PLATINUM,6.26,12.52,0,0,12.52
Metal weight source,"CAD: 9KT, 14KT, 18KT, Platinum",,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Integrated closure or charm loop; no separate back added.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these baguette and round diamond triple row hoop earrings. The channel and pavé setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,CAD labels 1.68 CT as approx total and 0.804 CT as side stone CT. Assumed 1.68 CT refers to baguettes; verify whether side stones are already included.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Round Diamond Inside-Out Prong Set Hoop Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Round Diamond Inside-Out Prong Set Hoop Earrings,,,,
Product Code,PJE 74 Round,,,,
Product Type,Hoop earrings,,,,
Product Style,Round Diamond Inside-Out Prong Set Hoop,,,,
Setting Type,Prong,,,,
Metal Color,Yellow,,,,
Earring Back Type,Hinged clasp,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Round,2,,0.725,1.45,CAD side stone CT
TOTAL WEIGHT,,,0.725,1.45,
Setting,Prong,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,2.23,4.46,0,0,4.46
14KT GOLD,2.595,5.19,0,0,5.19
18KT GOLD,3.1,6.2,0,0,6.2
PLATINUM,4.045,8.09,0,0,8.09
Metal weight source,"CAD: 9KT, 14KT, 18KT, Platinum",,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Integrated closure or charm loop; no separate back added.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these round diamond inside-out prong set hoop earrings. The prong setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,"CAD column labels appear shifted: 2.0MM treated as stone size, 1.45 as CT.",,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Baguette Diamond Channel Set Open Hoop Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Baguette Diamond Channel Set Open Hoop Earrings,,,,
Product Code,PJE11 (A),,,,
Product Type,Open hoop earrings,,,,
Product Style,Baguette Diamond Channel Set Open Hoop,,,,
Setting Type,Channel,,,,
Metal Color,Yellow,,,,
Earring Back Type,Post; push back assumed,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Baguette,3.5 × 2.0,30,1.125,2.25,Estimated
TOTAL WEIGHT,,,1.125,2.25,
Setting,Channel,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,2.45,4.9,0.13,0.26,5.16
14KT GOLD,2.85,5.7,0.15,0.3,6
18KT GOLD,3.405,6.81,0.18,0.36,7.17
PLATINUM,4.445,8.89,0.23,0.46,9.3500000000000014
Metal weight source,CAD: 9KT,,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Estimated 5.5 MM butterfly backs; total assumes CAD excludes backs. Verify before use.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these baguette diamond channel set open hoop earrings. The channel setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,Stone quantities and weights assumed to refer to a pair.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Multi Row Pavé Diamond Huggie Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Multi Row Pavé Diamond Huggie Earrings,,,,
Product Code,PJE17 (A),,,,
Product Type,Huggie earrings,,,,
Product Style,Multi Row Pavé Diamond Huggie,,,,
Setting Type,Pavé,,,,
Metal Color,Yellow,,,,
Earring Back Type,Integrated hinged clasp,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Round,1.1,66,0.198,0.396,Estimated
Round,1,128,0.32,0.64,Estimated
Round,0.9,124,0.217,0.434,Estimated
Round,0.8,120,0.15,0.3,Estimated
TOTAL WEIGHT,,,0.885,1.77,
Setting,Pavé,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,2.8,5.6,0,0,5.6
14KT GOLD,3.25,6.5,0,0,6.5
18KT GOLD,3.9,7.8,0,0,7.8
PLATINUM,5.1,10.2,0,0,10.2
Metal weight source,"CAD: 9KT, 14KT, 18KT, Platinum",,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Integrated closure or charm loop; no separate back added.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these multi row pavé diamond huggie earrings. The pavé setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,Stone quantities and weights assumed to refer to a pair.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Round Diamond Single Row Huggie Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Round Diamond Single Row Huggie Earrings,,,,
Product Code,PJE19 (A),,,,
Product Type,Huggie earrings,,,,
Product Style,Round Diamond Single Row Huggie,,,,
Setting Type,Prong,,,,
Metal Color,Yellow,,,,
Earring Back Type,Integrated hinged clasp,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Round,2.7,12,0.44999999999999996,0.89999999999999991,Estimated
TOTAL WEIGHT,,,0.44999999999999996,0.89999999999999991,
Setting,Prong,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,1.95,3.9,0,0,3.9
14KT GOLD,2.3,4.6,0,0,4.6
18KT GOLD,2.75,5.5,0,0,5.5
PLATINUM,3.6,7.2,0,0,7.2
Metal weight source,"CAD: 9KT, 14KT, 18KT, Platinum",,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Integrated closure or charm loop; no separate back added.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these round diamond single row huggie earrings. The prong setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,Stone quantities and weights assumed to refer to a pair.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Blue Sapphire and Mixed Cut Diamond Cluster Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Blue Sapphire and Mixed Cut Diamond Cluster Earrings,,,,
Product Code,PJE30 (A),,,,
Product Type,Cluster stud earrings,,,,
Product Style,Blue Sapphire and Mixed Cut Diamond Cluster,,,,
Setting Type,Prong,,,,
Metal Color,White,,,,
Earring Back Type,Post; push back assumed,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Oval blue sapphire,6.5 × 4.5,4,1.5,3,Estimated
Oval blue sapphire,6 × 4,2,0.55,1.1,Estimated
Round blue sapphire,6,2,1,2,Estimated
TOTAL WEIGHT,,,3.05,6.1,
Setting,Prong,,,,
Color,Blue,,,,
Clarity,Not specified,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Round,3,4,0.2,0.4,Estimated
Pear,6 × 4,4,1,2,Estimated
Marquise,6 × 3,2,0.25,0.5,Estimated
Marquise,5 × 2.5,2,0.15,0.3,Estimated
TOTAL WEIGHT,,,1.5999999999999999,3.1999999999999997,
Setting,Prong,,,,
Color,Blue,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,,,0.13,0.26,
14KT GOLD,,,0.15,0.3,
18KT GOLD,,,0.18,0.36,
PLATINUM,,,0.23,0.46,
Metal weight source,No CAD metal weight; cannot estimate from image alone,,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Estimated 5.5 MM butterfly backs; total assumes CAD excludes backs. Verify before use.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these blue sapphire and mixed cut diamond cluster earrings. The prong setting and polished white metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,BLUE.S interpreted as blue sapphire; confirm identity. No CAD metal weight supplied.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Round Diamond Inside-Out Hinged Hoop Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Round Diamond Inside-Out Hinged Hoop Earrings,,,,
Product Code,PJE38 (A),,,,
Product Type,Hoop earrings,,,,
Product Style,Round Diamond Inside-Out Hinged Hoop,,,,
Setting Type,Prong,,,,
Metal Color,Yellow,,,,
Earring Back Type,Integrated hinged clasp,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Round,1.8,34,0.459,0.918,CAD
TOTAL WEIGHT,,,0.459,0.918,
Setting,Prong,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,1.69,3.38,0,0,3.38
14KT GOLD,1.965,3.93,0,0,3.93
18KT GOLD,2.35,4.7,0,0,4.7
PLATINUM,3.07,6.14,0,0,6.14
Metal weight source,CAD: 18KT,,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Integrated closure or charm loop; no separate back added.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these round diamond inside-out hinged hoop earrings. The prong setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,Stone quantities and weights assumed to refer to a pair.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Asscher Cut Diamond Baguette Halo Stud Earrings,,,,,
PRODUCT DETAILS,,,,,
Product Name,Asscher Cut Diamond Baguette Halo Stud Earrings,,,,
Product Code,PJE74 (A),,,,
Product Type,Stud earrings,,,,
Product Style,Asscher Cut Diamond Baguette Halo Stud,,,,
Setting Type,Bezel and channel,,,,
Metal Color,Yellow and white,,,,
Earring Back Type,Post; push back assumed,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Asscher,5.5,2,0.85,1.7,Estimated
TOTAL WEIGHT,,,0.85,1.7,
Setting,Bezel and channel,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Baguette,3.5 × 2.0,8,0.3,0.6,Estimated
Baguette,4.25 × 2.0,4,0.2,0.4,Estimated
TOTAL WEIGHT,,,0.5,1,
Setting,Bezel and channel,,,,
Color,DE,,,,
Clarity,VVS/VS,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,2.555,5.11,0.13,0.26,5.37
14KT GOLD,2.97,5.94,0.15,0.3,6.24
18KT GOLD,3.55,7.1,0.18,0.36,7.46
PLATINUM,1.15,2.3,0.23,0.46,2.76
Metal weight source,"CAD: 18KT, Platinum",,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Estimated 5.5 MM butterfly backs; total assumes CAD excludes backs. Verify before use.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these asscher cut diamond baguette halo stud earrings. The bezel and channel setting and polished yellow and white metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,CAD gives 18KT 7.1 GM and PLT 2.3 GM. Both retained; possible separate components or inconsistent weights. Baguette quantity retained as written; pair basis unconfirmed.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,
Heart Cut Red Gemstone Bezel Earring Charms,,,,,
PRODUCT DETAILS,,,,,
Product Name,Heart Cut Red Gemstone Bezel Earring Charms,,,,
Product Code,PJE103 (A),,,,
Product Type,Earring charms,,,,
Product Style,Heart Cut Red Gemstone Bezel,,,,
Setting Type,Bezel,,,,
Metal Color,Yellow,,,,
Earring Back Type,Attachment loop; hoop not included,,,,
Finish,High polish (visual),,,,
,,,,,
CENTER STONE DETAILS,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Heart red gemstone,6 × 6,2,,,Identity/depth required
TOTAL WEIGHT,,,Unknown,Unknown,
Setting,Bezel,,,,
Color,Red,,,,
Clarity,Not specified,,,,
,,,,,
ACCENT STONES,,,,,
Stone shape,Size (MM),Qty (pair),Single CT,Pair CT,Weight source
Not applicable,—,0,0,0,No separate stones
TOTAL WEIGHT,,,0,0,
Setting,Not applicable,,,,
Color,Not applicable,,,,
Clarity,Not applicable,,,,
,,,,,
METAL WEIGHT,,,,,
Metal purity,Single earring,Pair weight,Back / single,Back / pair,Pair with back
9KT GOLD,0.575,1.15,0,0,1.15
14KT GOLD,0.67,1.34,0,0,1.34
18KT GOLD,0.8,1.6,0,0,1.6
PLATINUM,1.045,2.09,0,0,2.09
Metal weight source,CAD: 18KT,,,,
Weight basis,CAD weights assumed pair. Missing purities estimated using 0.86 / 1 / 1.195 / 1.56 relative to 14KT.,,,,
Back weight basis,Integrated closure or charm loop; no separate back added.,,,,
,,,,,
PRODUCT DESCRIPTION,,,,,
Description,"Elevate your jewellery collection with these heart cut red gemstone bezel earring charms. The bezel setting and polished yellow metal finish highlight the carefully arranged stones, creating a refined look for special occasions and elegant everyday styling.",,,,
CAD / ESTIMATION NOTES,,,,,
Verification,Red gemstone identity unknown; CT cannot reliably be calculated. Charms only.,,,,
Stone specifications,"DE and VVS/VS are requested white diamond grades, not CAD-certified. Estimated CT uses typical size-based stone weights; actual weights depend on depth and cut.",,,,`;

const CODE_TO_SLUG = {
  'PJE 64 Round': 'pje-64-round',
  'PJE 66 Bug': 'pje-66-bag',
  'PJE 68 Bug': 'pje-68-bag',
  'PJE 74 Round': 'pje-74-round',
};

const DUMMY_EARRING_IMAGES = [
  '/assets/dummy-data/earring1.webp',
  '/assets/dummy-data/earring2.webp',
  '/assets/dummy-data/earring3.webp',
  '/assets/dummy-data/earring4.webp',
  '/assets/dummy-data/earring5.webp',
  '/assets/dummy-data/earring6.webp',
  '/assets/dummy-data/earring7.webp',
  '/assets/dummy-data/earring8.webp',
  '/assets/dummy-data/earring9.webp',
  '/assets/dummy-data/earring10.webp',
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

function formatTotalWeight(singleVal, pairVal) {
  const raw = pairVal || singleVal || '';
  if (!raw || raw === '0') return '0 CT';
  const num = Number(raw);
  if (!Number.isNaN(num)) {
    const rounded = Number(num.toFixed(3));
    return `Approx. ${rounded} CT (pair)`;
  }
  return raw;
}

function cleanValue(key, val) {
  let v = String(val || '').trim();
  if (key === 'Finish') {
    v = v.replace(/\s*\(visual\)\s*/i, '').trim();
  }
  return v;
}

function parseHoopEarringCsv(csv) {
  const lines = csv.split(/\r?\n/);
  const items = [];
  let current = null;
  let activeSection = null;

  for (let i = 0; i < lines.length; i++) {
    const cols = splitCsvRow(lines[i]);
    const c0 = cols[0] || '';
    const c1 = cols[1] || '';

    if (!c0 && !c1) continue;

    // Lookahead check: a banner row is immediately followed by PRODUCT DETAILS
    const nextLineCols = i + 1 < lines.length ? splitCsvRow(lines[i + 1]) : [];
    if ((nextLineCols[0] || '').toUpperCase() === 'PRODUCT DETAILS') {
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

    // Section transitions — keep ONLY PRODUCT DETAILS and ACCENT STONES summary
    const upper0 = c0.toUpperCase();
    if (!c1 && (cols.slice(1).every((x) => !x))) {
      if (upper0 === 'PRODUCT DETAILS') {
        activeSection = 'PRODUCT_DETAILS';
      } else if (upper0 === 'ACCENT STONES') {
        activeSection = 'ACCENT_STONES';
      } else if (
        upper0 === 'CENTER STONE DETAILS' ||
        upper0 === 'METAL WEIGHT' ||
        upper0 === 'PRODUCT DESCRIPTION' ||
        upper0 === 'CAD / ESTIMATION NOTES'
      ) {
        activeSection = 'SKIP';
      }
      continue;
    }

    if (activeSection === 'PRODUCT_DETAILS' && c0 && c1) {
      current.productInformation[c0] = cleanValue(c0, c1);
    } else if (activeSection === 'ACCENT_STONES') {
      if (upper0 === 'TOTAL WEIGHT') {
        current.accentStones['Total Weight'] = formatTotalWeight(cols[3], cols[4]);
      } else if (upper0 === 'SETTING' && c1) {
        current.accentStones['Setting'] = c1;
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
  const parsedItems = parseHoopEarringCsv(RAW_HOOP_EARRING_CSV);
  console.log(`Parsed ${parsedItems.length} hoop-earring items from sheet.`);

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  let nextJsonId = Math.max(0, ...productsJson.map((p) => Number(p.id) || 0)) + 1;

  const hoopCategory = await withDbRetry(() =>
    prisma.category.findUnique({ where: { slug: 'hoop-earring' } })
  );
  if (!hoopCategory) {
    throw new Error('Category "hoop-earring" not found in PostgreSQL.');
  }

  let updatedCount = 0;
  let createdCount = 0;
  let dummyCounter = 0;

  for (const item of parsedItems) {
    const prodCode = item.productInformation['Product Code'];
    const displayName = item.productInformation['Product Name'] || prodCode;
    const slug = CODE_TO_SLUG[prodCode] || makeSlug(prodCode);

    let idx = productsJson.findIndex((p) => p.slug === slug);
    const productDetails = {
      productInformation: item.productInformation,
      accentStones: item.accentStones,
    };

    let record;
    if (idx === -1) {
      const idxImg = dummyCounter++;
      const img1 = DUMMY_EARRING_IMAGES[idxImg % DUMMY_EARRING_IMAGES.length];
      const img2 = DUMMY_EARRING_IMAGES[(idxImg + 1) % DUMMY_EARRING_IMAGES.length];
      const img3 = DUMMY_EARRING_IMAGES[(idxImg + 2) % DUMMY_EARRING_IMAGES.length];
      const stoneShape = inferStoneShape(displayName);

      record = {
        id: nextJsonId++,
        name: displayName,
        slug,
        category: 'earrings',
        subCategory: 'hoop-earring',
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
      console.log(`Created NEW hoop-earring "${slug}" (${prodCode}) -> "${displayName}" (dummy img: ${img1})`);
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

    // Sync to PostgreSQL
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
            categoryId: hoopCategory.id,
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

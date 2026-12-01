const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const { prisma, withDbRetry } = require('../lib/prisma');
const { invalidateCache } = require('../lib/catalogCache');

const PRODUCTS_JSON_PATH = path.join(__dirname, '..', 'data', 'products.json');

const RAW_CSV = `,,,,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,3STONE RING,,,,,
,,,,,,
,,,,,,
,PJR 506 Marquise,,,,,
,,,,,,
,,Product Name,Marquise Three Stone Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,APPROX. 0.7CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,Marquise Diamond,,CLARITY,VVS/VS
,,Side Stones,Baguette Diamonds,,,
,,Setting Type,Prong Setting,,,
,,Ring Style,Three Stone,,,
,,Band Width,2.0MM,,,
,,Band Thickness,1.6MM,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 548 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Three Stone Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,APPROX. 1.15CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,Emerald Cut Diamond,,CLARITY,VVS/VS
,,Side Stones,Trapezoid Cut Diamonds,,,
,,Setting Type,Prong Setting,,,
,,Ring Style,Three Stone,,,
,,Band Style,Plain Band,,,
,,Band Width,2.20mm,,,
,,Band Thickness,1.60mm,,,
,,Head Type,Three Stone Basket Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 631 Round 3stone,,,,,
,,,,,,
,,Product Name,Round Three Stone Ring,,ASSENT STONES,
,,Category,Three-Stone,,TOTAL WEIGHT ,APPROX. 0.75CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,Round Diamond,,CLARITY,VVS/VS
,,Side Stones,Round Diamonds,,,
,,Setting Type,Prong Setting,,,
,,Ring Style,Three-Stone,,,
,,Band Style,Cathedral plain Shank,,,
,,Band Width,2.20mm,,,
,,Band Thickness,1.60mm,,,
,,Head Type,Three Stone Basket Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,ART DECO RING,,,
,,,,,,
,A145,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 11.385CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting/Basket Setting
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,cushion Diamond,,CLARITY,VVS/VS
,,Side Stones,Round Diamonds,,,
,,Setting Type,Prong Setting/ pave setting,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,3.5mm,,,
,,Band Thickness,2.0mm,,,
,,Head Type,Basket Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,GRG-62,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 0.42CT
,,Metal Colour, yellow/ white two tone,,SETTING ,Under cut Setting
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,Round Diamonds,,CLARITY,VVS/VS
,,Side Stones,Round Diamonds,,,
,,Setting Type,Prong Setting/ pave setting,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,2.0mm,,,
,,Band Thickness,1.8mm,,,
,,Head Type,Under cut Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 38 Asscher,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 3.58CT
,,Metal Colour, yellow gold,,SETTING ,channel Setting/bezel
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,asscher Diamonds,,CLARITY,VVS/VS
,,Side Stones,tapper baguette ,,,
,,Setting Type,channel Setting/bezel,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,2.0mm,,,
,,Band Thickness,1.5mm,,,
,,Head Type,channel Setting/bezel,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 38 Cushion,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 3.58CT
,,Metal Colour, yellow gold,,SETTING ,channel Setting/bezel
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,cushion Diamonds,,CLARITY,VVS/VS
,,Side Stones,tapper baguette ,,,
,,Setting Type,channel Setting/bezel,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,2.0mm,,,
,,Band Thickness,1.5mm,,,
,,Head Type,channel Setting/bezel,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 38 Oval,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 2.37CT
,,Metal Colour, yellow gold,,SETTING ,channel Setting/bezel
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,oval Diamonds,,CLARITY,VVS/VS
,,Side Stones,tapper baguette ,,,
,,Setting Type,channel Setting/bezel,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,2.0mm,,,
,,Band Thickness,1.5mm,,,
,,Head Type,channel Setting/bezel,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 71 Radiant CS,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 5.31CT
,,Metal Colour, yellow/ white two tone,,SETTING ,channel Setting/bezel
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,radiant Diamonds,,CLARITY,VVS/VS
,,Side Stones,tapper baguette / trapezoid,,,
,,Setting Type,channel Setting/bezel,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,2.5mm,,,
,,Band Thickness,1.5mm,,,
,,Head Type,channel Setting/bezel,,,
,,Finish,High Polish,,,
,,,,,,
,PJR 75 Radiant,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 4.01CT
,,Metal Colour, yellow/ white two tone,,SETTING ,channel Setting/bezel
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,radiant Diamonds,,CLARITY,VVS/VS
,,Side Stones,tapper baguette / trapezoid,,,
,,Setting Type,channel Setting/bezel,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,2.5mm,,,
,,Band Thickness,1.5mm,,,
,,Head Type,channel Setting/bezel,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 110 Emerald CS,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 3.01CT
,,Metal Colour, yellow/ white two tone,,SETTING ,channel Setting/bezel
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,emerald Diamonds,,CLARITY,VVS/VS
,,Side Stones,tapper baguette / trapezoid,,,
,,Setting Type,channel Setting/bezel,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,3.0mm,,,
,,Band Thickness,1.7mm,,,
,,Head Type,channel Setting/bezel,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 153 Emerald,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT ,APPROX. 2.96CT
,,Metal Colour, yellow gold,,SETTING ,channel Setting/bezel
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,emerald Diamonds,,CLARITY,VVS/VS
,,Side Stones,tapper baguette / trapezoid,,,
,,Setting Type,channel Setting/bezel,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,2.0mm,,,
,,Band Thickness,1.5mm,,,
,,Head Type,channel Setting/bezel,,,
,,Finish,High Polish,,,
,,,,,,
,PJR 513 Oval CS,,,,,
,,,,,,
,,Product Name,art deco ring,,ASSENT STONES,
,,Category,art deco ring,,TOTAL WEIGHT,APPROX. 2.02CT
,,Metal Colour,yellow gold,,SETTING,channel Setting/bezel
,,Metal Purity,14KT / 18KT,,COLOR,DE
,,Main Stone,oval Diamonds,,CLARITY,VVS/VS
,,Side Stones,tapper baguette / princess,,,
,,Setting Type,channel Setting/bezel,,,
,,Ring Style,art deco ring,,,
,,Band Style,plain Shank,,,
,,Band Width,2.5mm,,,
,,Band Thickness,1.7mm,,,
,,Head Type,channel Setting/bezel,,,
,,Finish,High Polish,,,
,,,,,,
,,,colour stone RING,,,
,,,,,,
,PJR 314 (PE-EM) CS,,,,,
,,,,,,
,,Product Name,Pear Emerald Two Stone Ring,,ASSENT STONES,
,,Category,Gemstone Ring,,TOTAL WEIGHT ,APPROX. 0.62CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear / Emerald Cut,,CLARITY,VVS/VS
,,Main Stones Color,Red and Blue,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel Setting,,,
,,Ring Style,Two Stone / Toi Et Moi,,,
,,Band Style,Split Shank,,,
,,Band Width,2.0mm,,,
,,Band Thickness,1.5mm,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish (Visual),,,
,,,,,,
,PJR 315 (MQ-OV) CS ,,,,,
,,,,,,
,,Product Name,Marquise Oval Two Stone Ring,,ASSENT STONES,
,,Category,Gemstone Ring,,TOTAL WEIGHT ,APPROX. 0.5CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Marquise / Oval,,CLARITY,VVS/VS
,,Main Stones Color,Blue and Pink,,,
,,Setting Type,Bezel Setting,,,
,,Ring Style,Two Stone / Bypass / Toi Et Moi,,,
,,Band Style,Plain Shank,,,
,,Band Width,2.5mm,,,
,,Band Thickness,1.7mm,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 363 (OV-PE) CS,,,,,
,,,,,,
,,Product Name,Oval Pear Two Stone Ring,,ASSENT STONES,
,,Category,Gemstone Ring,,TOTAL WEIGHT ,APPROX. 0.5CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval / Pear,,CLARITY,VVS/VS
,,Main Stones Color,White and Pink,,,
,,Setting Type,Prong Setting,,,
,,Ring Style,Two Stone / Toi Et Moi,,,
,,Band Style,Plain Shank,,,
,,Band Width,2.5mm,,,
,,Band Thickness,1.7mm,,,
,,Head Type,Prong Basket Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 371 (OV-PE) CS,,,,,
,,,,,,
,,Product Name,Oval Pear Bezel Set Two Stone Ring,,ASSENT STONES,
,,Category,Gemstone Ring,,TOTAL WEIGHT ,APPROX. 0.5CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval / Pear,,CLARITY,VVS/VS
,,Main Stones Color,Blue and White,,,
,,Setting Type,Bezel Setting,,,
,,Ring Style,Two Stone / Toi Et Moi,,,
,,Band Style,Plain Shank,,,
,,Band Width,2.5mm,,,
,,Band Thickness,1.7mm,,,
,,Head Type,Bezel Basket Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJR 551 Emerald CS,,,,,
,,,,,,
,,Product Name,Emerald Cut Bezel Set Solitaire Ring,,ASSENT STONES,
,,Category,Gemstone Ring,,TOTAL WEIGHT ,APPROX. 0.75CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,Yellow,,,
,,Setting Type,Bezel Setting,,,
,,Ring Style,Solitaire,,,
,,Band Style,Plain Shank,,,
,,Band Width,2.0mm,,,
,,Band Thickness,1.7mm,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJR 551 Emerald CS,,,,,
,,,,,,
,,Product Name,Marquise Cut Bezel Set Solitaire Ring,,ASSENT STONES,
,,Category,Gemstone Ring,,TOTAL WEIGHT ,APPROX. 0.75CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Marquise Cut,,CLARITY,VVS/VS
,,Main Stone Color,Green,,,
,,Setting Type,Bezel Setting,,,
,,Ring Style,Solitaire,,,
,,Band Style,Plain Shank,,,
,,Band Width,2.0mm,,,
,,Band Thickness,1.7mm,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,ETERNITY RING,,,
,,,,,,
,PJR 591 Round,,,,,
,,,,,,
,,Product Name,Round Cut Half Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.285–1.21 CT
,,Metal Colour,Yellow Gold,,SETTING ,Shared Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Cut,,CLARITY,VVS/VS
,,Stone Color,White,,,
,,Setting Type,Shared Prong Setting,,,
,,Ring Style,Half Eternity / Wedding Band,,,
,,Band Style,Half Stone Set Shank,,,
,,Band Width,1.60–3.20 mm,,,
,,Head Type,Shared Prong Setting,,,
,,Finish,High Polis,,,
,,,,,,
,,,,,,
,PJR 594 Round,,,,,
,,,,,,
,,Product Name,Round Cut Half Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.285–1.21 CT
,,Metal Colour,Yellow Gold,,SETTING ,Shared Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Cut,,CLARITY,VVS/VS
,,Stone Color,White,,,
,,Setting Type,Shared Prong Setting,,,
,,Ring Style,Half Eternity / Wedding Band,,,
,,Band Style,Half Stone Set Shank,,,
,,Band Width,1.60–3.20 mm,,,
,,Head Type,Shared Prong Setting,,,
,,Finish,High Polis,,,
,,,,,,
,,,,,,
,PJR 594 Round,,,,,
,,,,,,
,,Product Name,Round Cut Full Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.585–3.25 CT
,,Metal Colour,Yellow Gold,,SETTING ,Shared Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Shared Prong Setting,,,
,,Ring Style,Full Eternity / Wedding Band,,,
,,Band Style,Full Stone Set Shank,,,
,,Band Width,1.70–3.20 mm,,,
,,Head Type,Shared Prong Setting,,,
,,Stone Coverage,360° Full Eternity,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 602 Round Half,,,,,
,,,,,,
,,Product Name,Round Cut Half Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.37–1.10 CT
,,Metal Colour,Yellow Gold,,SETTING ,Shared Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Shared Prong Setting,,,
,,Ring Style,Half Eternity / Wedding Band,,,
,,Band Style,Half Stone Set Shank,,,
,,Band Width,2.00–3.20 mm,,,
,,Head Type,Shared Prong Setting,,,
,,Stone Coverage,Half Eternity,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 605 Round Full Et Double,,,,,
,,,,,,
,,Product Name,Round Cut Double Row Full Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 1.26 CT
,,Metal Colour,Yellow Gold,,SETTING ,Pave Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Pave Setting,,,
,,Ring Style,Double Row Full Eternity,,,
,,Band Style,Wide Band with Polished Center Strip,,,
,,Band Width,5.00 mm,,,
,,Head Type,Pave Setting,,,
,,Number of Stone Rows,2,,,
,,Stone Coverage,360° Full Eternity,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 608 Half,,,,,
,,,,,,
,,Product Name,Round Cut Pave Half Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.345-0.99 CT
,,Metal Colour,Yellow Gold,,SETTING ,Pave Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Pave Setting,,,
,,Ring Style,Half Eternity / Wedding Band,,,
,,Band Style,Half Stone Set Shank,,,
,,Band Width,1.90–3.20 mm,,,
,,Head Type,Pave Setting,,,
,,Stone Coverage,Half Eternity,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 609 Full,,,,,
,,,,,,
,,Product Name,Round Cut Shared Prong Full Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.73-2.10CT
,,Metal Colour,Yellow Gold,,SETTING ,Shared Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Shared Prong Setting,,,
,,Ring Style,Full Eternity / Wedding Band,,,
,,Band Style,Full Stone Set Shank,,,
,,Band Width,2.00–3.20 mm,,,
,,Head Type,Shared Prong Setting,,,
,,Stone Coverage,360° Full Eternity,,,
,,Finish,High Polish,,,
,,,,,,
,PJR 611 Half,,,,,
,,,,,,
,,Product Name,Round Cut Prong Set Half Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.285-2.17CT
,,Metal Colour,Yellow Gold,,SETTING ,Shared Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Shared Prong Setting,,,
,,Ring Style,Half Eternity / Wedding Band,,,
,,Band Style,Half Eternity,,,
,,Band Width,1.70–2.60 mm,,,
,,Head Type,Shared Prong Setting,,,
,,Stone Coverage,Half Eternity,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 614 Half,,,,,
,,,,,,
,,Product Name,Round Cut U-Prong Half Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.42-1.0CT
,,Metal Colour,Yellow Gold,,SETTING ,Shared Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,U-Prong Setting,,,
,,Ring Style,Half Eternity / Wedding Band,,,
,,Band Style,Half Stone Set Shank,,,
,,Band Width,2.00–3.00 mm,,,
,,Head Type, U-Prong Setting,,,
,,Stone Coverage,Half Eternity,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 615 7stone,,,,,
,,,,,,
,,Product Name,Round Cut Seven Stone U-Prong Ring,,ASSENT STONES,
,,Category,Seven Stone Band Ring,,TOTAL WEIGHT ,Approx. 0.56-1.05CT
,,Metal Colour,Yellow Gold,,SETTING ,U-Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,U-Prong Setting,,,
,,Ring Style,Seven Stone / Anniversary Band,,,
,,Band Style,Plain Shank with Seven Stone Top,,,
,,Band Width,2.90–3.50 mm,,,
,,Head Type,U-Prong Setting,,,
,,Stone Coverage,Partial Eternity,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 618  Half,,,,,
,,,,,,
,,Product Name,Round Cut Vintage Milgrain Half Eternity Ring,,ASSENT STONES,
,,Category,Eternity Band Ring,,TOTAL WEIGHT ,Approx. 0.357CT
,,Metal Colour,Yellow Gold,,SETTING ,U-Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Pavé Setting,,,
,,Ring Style,Vintage Half Eternity,,,
,,Band Style,Milgrain Edge Stone Set Shank,,,
,,Band Width,3.00 mm,,,
,,Head Type,Decorative Open Gallery Setting,,,
,,Stone Coverage,Half Eternity,,,
,,Finish,High Polish with Milgrain Detailing,,,
,,,,,,
,,,,,,
,PJR 630 Round 5stone,,,,,
,,,,,,
,,Product Name,Round Cut Five Stone Trellis Ring,,ASSENT STONES,
,,Category,Five Stone Band Ring,,TOTAL WEIGHT ,Approx. 1.5-3.5CT
,,Metal Colour,Yellow Gold,,SETTING ,Trellis Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Trellis Prong Setting,,,
,,Ring Style,Five Stone / Anniversary Band,,,
,,Band Style,Plain Shank with Five Stone Top,,,
,,Band Width,3.00–5.00 mm,,,
,,Head Type,Trellis Prong Setting,,,
,,Gallery Style,Open Cross Gallery,,,
,,Stone Coverage,Partial Eternity,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,HALO RING,,,
,,,,,,
,,,,,,
,GRG-OV-23-3D,,,,,
,,,,,,
,,Product Name,Oval Cut Hidden Halo Seven Stone Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 9.528CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Oval / Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Hidden Halo / Multi Stone,,,
,,Band Style,Oval Stone Set Shank with Hidden Halo,,,
,,Band Width,3.30 mm,,,
,,Band Thickness,1.70 mm,,,
,,Head Type,Four Prong Hidden Halo Setting,,,
,,Gallery Style,Stone Set Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 512 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Halo Split Shank Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.848CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Classic Halo,,,
,,Band Style,Pavé Split Shank,,,
,,Band Width,2.7MM,,,
,,Head Type,Four Prong Halo Setting,,,
,,Gallery Style,Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 537 Round,,,,,
,,,,,,
,,Product Name,Round Cut Classic Halo Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.847CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Classic Halo,,,
,,Band Style,Pavé Set Shank,,,
,,Band Width,2.2MM,,,
,,Head Type,Prong Halo Setting,,,
,,Gallery Style,Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 540 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Classic Halo Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 1.15CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Classic Halo,,,
,,Band Style,Pavé Set Shank,,,
,,Band Width,2.2MM,,,
,,Head Type,Prong Halo Setting,,,
,,Gallery Style,Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 579 Cushion,,,,,
,,,,,,
,,Product Name,Cushion Cut Halo Cathedral Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.68CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Cushion Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Classic Halo,,,
,,Band Style,Pavé Set Cathedral Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong Halo Setting,,,
,,Gallery Style,Open Cathedral Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 582 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Halo Cathedral Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.51CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Classic Halo,,,
,,Band Style,Pavé Set Cathedral Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong Halo Setting,,,
,,Gallery Style,Open Cathedral Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,PLAIN SOLITAR RING,,,
,,,,,,
,,,,,,
,PJR 318 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Four Prong Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Four Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Four Prong Setting,,,
,,Ring Style,Classic Solitaire,,,
,,Band Style,Plain Flat Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Four Prong Basket Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 318 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Four Prong Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Four Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Four Prong Setting,,,
,,Ring Style,Classic Solitaire,,,
,,Band Style,Plain Flat Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Four Prong Basket Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 501 Round,,,,,
,,,,,,
,,Product Name,Round Cut Four Prong Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Four Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Four Prong Setting,,,
,,Ring Style,Classic Solitaire,,,
,,Band Style,Plain Flat Shank,,,
,,Band Width,2.0MM,,,
,,Head Type,Four Prong Basket Setting,,,
,,Gallery Style,Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 502 Round,,,,,
,,,,,,
,,Product Name,Round Cut Cathedral Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Four Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Four Prong Setting,,,
,,Ring Style,Cathedral Solitaire,,,
,,Band Style,Plain Cathedral Shank,,,
,,Band Width,2.0MM,,,
,,Head Type,Four Prong Setting,,,
,,Gallery Style,Open Cathedral Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 504 Round,,,,,
,,,,,,
,,Product Name,Round Cut Four Prong Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Four Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Four Prong Setting,,,
,,Ring Style,Classic Solitaire,,,
,,Band Style,Plain Tapered Shank,,,
,,Band Width,2.0MM,,,
,,Head Type,Four Prong Basket Setting,,,
,,Gallery Style,Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 505 Round,,,,,
,,,,,,
,,Product Name,Round Cut Four Prong Cathedral Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Four Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Four Prong Setting,,,
,,Ring Style,Cathedral Solitaire,,,
,,Band Style,Plain Cathedral Shank,,,
,,Band Width,2.0MM,,,
,,Head Type,Four Prong Basket Setting,,,
,,Gallery Style,Open Cathedral Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,PJR 519 Pear,,,,,
,,,,,,
,,Product Name,Pear Cut Three Prong Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Three Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Three Prong Setting,,,
,,Ring Style,Classic Solitaire,,,
,,Band Style,Plain Flat Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Three Prong Basket Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 538 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Bezel Set Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Bezel Setting,,,
,,Ring Style,Classic Solitaire,,,
,,Band Style,Plain Tapered Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Full Bezel Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 541 Pear,,,,,
,,,,,,
,,Product Name,Pear Cut V-Prong Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Basket Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Three Prong with V-Tip Setting,,,
,,Ring Style,Classic Solitaire,,,
,,Band Style,Plain Tapered Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong Basket Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 556 Princess,,,,,
,,,,,,
,,Product Name,Princess Cut Bezel Set Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.75CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Princess Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Bezel Setting,,,
,,Ring Style,Classic Solitaire,,,
,,Band Style,Plain Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Bezel Setting,,,
,,Stone Orientation,Square,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,SIDE STONE RING,,,
,,,,,,
,PJR 516 Marquise,,,,,
,,,,,,
,,Product Name,Marquise Cut Pavé Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.62CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Marquise Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Accented Solitaire,,,
,,Band Style,Pavé Set Flat Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong  Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 518 Pear,,,,,
,,,,,,
,,Product Name,Pear Cut Pavé Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.535CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Accented Solitaire,,,
,,Band Style,Pavé Set Flat Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 520 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Pavé Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.788CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Accented Solitaire,,,
,,Band Style,Pavé Set Flat Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong  Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 536 Round,,,,,
,,,,,,
,,Product Name,Round Cut Six Prong Multi-Sided Pavé Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 1.338CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Accented Solitaire,,,
,,Band Style,Multi-Sided Pavé Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong  Setting,,,
,,Gallery Style,Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJR 547 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Graduated Side Stone Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 1.02CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Ring Style,Accented Solitaire,,,
,,Band Style,Graduated Stone Set Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong Setting,,,
,,Gallery Style,Open Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 584 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Pavé Cathedral Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.70CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Accented Solitaire,,,
,,Band Style,Pavé Set Cathedral Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong Setting,,,
,,Gallery Style,Open Cathedral Gallery,,,
,,Stone Orientation,North-South,,,
,,Finish,High Polish,,,
,,,,,,
,PJR 628 Round,,,,,
,,,,,,
,,Product Name,Round Cut Pavé Cathedral Solitaire Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.63CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Accented Solitaire,,,
,,Band Style,Pavé Set Cathedral Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong Setting,,,
,,Gallery Style,Open Cathedral Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,PJR 722 Round,,,,,
,,,,,,
,,Product Name,Round Cut Pavé Cathedral Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.719CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Ring Style,Accented Solitaire,,,
,,Band Style,Pavé Set Cathedral Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Four Prong Basket Setting,,,
,,Gallery Style,Open Cathedral Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,TOI MOI RING,,,
,,,,,,
,,,,,,
,PJR 363 (PE-EM),,,,,
,,,,,,
,,Product Name,Pear and Emerald Cut Toi Et Moi Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear Cut / Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Prong Setting,,,
,,Ring Style,Two Stone / Toi Et Moi,,,
,,Band Style,Plain Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Prong Basket Setting,,,
,,Gallery Style,Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJR 371 (PE-EM),,,,,
,,,,,,
,,Product Name,Pear and Emerald Cut Bezel Set Toi Et Moi Engagement Ring,,ASSENT STONES,
,,Category,Engagement Ring,,TOTAL WEIGHT ,Approx. 0.50CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear Cut / Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones,None,,,
,,Setting Type,Bezel Setting,,,
,,Ring Style,Two Stone / Toi Et Moi,,,
,,Band Style,Plain Shank,,,
,,Band Width,2.5MM,,,
,,Head Type,Dual Bezel Setting,,,
,,Gallery Style,Open Gallery,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,halo pendant,,,,
,,,,,,
,PJR 594 Round,,,,,
,,,,,,
,,Product Name,Emerald Cut Blue Gemstone Halo Pendant,,ASSENT STONES,
,,Category,Gemstone Pendant,,TOTAL WEIGHT ,Approx. 3.32CT
,,Metal Colour,White Metal,,SETTING ,Bezel / Channel Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,Blue,,,
,,Setting Type,Bezel / Channel Setting,,,
,,Pendant Style,Halo Pendant,,,
,,Pendant Shape,Octagonal,,,
,,Bail Type,Tapered Bail,,,
,,Head Size,8.5 × 6.0 mm,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP 111 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Baguette Halo Pendant,,ASSENT STONES,
,,Category,Halo Pendant,,TOTAL WEIGHT ,Approx. 3.32CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Channel Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Channel Setting,,,
,,Pendant Style,Halo Pendant,,,
,,Pendant Shape,Octagonal,,,
,,Bail Type,Tapered Bail,,,
,,Head Size,8.5 × 6.0 mm,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJP 202 Cushion,,,,,
,,,,,,
,,Product Name,Cushion Cut Round Halo Pendant,,ASSENT STONES,
,,Category,Halo Pendant,,TOTAL WEIGHT ,Approx. 0.717CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Cushion Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Pendant Style,Classic Halo Pendant,,,
,,Pendant Shape,Cushion,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Style,Cable Chain,,,
,,Head Type,Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJP 203 Cushion,,,,,
,,,,,,
,,Product Name,Cushion Cut Classic Halo Pendant,,ASSENT STONES,
,,Category,Halo Pendant,,TOTAL WEIGHT ,Approx. 0.717CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel/Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Cushion Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,bezel/Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Pendant Shape,Cushion,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Style,Cable Chain,,,
,,Head Type,bezel/Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJP 204 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Classic Halo Pendant,,ASSENT STONES,
,,Category,Halo Pendant,,TOTAL WEIGHT ,Approx. 0.74CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Pendant Shape,Rectangular,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Style,Cable Chain,,,
,,Head Type,Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 205 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Decorative Halo Pendant,,ASSENT STONES,
,,Category,Halo Pendant,,TOTAL WEIGHT ,Approx. 0.74CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,bezel / Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Pendant Shape,Rectangular,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Style,Cable Chain,,,
,,Head Type,bezel / Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJP 206 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Classic Halo Pendant,,ASSENT STONES,
,,Category,Halo Pendant,,TOTAL WEIGHT ,Approx. 0.395CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Pendant Shape,Oval,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Style,Cable Chain,,,
,,Head Type,Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP 207 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Floral Halo Pendant,,ASSENT STONES,
,,Category,Halo Pendant,,TOTAL WEIGHT ,Approx. 0.395CT
,,Metal Colour,Yellow Gold,,SETTING ,bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,bezel / Prong Setting,,,
,,Pendant Style,Floral Halo,,,
,,Pendant Shape,Oval,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Style,Cable Chain,,,
,,Head Type,bezel / Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,earring,,,,
,,,,,,
,PJE 55 Round,,,,,
,,,,,,
,,Product Name,Round Cut Floral Cluster Stud Earrings,,ASSENT STONES,
,,Category,Stud Earrings,,TOTAL WEIGHT ,Approx. 0.14-1.68
,,Metal Colour,Yellow Gold,,SETTING ,Cluster Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Cut,,CLARITY,VVS/VS
,,Stone Color,White,,,
,,Setting Type,Prong Setting,,,
,,Earring Style,Floral Cluster Stud,,,
,,Earring Shape,Flower,,,
,,Back Type,Push Back,,,
,,Post Type,Straight Post,,,
,,Head Type,Cluster Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJE 61 Round,,,,,
,,,,,,
,,Product Name,Round Cut Double Halo Stud Earrings,,ASSENT STONES,
,,Category,Stud Earrings,,TOTAL WEIGHT ,Approx. 2.31CT
,,Metal Colour,Yellow Gold,,SETTING ,prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,prong / Pavé Setting,,,
,,Earring Style,Double Halo Stud,,,
,,Earring Shape,Round,,,
,,Back Type,Butterfly Push Back,,,
,,Post Type,Straight Post,,,
,,Head Type,prong / Pavé Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJE 62 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Halo Stud Earrings,,ASSENT STONES,
,,Category,Stud Earrings,,TOTAL WEIGHT ,Approx. 1.34CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Earring Style,Classic Halo Stud,,,
,,Earring Shape,Rectangular,,,
,,Back Type,Push Back,,,
,,Post Type,Straight Post,,,
,,Head Type,Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJE 75 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Double Halo Drop Earrings,,ASSENT STONES,
,,Category,Drop Earrings,,TOTAL WEIGHT ,Approx. 2.11CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Channel / Pavé Setting,,,
,,Earring Style,Double Halo Drop,,,
,,Earring Shape,Octagonal,,,
,,Drop Style,Stone Set Vertical Bar,,,
,,Back Type,Push Back,,,
,,Post Type,Straight Post,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJE 82 Round,,,,,
,,,,,,
,,Product Name,Round Cut Cushion Halo Stud Earrings,,ASSENT STONES,
,,Category,Stud Earrings,,TOTAL WEIGHT ,Approx. 1.85CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Earring Style,Cushion Halo Stud,,,
,,Earring Shape,Cushion / Rounded Square,,,
,,Back Type,Push Back,,,
,,Post Type,Straight Post,,,
,,Head Type,Prong Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJE 86 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Floral Halo Stud Earrings,,ASSENT STONES,
,,Category,Stud Earrings,,TOTAL WEIGHT ,Approx. 1.12CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Prong Setting,,,
,,Earring Style,Floral Halo Stud,,,
,,Earring Shape,Rounded Rectangle,,,
,,Back Type,Push Back,,,
,,Post Type,Straight Post,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish,,,
,,,,,,
,PJE 89 Pear,,,,,
,,,,,,
,,Product Name,Emerald Cut Floral Halo Stud Earrings,,ASSENT STONES,
,,Category,Stud Earrings,,TOTAL WEIGHT ,Approx. 1.12CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Prong Setting,,,
,,Earring Style,Floral Halo Stud,,,
,,Earring Shape,Rounded Rectangle,,,
,,Back Type,Push Back,,,
,,Post Type,Straight Post,,,
,,Head Type,Bezel Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,bracelet,,,,
,,,,,,
,PJBR 21 Mix Bug-Round,,,,,
,,,,,,
,,Product Name,Baguette Round Cut Tennis Bracelet,,ASSENT STONES,
,,Category,Tennis Bracelet,,TOTAL WEIGHT ,Approx. 2.68ct
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Baguette / Round Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Bracelet Style,Mixed Cut Tennis Bracelet,,,
,,Bracelet Type,Flexible Link Bracelet,,,
,,Bracelet Length,7 inch,,,
,,Clasp Type,Box Clasp with Safety Lock,,,
,,Head Type,Mixed Stone Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJBR 201 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Tennis Bracelet,,ASSENT STONES,
,,Category,Tennis Bracelet,,TOTAL WEIGHT ,Approx. 6.75ct
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Bracelet Style,Classic Tennis Bracelet,,,
,,Bracelet Type,Flexible Link Bracelet,,,
,,Stone Orientation,East-West,,,
,,Bracelet Length,7 inch,,,
,,Clasp Type,Box Clasp with Safety Lock,,,
,,Head Type,Prong Basket Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJBR 202 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut North-South Tennis Bracelet,,ASSENT STONES,
,,Category,Tennis Bracelet,,TOTAL WEIGHT ,Approx. 8.25ct
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Bracelet Style,Classic Tennis Bracelet,,,
,,Bracelet Type,Flexible Link Bracelet,,,
,,Stone Orientation,North-South,,,
,,Bracelet Length,7 inch,,,
,,Clasp Type,Box Clasp with Safety Lock,,,
,,Head Type,Prong Basket Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJBR 203 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut North-South Tennis Bracelet,,ASSENT STONES,
,,Category,Tennis Bracelet,,TOTAL WEIGHT ,Approx. 7.75ct
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Bracelet Style,Classic Tennis Bracelet,,,
,,Bracelet Type,Flexible Link Bracelet,,,
,,Stone Orientation,North-South,,,
,,Bracelet Length,7 inch,,,
,,Clasp Type,Box Clasp with Safety Lock,,,
,,Head Type,Prong Basket Setting,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJBR 204 Marquise,,,,,
,,,,,,
,,Product Name,Marquise Cut East-West Tennis Bracelet,,ASSENT STONES,
,,Category,Tennis Bracelet,,TOTAL WEIGHT ,Approx. 7.8ct
,,Metal Colour,Yellow Gold,,SETTING ,Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Marquise Cut,,CLARITY,VVS/VS
,,Main Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Bracelet Style,Classic Tennis Bracelet,,,
,,Bracelet Type,Flexible Link Bracelet,,,
,,Stone Orientation,East-West,,,
,,Bracelet Length,7 inch,,,
,,Clasp Type,Box Clasp with Safety Lock,,,
,,Head Type,Prong Basket Setting,,,
,,Finish,High Polish,,,`;

const SECTION_NAMES = new Set([
  '3STONE RING',
  'ART DECO RING',
  'colour stone RING',
  'ETERNITY RING',
  'HALO RING',
  'PLAIN SOLITAR RING',
  'SIDE STONE RING',
  'TOI MOI RING',
  'halo pendant',
  'earring',
  'bracelet',
]);

function normalizeAccentKey(k) {
  const clean = String(k || '').trim().toUpperCase();
  if (clean === 'TOTAL WEIGHT') return 'Total Weight';
  if (clean === 'SETTING') return 'Setting';
  if (clean === 'COLOR') return 'Color';
  if (clean === 'CLARITY') return 'Clarity';
  return String(k || '').trim();
}

function normalizeValue(key, val) {
  const trimmed = String(val || '').trim();
  if (key === 'Product Name' && trimmed.toLowerCase() === 'art deco ring') {
    return 'Art Deco Ring';
  }
  if (key === 'Finish' && trimmed === 'High Polis') {
    return 'High Polish';
  }
  return trimmed;
}

function parseSheetCsv(csv) {
  const lines = csv.split(/\r?\n/);
  let currentSection = '';
  let currentBlock = null;
  const blocks = [];

  for (const line of lines) {
    const cols = line.split(',');
    // pad to 7
    while (cols.length < 7) cols.push('');
    const c1 = (cols[1] || '').trim();
    const c2 = (cols[2] || '').trim();
    const c3 = (cols[3] || '').trim();
    const c5 = (cols[5] || '').trim();
    const c6 = (cols[6] || '').trim();

    // Check section header in cols[1], cols[2], or cols[3]
    const possibleSection = c1 || c2 || c3;
    if (!c5 && !c6 && SECTION_NAMES.has(possibleSection) && (!c2 || !c3)) {
      currentSection = possibleSection;
      currentBlock = null;
      continue;
    }

    // Check product SKU header in cols[1]
    if (c1 && !c2 && !c3 && !c5 && !c6) {
      currentBlock = {
        section: currentSection,
        rawCode: c1,
        productInformation: {},
        accentStones: {},
      };
      blocks.push(currentBlock);
      continue;
    }

    if (!currentBlock) continue;

    if (c2 && c3) {
      currentBlock.productInformation[c2] = normalizeValue(c2, c3);
    }

    if (c5 && c6 && c5.toUpperCase() !== 'ASSENT STONES') {
      currentBlock.accentStones[normalizeAccentKey(c5)] = c6;
    }
  }

  return blocks;
}

function normalizeStr(s) {
  return String(s || '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function resolveSlug(block, seenCounts) {
  const { section, rawCode, productInformation } = block;
  const prodName = productInformation['Product Name'] || '';

  // Special duplicate/typo disambiguations from the sheet
  if (section === 'colour stone RING' && rawCode === 'PJR 551 Emerald CS') {
    if (prodName.toLowerCase().includes('marquise')) {
      return 'pjr-553-marquise-cs';
    }
    return 'pjr-551-emerald-cs';
  }

  if (section === 'ETERNITY RING' && rawCode === 'PJR 594 Round') {
    if (prodName.toLowerCase().includes('full eternity')) {
      return 'pjr-601-round-full';
    }
    return 'pjr-594-round';
  }

  if (section === 'halo pendant' && rawCode === 'PJR 594 Round') {
    return 'pjp-111-blue-cs';
  }

  if (rawCode === 'GRG-OV-23-3D') {
    return 'grg-ov-23';
  }

  if (rawCode === 'PJR 605 Round Full Et Double') {
    return 'pjr-605-round-full-eternity';
  }

  return null;
}

async function main() {
  const blocks = parseSheetCsv(RAW_CSV);
  console.log(`Parsed ${blocks.length} product blocks from sheet.`);

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  const matchedSlugs = new Set();
  const sheetDataBySlug = new Map();

  for (const block of blocks) {
    let prod = null;
    const explicitSlug = resolveSlug(block);
    if (explicitSlug) {
      prod = productsJson.find((p) => p.slug === explicitSlug);
    }

    if (!prod) {
      const normCode = normalizeStr(block.rawCode);
      prod = productsJson.find(
        (p) =>
          normalizeStr(p.sku) === normCode ||
          normalizeStr(p.slug) === normCode ||
          normalizeStr(p.name) === normCode
      );
    }

    if (!prod) {
      throw new Error(`Could not match sheet product: section="${block.section}", rawCode="${block.rawCode}"`);
    }

    if (matchedSlugs.has(prod.slug)) {
      throw new Error(`Duplicate match for slug "${prod.slug}" from rawCode="${block.rawCode}"`);
    }

    matchedSlugs.add(prod.slug);
    sheetDataBySlug.set(prod.slug, {
      productInformation: block.productInformation,
      accentStones: block.accentStones,
    });
  }

  console.log(`All ${matchedSlugs.size} sheet entries matched uniquely to products.json!`);

  let sheetUpdatedCount = 0;
  let clearedNonSheetCount = 0;

  const updatedJson = productsJson.map((p) => {
    const stoneShape = p.specifications?.stone_shape || null;
    const sheetDetails = sheetDataBySlug.get(p.slug);

    if (sheetDetails) {
      sheetUpdatedCount++;
      const displayName = sheetDetails.productInformation['Product Name'] || p.name;
      const productDetails = {
        productInformation: sheetDetails.productInformation,
        accentStones: sheetDetails.accentStones,
      };
      return {
        ...p,
        name: displayName,
        productDetails,
        specifications: {
          ...(stoneShape ? { stone_shape: stoneShape } : {}),
          productInformation: sheetDetails.productInformation,
          accentStones: sheetDetails.accentStones,
          productDetails,
        },
      };
    } else {
      clearedNonSheetCount++;
      // Keep original SKU/code name if product had dummy productDetails removed
      const cleanName = p.sku || p.name;
      return {
        ...p,
        name: cleanName,
        productDetails: null,
        specifications: {
          ...(stoneShape ? { stone_shape: stoneShape } : {}),
        },
      };
    }
  });

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(updatedJson, null, 2)}\n`, 'utf8');
  console.log(`Saved ${PRODUCTS_JSON_PATH}: ${sheetUpdatedCount} with sheet details, ${clearedNonSheetCount} non-sheet cleared.`);

  // Now update PostgreSQL database via Prisma
  console.log('Syncing changes to PostgreSQL database...');
  let dbUpdated = 0;
  for (const item of updatedJson) {
    const dbProduct = await withDbRetry(() =>
      prisma.product.findUnique({
        where: { slug: item.slug },
        select: { id: true, name: true },
      })
    );

    if (!dbProduct) {
      console.warn(`DB skip (not found): ${item.slug}`);
      continue;
    }

    await withDbRetry(() =>
      prisma.product.update({
        where: { id: dbProduct.id },
        data: { name: item.name },
      })
    );

    const sku = `${item.slug}-default`;
    await withDbRetry(() =>
      prisma.productVariant.upsert({
        where: { sku },
        update: {
          specifications: JSON.stringify(item.specifications),
        },
        create: {
          productId: dbProduct.id,
          sku,
          price: item.price || 0,
          comparePrice: item.comparePrice || null,
          metal: item.metal || '',
          size: item.size || '',
          stock: item.stock || 10,
          specifications: JSON.stringify(item.specifications),
        },
      })
    );

    dbUpdated++;
    if (dbUpdated % 25 === 0) {
      console.log(`DB synced ${dbUpdated}/${updatedJson.length}...`);
    }
  }

  console.log(`DB sync complete: ${dbUpdated} products updated.`);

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

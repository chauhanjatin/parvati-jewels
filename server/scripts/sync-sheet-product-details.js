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
,PJP 111 Blue CS,,,,,
,,,,,,
,,Product Name,Emerald Cut Blue Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 3.32CT
,,Metal Colour,White Gold / Platinum,,SETTING ,Bezel / Channel Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Baguette / Trapezoid Cut,,,
,,Side Stones Color,Blue,,,
,,Setting Type,Bezel / Channel Setting,,,
,,Pendant Style,Art Deco Halo,,,
,,Bail Type,Plain Polished Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 111 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Art Deco Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 3.32CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Channel Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Baguette / Trapezoid Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Channel Setting,,,
,,Pendant Style,Art Deco Halo,,,
,,Bail Type,Plain Polished Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP 202 Cushion,,,,,
,,,,,,
,,Product Name,Cushion Cut Classic Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 717CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Cushion Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 203 Cushion,,,,,
,,,,,,
,,Product Name,Cushion Cut Floral Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 717CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Cushion Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Prong Setting,,,
,,Pendant Style,Floral Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP 204 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Classic Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 74CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / PAVE Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP 205 Emerald,,,,,
,,,,,,
,,Product Name,Emerald Cut Floral Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 74CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Prong Setting,,,
,,Pendant Style,Floral Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 206 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Classic Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 0.395CT
,,Metal Colour,Yellow Gold,,SETTING ,PRONG / PAVE SETTING
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Stone Orientation,North–South (Vertical),,,
,,Gallery Style,Open Gallery,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP 207 Oval,,,,,
,,,,,,
,,Product Name,Oval Cut Floral Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 0.395CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Prong Setting,,,
,,Pendant Style,Floral Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 208 Pear,,,,,
,,,,,,
,,Product Name,Pear Cut Classic Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 0.455CT
,,Metal Colour,Yellow Gold,,SETTING ,PRONG / PAVE SETTING
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP 209 Pear,,,,,
,,,,,,
,,Product Name,Pear Cut Floral Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 0.455CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Prong Setting,,,
,,Pendant Style,Floral Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,PJP 210 Round,,,,,
,,,,,,
,,Product Name,Round Cut Classic Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 0.46CT
,,Metal Colour,Yellow Gold,,SETTING ,PRONG / PAVE SETTING
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 211 Round,,,,,
,,,,,,
,,Product Name,Round Cut Floral Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 0.46CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Prong Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Round Brilliant Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Prong Setting,,,
,,Pendant Style,Floral Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP140,,,,,
,,,,,,
,,Product Name,Oval Cut Vintage Art Deco Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 0.699CT
,,Metal Colour,Yellow Gold,,SETTING ,Bezel / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,White,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Bezel / Pavé Setting,,,
,,Pendant Style,Vintage Art Deco Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,PJP144,,,,,
,,,,,,
,,Product Name,Heart Cut Blue Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 6.33CT
,,Metal Colour,White Gold / Platinum,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Heart Cut,,CLARITY,VVS/VS
,,Main Stone Color,Deep Blue,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Heart Halo,,,
,,Bail Type,Plain Round Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,GPD-1RAD-150,,,,,
,,,,,,
,,Product Name,Emerald Cut Green Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.261CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Emerald Cut,,CLARITY,VVS/VS
,,Main Stone Color,Green,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,GPD-1OV-133,,,,,
,,,,,,
,,Product Name,Oval Cut Pink Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.224CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,Pink,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,GPD-1OV-134,,,,,
,,,,,,
,,Product Name,Oval Cut Pink Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.204CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,Pink,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,GPD-1OV-136,,,,,
,,,,,,
,,Product Name,Oval Cut Yellow Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.064CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,Yellow,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,GPD-1OV-145,,,,,
,,,,,,
,,Product Name,Oval Cut Yellow Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.821CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,Yellow,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,GPD-1OV-149,,,,,
,,,,,,
,,Product Name,Oval Cut Green Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.281CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,Green,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,,,,
,GPD-1OV-154,,,,,
,,,,,,
,,Product Name,Oval Cut Yellow Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.083CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,Yellow,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,GPD-1PE-146,,,,,
,,,,,,
,,Product Name,Oval Cut Yellow Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.253CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Oval Cut,,CLARITY,VVS/VS
,,Main Stone Color,Yellow,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,GPD-1PE-147,,,,,
,,,,,,
,,Product Name,Pear Cut Green Gemstone Halo Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 1.223CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Main Stone,Pear Cut,,CLARITY,VVS/VS
,,Main Stone Color,Green,,,
,,Side Stone Shape,Round Cut,,,
,,Side Stones Color,White,,,
,,Setting Type,Prong / Pavé Setting,,,
,,Pendant Style,Classic Halo,,,
,,Bail Type,Stone Set Decorative Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,,,CROSS PENDANT,,,
,,,,,,
,,,,,,
,PJP 53 CROSS,,,,,
,,,,,,
,,Product Name,Saint Benedict Jesus Crucifix Cross Pendant,,ASSENT STONES,
,,Category,Religious Pendant,,TOTAL WEIGHT ,0
,,Gender,Unisex,,SETTING ,NONE
,,Metal Colour,Yellow Gold,,COLOR,N/A
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,CLARITY,N/A
,,Pendant Shape,Cross,,,
,,Pendant Style,Religious Crucifix,,,
,,Design,Jesus Christ with Saint Benedict Medal,,,
,,Stone Type,No Stone,,,
,,Setting Type,None,,,
,,Bail Type,Plain Tapered Bail,,,
,,Finish,High Polish with Engraved Detailing,,,
,,Chain Type,Heavy-Duty Chain (Recommended),,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Clasp Type,Heavy-Duty Trigger Clasp (Recommended),,,
,,,,,,
,,,,,,
,,,,,,
,PJP 212 Round,,,,,
,,,,,,
,,Product Name,Round Cut Diamond Cross Pendant Necklace,,ASSENT STONES,
,,Category,Pendant Necklace,,TOTAL WEIGHT ,Approx. 0.29-1.10CT
,,Metal Colour,Yellow Gold,,SETTING ,Prong / Pavé Setting
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,COLOR,DE
,,Stone Shape,Round Brilliant Cut,,CLARITY,VVS/VS
,,Stone Color,White,,,
,,Color Grade,DE,,,
,,Clarity,VVS/VS,,,
,,Setting Type,Prong Setting,,,
,,Pendant Shape,Cross,,,
,,Pendant Style,Religious Diamond Cross,,,
,,Bail Type,Hidden Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inches (45.72 cm),,,
,,Chain Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Chain Weight 9KT,1.89 GM,,,
,,Chain Weight 14KT,2.20 GM,,,
,,Chain Weight 18KT,2.63 GM,,,
,,Chain Weight Platinum,3.43 GM,,,
,,Clasp Type,Trigger Clasp,,,
,,Finish,High Polish,,,
,,,,,,
,,,,,,
,PJP 213 LC1,,,,,
,,,,,,
,,Product Name,Round Diamond Ribbon Cross Pendant,,ASSENT STONES,
,,Product Code,PJP 213 LC1,,TOTAL WEIGHT ,Approx. 0.24CT
,,Product Type,Pendant Necklace,,SETTING ,Prong / Pavé Setting
,,Design Style,Ribbon Cross,,COLOR,DE
,,Pendant Shape,Cross,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Setting Type,Prong & Pavé Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 213 LC2,,,,,
,,,,,,
,,Product Name,Pavé Diamond Ribbon Cross Pendant,,ASSENT STONES,
,,Product Code,PJP 213 LC2,,TOTAL WEIGHT ,Approx. 0.21CT
,,Product Type,Pendant Necklace,,SETTING ,Prong / Pavé Setting
,,Design Style,Twisted Ribbon Cross,,COLOR,DE
,,Pendant Shape,Cross,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Setting Type,Pavé Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 213 LC3,,,,,
,,,,,,
,,Product Name,Plain Polished Ribbon Cross Pendant,,ASSENT STONES,
,,Product Code,PJP 213 LC3,,TOTAL WEIGHT ,0.00CT
,,Product Type,Pendant Necklace,,SETTING ,Not Applicable
,,Design Style,Twisted Ribbon Cross,,COLOR,N/A
,,Pendant Shape,Cross,,CLARITY,N/A
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,No Stone,,,
,,Setting Type,Not Applicable,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,PJP 213 LC4,,,,,
,,,,,,
,,Product Name,Solitaire Diamond Ribbon Cross Pendant,,ASSENT STONES,
,,Product Code,PJP 213 LC4,,TOTAL WEIGHT ,Approx. 0.07.CT
,,Product Type,Pendant Necklace,,SETTING ,Prong Setting
,,Design Style,Twisted Ribbon Cross,,COLOR,DE
,,Pendant Shape,Cross,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Setting Type,Prong Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,,,,,,
,,,,,,
,PJP 215 A15 (1),,,,,
,,,,,,
,,Product Name,Round Diamond Classic Cross Pendant,,ASSENT STONES,
,,Product Code,PJP 215 A15 (1),,TOTAL WEIGHT ,Approx. 0.114 CT
,,Product Type,Pendant Necklace,,SETTING ,Prong Setting
,,Design Style,Classic Diamond Cross,,COLOR,DE
,,Pendant Shape,Cross,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Setting Type,Prong Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,PJP 215 A15 (2),,,,,
,,,,,,
,,Product Name,Round Diamond Classic Cross Pendant,,ASSENT STONES,
,,Product Code,PJP 215 A15 (2),,TOTAL WEIGHT ,Approx. 0.144 CT
,,Product Type,Pendant Necklace,,SETTING ,Prong Setting
,,Design Style,Classic Diamond Cross,,COLOR,DE
,,Pendant Shape,Cross,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Setting Type,Prong Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,PJP 215 A15 (3),,,,,
,,,,,,
,,Product Name,Round Diamond Classic Cross Pendant,,ASSENT STONES,
,,Product Code,PJP 215 A15 (3),,TOTAL WEIGHT ,Approx. 0.18CT
,,Product Type,Pendant Necklace,,SETTING ,Prong Setting
,,Design Style,Classic Diamond Cross,,COLOR,DE
,,Pendant Shape,Cross,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Setting Type,Prong Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,PJP101 christopher,,,,,
,,,,,,
,,Product Name,Saint Christopher Round Diamond Medallion Pendant,,ASSENT STONES,
,,Product Code,Not Provided,,TOTAL WEIGHT ,Approx. 0.148CT
,,Product Type,Pendant Necklace,,SETTING ,Bead Setting
,,Design Style,Religious Medallion,,COLOR,DE
,,Pendant Shape,Round,,CLARITY,VVS/VS
,,Pendant Size,15 mm,,,
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish & Textured Relief,,,
,,Setting Type,Bead Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,,,,,,
,PJP110,,,,,
,,,,,,
,,Product Name,Saint Christopher Round Diamond Medallion Pendant,,ASSENT STONES,
,,Product Code,Not Provided,,TOTAL WEIGHT ,Approx. 0.148CT
,,Product Type,Pendant Necklace,,SETTING ,Bead Setting
,,Design Style,Religious Medallion,,COLOR,DE
,,Pendant Shape,Round,,CLARITY,VVS/VS
,,Pendant Size,15 mm,,,
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish & Textured Relief,,,
,,Setting Type,Bead Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,,,JESUS PANDENT,,,
,,,,,,
,,,,,,
,PJP3,,,,,
,,,,,,
,,Product Name,Jesus Christ Crown of Thorns Pendant,,ASSENT STONES,
,,Product Code,PJP 3,,TOTAL WEIGHT ,Approx. 0.00CT
,,Product Type,Pendant Necklace,,SETTING ,NONE
,,Design Style,Religious Sculpted Portrait,,COLOR,N/A
,,Pendant Shape,Jesus Christ Head,,CLARITY,N/A
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish & Textured Relief,,,
,,Stone Type,No Stone,,,
,,Setting Type,Not Applicable,,,
,,Bail Type,Plain Loop Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Length,18 Inch,,,
,,Clasp Type,Trigger Clasp,,,
,,Chain Finish,High Polish,,,
,,Chain Weight (9KT),1.89 GM,,,
,,Chain Weight (14KT),2.20 GM,,,
,,Chain Weight (18KT),2.63 GM,,,
,,Chain Weight (Platinum),3.43 GM,,,
,,,,,,
,,,,,,
,,,TWO STONE PANDNET,,,
,,,,,,
,,,,,,
,GPD-1MX-66,,,,,
,,,,,,
,,Product Name,Oval & Pear Emerald Toi et Moi Pendant,,ASSENT STONES,
,,Product Code,GPD-1MX-68,,TOTAL WEIGHT ,Approx. 2.08CT
,,Product Type,Pendant Necklace,,SETTING ,Bezel Setting
,,Design Style,Toi et Moi,,COLOR,DE
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,CLARITY,VVS/VS
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Green Emerald (to be confirmed),,,
,,Stone Shape,Oval & Pear,,,
,,Stone Color,Green,,,
,,Setting Type,Bezel Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,GPD-1MX-139,,,,,
,,,,,,
,,Product Name,Princess Cut Blue & Green Gemstone Pendant,,ASSENT STONES,
,,Product Code,GPD-1MX-139,,TOTAL WEIGHT ,Approx. 1.95CT
,,Product Type,Pendant Necklace,,SETTING ,Bezel Setting
,,Design Style,Two Stone Vertical Drop,,COLOR,DE
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,CLARITY,VVS/VS
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Blue & Green Gemstone,,,
,,Stone Shape,Princess Cut,,,
,,Stone Color,Blue & Green,,,
,,Setting Type,Bezel Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,,,,,,
,GPD-1MX-140,,,,,
,,,,,,
,,Product Name,Emerald & Pear Cut Toi et Moi Pendant,,ASSENT STONES,
,,Product Code,GPD-1MX-140,,TOTAL WEIGHT ,Approx. 1.77CT
,,Product Type,Pendant Necklace,,SETTING ,Bezel Setting
,,Design Style,Toi et Moi – Two Stone,,COLOR,DE
,,Metal Type,Gold / Platinum,,CLARITY,VVS/VS
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Emerald & Diamond (to be confirmed),,,
,,Stone Shape,Emerald Cut & Pear Cut,,,
,,Stone Color,Green & White,,,
,,Diamond Color Grade,D-E,,,
,,Diamond Clarity,VVS/VS,,,
,,Setting Type,Bezel Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,GPD-1MX-141,,,,,
,,,,,,
,,Product Name,Heart & Pear Cut Two Stone Drop Pendant,,ASSENT STONES,
,,Product Code,GPD-1MX-141,,TOTAL WEIGHT ,Approx. 1.74CT
,,Product Type,Pendant Necklace,,SETTING ,Prong Setting
,,Design Style,Two Stone Dangle Drop,,COLOR,DE
,,Metal Type,Gold / Platinum,,CLARITY,VVS/VS
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Diamond & Blue Gemstone,,,
,,Stone Shape,Heart Cut & Pear Cut,,,
,,Stone Color,White & Blue,,,
,,Diamond Color Grade,D-E,,,
,,Diamond Clarity,VVS/VS,,,
,,Setting Type,Prong Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,GPD-1MX-142,,,,,
,,,,,,
,,Product Name,Round & Pear Cut Two Stone Bezel Pendant,,ASSENT STONES,
,,Product Code,GPD-1MX-142,,TOTAL WEIGHT ,Approx. 1.19CT
,,Product Type,Pendant Necklace,,SETTING ,Bezel Setting
,,Design Style,Two Stone Vertical Drop,,COLOR,DE
,,Metal Type,Gold / Platinum,,CLARITY,VVS/VS
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Pink & Blue Gemstone,,,
,,Stone Shape,Round Cut & Pear Cut,,,
,,Stone Color,Pink & Blue,,,
,,Setting Type,Bezel Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,GPD-1MX-159,,,,,
,,,,,,
,,Product Name,Oval & Pear Cut Emerald Toi et Moi Pendant,,ASSENT STONES,
,,Product Code,GPD-1MX-159,,TOTAL WEIGHT ,Approx. 2.08CT
,,Product Type,Pendant Necklace,,SETTING ,Bezel Setting
,,Design Style,Toi et Moi – Two Stone,,COLOR,DE
,,Metal Type,Gold / Platinum,,CLARITY,VVS/VS
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Green Emerald (to be confirmed),,,
,,Stone Shape,Oval Cut & Pear Cut,,,
,,Stone Color,Green,,,
,,Setting Type,Bezel Setting,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,,,SINGLE STONE PENDANT,,,
,,,,,,
,GPD-1ECU-107,,,,,
,,,,,,
,,Product Name,Elongated Cushion Cut Pink Solitaire Pendant,,ASSENT STONES,
,,Product Code,GPD-1ECU-107,,TOTAL WEIGHT ,Approx. 3.02CT
,,Reference Code,PD-1ECU-118-Y,,SETTING ,Bezel Setting
,,Product Type,Pendant Necklace,,COLOR,DE
,,Design Style,East-West Solitaire,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Pink Gemstone,,,
,,Stone Shape,Elongated Cushion Cut,,,
,,Stone Color,Pink,,,
,,Setting Type,Bezel Setting,,,
,,Bail Type,Hinged Enhancer Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,GPD-1ECU-108,,,,,
,,,,,,
,,Product Name,Elongated Cushion Cut Pink Solitaire Pendant,,ASSENT STONES,
,,Product Code,GPD-1ECU-108,,TOTAL WEIGHT ,Approx. 4.03CT
,,Reference Code,PD-1ECU-116-Y,,SETTING ,Bezel Setting
,,Product Type,Pendant Necklace,,COLOR,DE
,,Design Style,East-West Solitaire,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Pink Gemstone,,,
,,Stone Shape,Elongated Cushion Cut,,,
,,Stone Color,Pink,,,
,,Setting Type,Bezel Setting,,,
,,Bail Type,Hinged Enhancer Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,GPD-1ECU-109,,,,,
,,,,,,
,,Product Name,Elongated Cushion Cut Pink Solitaire Pendant,,ASSENT STONES,
,,Product Code,GPD-1ECU-109,,TOTAL WEIGHT ,Approx. 2.56CT
,,Reference Code,PD-1ECU-117-Y,,SETTING ,Bezel Setting
,,Product Type,Pendant Necklace,,COLOR,DE
,,Design Style,East-West Solitaire,,CLARITY,VVS/VS
,,Metal Type,Gold / Platinum,,,
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Pink Gemstone,,,
,,Stone Shape,Elongated Cushion Cut,,,
,,Stone Color,Pink,,,
,,Setting Type,Bezel Setting,,,
,,Bail Type,Hinged Enhancer Bail,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,GPD-1EM-162,,,,,
,,,,,,
,,Product Name,Emerald Cut Blue Solitaire Pendant,,ASSENT STONES,
,,Product Code,GPD-1EM-162,,TOTAL WEIGHT ,Approx. 1.0CT
,,Product Type,Pendant Necklace,,SETTING ,Bezel Setting
,,Design Style,East-West Solitaire,,COLOR,DE
,,Metal Type,Gold / Platinum,,CLARITY,VVS/VS
,,Metal Purity,9KT / 14KT / 18KT / Platinum,,,
,,Metal Color,Yellow Gold / White Gold / Rose Gold / Platinum,,,
,,Metal Finish,High Polish,,,
,,Stone Type,Blue Gemstone,,,
,,Stone Shape,Emerald Cut,,,
,,Stone Color,Blue,,,
,,Setting Type,Stepped Bezel Setting,,,
,,Bail Type,Double Side Loop,,,
,,Chain Type,Cable Chain,,,
,,Chain Metal,9KT / 14KT / 18KT / Platinum,,,
,,Chain Length,18 Inch,,,
,,Chain Finish,High Polish,,,
,,Clasp Type,Trigger Clasp,,,
,,9KT Chain Weight,1.89 GM,,,
,,14KT Chain Weight,2.20 GM,,,
,,18KT Chain Weight,2.63 GM,,,
,,Platinum Chain Weight,3.43 GM,,,
,,,,,,
,,,,,,
,,earring,HALO EARRING,,,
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
  'CROSS PENDANT',
  'JESUS PANDENT',
  'TWO STONE PANDNET',
  'SINGLE STONE PENDANT',
  'earring',
  'HALO EARRING',
  'bracelet',
]);

const PENDANT_SECTION_TO_SUBCAT = {
  'halo pendant': 'halo-pendant',
  'CROSS PENDANT': 'cross-pendant',
  'JESUS PANDENT': 'jesus-pendant',
  'TWO STONE PANDNET': 'two-stone-pendant',
  'SINGLE STONE PENDANT': 'single-stone-pendant',
};

const DUMMY_PENDANT_IMAGES = [
  '/assets/dummy-data/pendant1.webp',
  '/assets/dummy-data/pendant2.webp',
  '/assets/dummy-data/pendant3.webp',
  '/assets/dummy-data/pendant4.webp',
  '/assets/dummy-data/pendant5.webp',
  '/assets/dummy-data/pendant6.webp',
  '/assets/dummy-data/pendant7.webp',
  '/assets/dummy-data/pendant8.webp',
  '/assets/dummy-data/pendant9.webp',
  '/assets/dummy-data/pendant10.webp',
];

function inferStoneShape(info) {
  const combined = `${info['Stone Shape'] || ''} ${info['Main Stone'] || ''} ${info['Product Name'] || ''}`.toLowerCase();
  if (combined.includes('oval')) return 'Oval';
  if (combined.includes('emerald')) return 'Emerald';
  if (combined.includes('princess')) return 'Princess';
  if (combined.includes('cushion')) return 'Cushion';
  if (combined.includes('radiant')) return 'Radiant';
  if (combined.includes('marquise')) return 'Marquise';
  if (combined.includes('asscher')) return 'Asscher';
  if (combined.includes('pear')) return 'Pear';
  if (combined.includes('heart')) return 'Heart';
  return 'Round';
}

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
    while (cols.length < 7) cols.push('');
    const c1 = (cols[1] || '').trim();
    const c2 = (cols[2] || '').trim();
    const c3 = (cols[3] || '').trim();
    const c5 = (cols[5] || '').trim();
    const c6 = (cols[6] || '').trim();

    // Check section header (including `,,earring,HALO EARRING,,,`)
    if (!c1 && !c5 && !c6 && SECTION_NAMES.has(c2)) {
      currentSection = c2;
      currentBlock = null;
      continue;
    }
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

function makeSlug(rawCode) {
  return String(rawCode || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function resolveSlug(block) {
  const { section, rawCode, productInformation } = block;
  const prodName = productInformation['Product Name'] || '';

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

function dummyGalleryForIndex(idx) {
  const primary = DUMMY_PENDANT_IMAGES[idx % DUMMY_PENDANT_IMAGES.length];
  const img2 = DUMMY_PENDANT_IMAGES[(idx + 1) % DUMMY_PENDANT_IMAGES.length];
  const img3 = DUMMY_PENDANT_IMAGES[(idx + 2) % DUMMY_PENDANT_IMAGES.length];
  return { primary, additional: [img2, img3] };
}

function dummyFallbackForCategory(category) {
  const c = String(category || '').toLowerCase();
  if (c.includes('pendant')) return '/assets/dummy-data/pendant1.webp';
  if (c.includes('earring')) return '/assets/dummy-data/earring1.webp';
  if (c.includes('bracelet')) return '/assets/dummy-data/bracelet1.webp';
  if (c.includes('necklace')) return '/assets/dummy-data/necklace1.webp';
  return '/assets/dummy-data/ring1.webp';
}

async function main() {
  const blocks = parseSheetCsv(RAW_CSV);
  console.log(`Parsed ${blocks.length} product blocks from sheet.`);

  const productsJson = JSON.parse(fs.readFileSync(PRODUCTS_JSON_PATH, 'utf8'));
  let nextJsonId = Math.max(0, ...productsJson.map((p) => Number(p.id) || 0)) + 1;
  const matchedSlugs = new Set();
  const sheetDataBySlug = new Map();
  let createdNewCount = 0;
  let dummyImgCounter = 0;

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

    // Create new pendant products that are in the sheet but not yet in products.json
    if (!prod && PENDANT_SECTION_TO_SUBCAT[block.section]) {
      const subCategory = PENDANT_SECTION_TO_SUBCAT[block.section];
      const slug = makeSlug(block.rawCode);
      const skuVal =
        block.productInformation['Product Code'] &&
        block.productInformation['Product Code'] !== 'Not Provided' &&
        block.rawCode === 'PJP3'
          ? block.productInformation['Product Code']
          : block.rawCode;
      const gallery = dummyGalleryForIndex(dummyImgCounter++);
      const stoneShape = inferStoneShape(block.productInformation);

      prod = {
        id: nextJsonId++,
        name: block.productInformation['Product Name'] || skuVal,
        slug,
        category: 'pendants',
        subCategory,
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
        image: gallery.primary,
        additionalImages: gallery.additional,
        specifications: {
          stone_shape: stoneShape,
        },
        productDetails: null,
        sku: skuVal,
      };
      productsJson.push(prod);
      createdNewCount++;
      console.log(`Created new pendant in catalog: "${slug}" (${subCategory}) -> dummy image ${gallery.primary}`);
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

  console.log(`All ${matchedSlugs.size} sheet entries matched/created (${createdNewCount} new pendants)!`);

  let sheetUpdatedCount = 0;
  let clearedNonSheetCount = 0;
  let fixedImageCount = 0;

  const updatedJson = productsJson.map((p) => {
    const stoneShape = p.specifications?.stone_shape || null;
    const sheetDetails = sheetDataBySlug.get(p.slug);

    // Ensure image always resolves cleanly (normalize ../assets/ or assign dummy fallback if missing)
    let img = p.image || '';
    if (img.startsWith('../assets/')) {
      img = '/assets/' + img.slice('../assets/'.length);
    }
    const diskCheck = img ? path.join(__dirname, '..', '..', 'public', img.replace(/^\//, '')) : '';
    if (!img || !fs.existsSync(diskCheck)) {
      img = dummyFallbackForCategory(p.category);
      fixedImageCount++;
    }

    let addImgs = Array.isArray(p.additionalImages) ? p.additionalImages : [];
    addImgs = addImgs.map((a) => (a && a.startsWith('../assets/') ? '/assets/' + a.slice('../assets/'.length) : a));
    if (addImgs.length === 0 && img.includes('pendant1.webp')) {
      addImgs = ['/assets/dummy-data/pendant2.webp', '/assets/dummy-data/pendant3.webp'];
    }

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
        image: img,
        additionalImages: addImgs,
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
      const cleanName = p.sku || p.name;
      return {
        ...p,
        name: cleanName,
        image: img,
        additionalImages: addImgs,
        productDetails: null,
        specifications: {
          ...(stoneShape ? { stone_shape: stoneShape } : {}),
        },
      };
    }
  });

  fs.writeFileSync(PRODUCTS_JSON_PATH, `${JSON.stringify(updatedJson, null, 2)}\n`, 'utf8');
  console.log(`Saved ${PRODUCTS_JSON_PATH}: ${sheetUpdatedCount} with sheet details, ${clearedNonSheetCount} non-sheet cleared, ${fixedImageCount} missing images assigned dummy.`);

  // Ensure Categories exist in PostgreSQL (including jesus-pendant)
  console.log('Ensuring categories & syncing products to PostgreSQL database...');
  const pendantParent = await withDbRetry(() =>
    prisma.category.findUnique({ where: { slug: 'pendant' } })
  );
  if (pendantParent) {
    await withDbRetry(() =>
      prisma.category.upsert({
        where: { slug: 'jesus-pendant' },
        update: { name: 'Jesus Pendant', parentId: pendantParent.id },
        create: {
          slug: 'jesus-pendant',
          name: 'Jesus Pendant',
          parentId: pendantParent.id,
          status: true,
        },
      })
    );
  }

  const allCategories = await withDbRetry(() => prisma.category.findMany());
  const catIdBySlug = new Map(allCategories.map((c) => [c.slug, c.id]));

  let dbUpdated = 0;
  let dbCreated = 0;

  for (const item of updatedJson) {
    let targetCategorySlug = item.subCategory || item.category;
    if (targetCategorySlug === 'pendants') targetCategorySlug = 'pendant';
    if (targetCategorySlug === 'necklaces') targetCategorySlug = 'necklace';
    const categoryId = catIdBySlug.get(targetCategorySlug);

    let dbProduct = await withDbRetry(() =>
      prisma.product.findUnique({
        where: { slug: item.slug },
        include: { images: true },
      })
    );

    if (!dbProduct) {
      if (!categoryId) {
        console.warn(`DB skip create (unknown category "${targetCategorySlug}"): ${item.slug}`);
        continue;
      }
      dbProduct = await withDbRetry(() =>
        prisma.product.create({
          data: {
            categoryId,
            name: item.name,
            slug: item.slug,
            brand: 'Parvati Jewels',
            isBestseller: Boolean(item.isBestseller),
            isFeatured: Boolean(item.isFeatured),
            status: true,
          },
          include: { images: true },
        })
      );

      // Insert dummy images for newly created product
      await withDbRetry(() =>
        prisma.productImage.create({
          data: {
            productId: dbProduct.id,
            imageUrl: item.image,
            isPrimary: true,
            sortOrder: 1,
            altText: item.name,
          },
        })
      );
      for (let i = 0; i < (item.additionalImages || []).length; i++) {
        await withDbRetry(() =>
          prisma.productImage.create({
            data: {
              productId: dbProduct.id,
              imageUrl: item.additionalImages[i],
              isPrimary: false,
              sortOrder: i + 2,
              altText: `${item.name} - ${i + 2}`,
            },
          })
        );
      }
      dbCreated++;
    } else {
      await withDbRetry(() =>
        prisma.product.update({
          where: { id: dbProduct.id },
          data: { name: item.name },
        })
      );

      // If existing DB product has no images, attach dummy image(s)
      if (!dbProduct.images || dbProduct.images.length === 0) {
        await withDbRetry(() =>
          prisma.productImage.create({
            data: {
              productId: dbProduct.id,
              imageUrl: item.image,
              isPrimary: true,
              sortOrder: 1,
              altText: item.name,
            },
          })
        );
        for (let i = 0; i < (item.additionalImages || []).length; i++) {
          await withDbRetry(() =>
            prisma.productImage.create({
              data: {
                productId: dbProduct.id,
                imageUrl: item.additionalImages[i],
                isPrimary: false,
                sortOrder: i + 2,
                altText: `${item.name} - ${i + 2}`,
              },
            })
          );
        }
      }
    }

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
          stock: item.stock || 20,
          specifications: JSON.stringify(item.specifications),
        },
      })
    );

    dbUpdated++;
    if (dbUpdated % 25 === 0) {
      console.log(`DB synced ${dbUpdated}/${updatedJson.length}...`);
    }
  }

  console.log(`DB sync complete: ${dbUpdated} products synced (${dbCreated} newly created).`);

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

/* Weekly data file for the Inventory & Supply Chain Dashboard.
   Each week, replace this file only. index.html does not change.
   Sections: REPORT (dates), DATA (products per brand), UPDATES (key changes), NOTES (data checks). */
/* ===== EDIT THIS DATA EACH WEEK ===== */
var REPORT = { week: "Week of Dec 4, 2026", today: "2026-12-04", preparedBy: "Niera Z.", source: "FBA snapshot Dec 3, Weekly OrKo Inventory Report, Orko Restock Report, OrKo Shipment Tracker" };
var STAGES = ["Recommended","Approved","PO received","In production","Shipped","Received"];
/* status: oos | low | restock | risk | new | ok.  stage = last CONFIRMED step index (-1 = none). dosSum = FBA report days of supply, dosCalc = Restock Calculator (lead time, transit, receiving and buffers). */
var DATA = {
 "OR KO": [
  {name:"Organizer Box (Medium)",asin:"B0GTVGM39J",status:"oos",fba:0,dosSum:366,dosCalc:1304,inProd:0,inTransit:300,pending:0,expected:"Arrived New York Dec 1; estimated delivery to FBA from Dec 6",note:"Only 4 units ordered in the last 30 days (46 in 90). The Restock Report says it needs a sales strategy for the soonest FBA availability.",unit:"$13.80 (53%)",next:"Confirm the FBA delivery date, pay freight, adjust the delivery date in Seller Central and prepare the sales plan",owner:"Niera",due:"2026-12-08",stage:4,wait:"FBA delivery and check-in (from Dec 6)"},
  {name:"Organizer Box (Small)",asin:"B0HPKKC74B",status:"new",fba:0,dosSum:0,dosCalc:0,inProd:0,inTransit:300,pending:0,expected:"Arrived New York Dec 1 (same vessel); estimated delivery to FBA from Dec 6",note:"The Oct 27 email said the Small variation needed a UPC. The shipment has left, so confirm that was resolved. Needs a sales strategy for the soonest FBA availability.",unit:"$13.94 (54%)",next:"Confirm the UPC issue was resolved and the FBA delivery date",owner:"Niera",due:"2026-12-08",stage:4,wait:"FBA delivery and check-in (from Dec 6)"},
  {name:"Powder Sifter Jars (10 Pack)",asin:"B0HGS3PX1G",status:"low",fba:89,dosSum:16,dosCalc:46,estOos:"About Dec 20 at current pace (16 days)",orderStatus:"Ordered from the supplier Nov 27; in production, finishing the 3rd week of December (quantity not stated)",lead:"Ex-factory about Dec 21; air adds about 4 weeks to FBA (14 air, 14 check-in); sea about 8 weeks (Settings)",deadline:"Stock runs out around Dec 20. Shipped by sea with the 2,800-unit order it lands about mid-February.",risk:"About 4 weeks out of stock if shipped by air, about 8 if shipped by sea.",note:"Price cut to $10.49 from $13.99.",unit:"$3.67 (35%)",next:"Ask Or K and the supplier to ship the Sifter Jars separately by air or express (about 13 kg per 100 units, roughly $72 at the Settings rate of $5.50 a kg)",owner:"Niera",due:"2026-12-08",stage:3,wait:"Production finish, ship method and ETA",inProd:0,inTransit:0,pending:0},
  {name:"Mascara Wands",asin:"B0HGQZ4ZCX",status:"eol",fba:69,dosSum:20,dosCalc:34,estOos:"About Dec 24 at current pace (20 days)",orderStatus:"Planned to discontinue selling (Nov 27); no reorder planned",note:"Price is now $7.99 (it was $9.99 on Nov 27). Amazon still suggests 162 units by Dec 11; that is not planned.",unit:"$2.06 (26%)",next:"Confirm no supplier order is open, and plan closing the listing at sell-out",owner:"Niera",due:"2026-12-11",inProd:0,inTransit:0,pending:0},
  {name:"Makeup Applicator Kit",asin:"B0FCMX5KYS",status:"risk",fba:291,dosSum:95,dosCalc:105,inProd:1300,prodNote:"held until the Sifter Jars finish",inTransit:0,pending:0,expected:"Finished goods and final packing list estimated Dec 21. No booking, ETD or ETA. About Feb 15 at FBA if it ships Dec 21.",blocker:"Shipment on hold until Sifter Jars finish production (3rd week of December)",estOos:"About Mar 9 at current pace (95 days)",risk:"Amazon estimates a $15.05 aged inventory surcharge on 289 units (181 to 210 days). The featured price is now $22.49 (was $29.99). 1,300 units on order is about 540 days of sales at 2.4 a day.",unit:"$8.99 (40%)",next:"Decide whether the kits wait for the Sifter Jars or ship now, settle AWD vs FBA as the destination, and create the ship plan (Ship ID is blank)",owner:"Niera",due:"2026-12-08",stage:3,wait:"Booking, ship plan and ETA"},
  {name:"Touch-Up Kit (10-Piece)",asin:"B0GTVFRKJ8",status:"ok",fba:608,dosSum:169,dosCalc:150,inProd:1500,prodNote:"held until the Sifter Jars finish",inTransit:0,pending:0,expected:"Finished goods and final packing list estimated Dec 21. No booking, ETD or ETA. About Feb 15 at FBA if it ships Dec 21.",blocker:"Shipment on hold until Sifter Jars finish production (3rd week of December)",unit:"$9.44 (45%)",next:"Decide whether the kits wait for the Sifter Jars or ship now, settle AWD vs FBA as the destination, and create the ship plan (Ship ID is blank)",owner:"Niera",due:"2026-12-08",stage:3,wait:"Booking, ship plan and ETA"}
 ]
};
var UPDATES = {
 "OR KO": [
  "The 2,800-unit sea order is on hold. The kits are waiting for the Sifter Jars to finish production (3rd week of December), and the tracker estimates the final packing list and finished goods on Dec 21. Nothing is booked. If it ships Dec 21, it reaches FBA about Feb 15. Settle AWD vs FBA as the destination before booking.",
  "Sifter Jars run out around Dec 20 (89 units, 16 days). Shipped by sea with the kits they would land about mid-February, roughly 8 weeks out of stock. A separate air or express shipment would cut that to about 4 weeks, at roughly $72 of air freight for 100 units at your Settings rate. The price was cut to $10.49 from $13.99.",
  "Both kits were repriced: the Applicator Kit to $22.49 (from $29.99) and the Touch-Up Kit to $20.99 (from $27.99). Unit margin fell to about $9 on each, from about $15. Amazon now recommends lowering the price on both, and the Applicator Kit still carries a $15.05 aged inventory surcharge on 289 units.",
  "The Organizer Box shipment (300 Medium, 300 Small) arrived at New York on Dec 1, with estimated delivery to FBA from Dec 6. The Restock Report says it needs a sales strategy for the soonest FBA availability.",
  "Mascara Wands: 69 units, about 20 days left (Dec 24), planned for discontinuation. The price is now $7.99."
 ]
};
var NOTES = {
 "OR KO": [
  "The Cost Analyzer shows sea freight of $1,830,654 (Mascara Wands) and $1,191,503 (Sifter Jars) with margins below -113,000%. Unit Volume (CBM) in ASIN Master keeps growing (Mascara Wands 0.62 on Nov 9, 2.32 now), which looks like a broken formula or input.",
  "Restock Calculator shows ORDER NOW for the Applicator Kit (reorder quantity 0, but 1,300 units are on order), Mascara Wands (trigger date reads Aug 2025; being discontinued) and Sifter Jars (trigger Oct 14, quantity 100).",
  "Summary notes for Sifter Jars conflict: '12/4: Estimated delivery to FBA Dec-6 onwards' vs '12/6: in production, finishing the 3rd week of December'. I used the later note.",
  "Risk Dashboard puts the Applicator Kit's aged-stock risk 75 days away, but the FBA report already charges 289 units in the 181 to 210 day bucket. It also flags aged fees for Organizer Box (Medium), which has no stock.",
  "Shipment Planner is still empty. In the OrKo Shipment Tracker the 2,800-unit order has no Ship ID, booking, ETD or ETA, and lists the Sifter Jars quantity as pending.",
  "Weekly Summary average daily sales (since Oct 2025) lag the last 30 days: Mascara Wands 0.5 vs 2.4 a day, Sifter Jars 0.4 vs 2.5, Touch-Up Kit 1.7 vs 3.4."
 ]
};

var MODE = {"OR KO":"restock","Mighty Red Ant":"sell"};
var ASOF = {"Mighty Red Ant":"2026-12-04"};
var WEEKS = {"Mighty Red Ant":"Week of Dec 4, 2026"};
var SOURCES = {"Mighty Red Ant":"Weekly MRA Inventory Report (Dec 4), FBA export (Dec 3)"};
/* Mighty Red Ant: sell down existing stock, no restocking. fba = FBA supply (available + FC transfer + inbound), awd/fbm = units on hand (Summary tab, Dec 4). t7/t30/t90, age91 and stor come from the FBA export (Dec 3). daily = units shipped last 7 days / 7 (reflects the $17.99 price). dosSum = Amazon days of supply. unit = profit per unit from the COGS tab. */
DATA["Mighty Red Ant"]=[
 {name:"Tray Set of 3 (Red)",asin:"B0D4X1RR31",fba:102,awd:80,t7:52,t30:125,t90:228,daily:7.43,paceNote:"(last 7 days at $17.99; 4.2 a day over 30 days)",dosSum:11,age91:0,stor:17.6,amz:"Low stock in FBA. Sale price $17.99 since Nov 27.",unit:"$2.39 (13%)",next:"Send the 80 AWD units to FBA now (FBA has 11 days of supply) and confirm the May restock order is cancelled",owner:"Niera",due:"2026-12-08"},
 {name:"Tray Set of 4 pcs (Red)",asin:"B0FSBZJJ5V",fba:35,awd:240,t7:18,t30:32,t90:82,daily:2.57,paceNote:"(last 7 days at $17.99; 1.1 a day over 30 days)",dosSum:44,age91:0,stor:24.2,moving:"20 units inbound from AWD, 1 in FC transfer (included in FBA)",amz:"Low stock in FBA. Sale price $17.99 since Nov 27.",unit:"$2.57 (14%)",next:"Replenish FBA from the 240 AWD units (14 are available in FBA) and confirm the May restock order is cancelled",owner:"Niera",due:"2026-12-08"},
 {name:"Tray Set of 4 pcs (Black)",asin:"B0FS7WTSTB",fba:31,awd:100,t7:14,t30:32,t90:51,daily:2.0,paceNote:"(last 7 days at $17.99; 1.1 a day over 30 days)",dosSum:51,age91:0,stor:11.4,amz:"Amazon suggests a $14.99 sale price. Sale price $17.99 since Nov 27.",unit:"$2.48 (14%)",next:"Replenish FBA from the 100 AWD units and decide on the $14.99 price Amazon suggests",owner:"Niera",due:"2026-12-08"},
 {name:"Tray Set of 3 (Black)",asin:"B0D4WL9DNK",fba:199,awd:0,t7:50,t30:131,t90:229,daily:7.14,paceNote:"(last 7 days at $17.99; 4.4 a day over 30 days)",dosSum:46,age91:0,stor:17.43,moving:"56 units in FC transfer and 31 received inbound (included in FBA), plus 112 available",amz:"No excess inventory flagged. Sale price $17.99 since Nov 27.",unit:"$1.48 (8%)",next:"Keep selling and confirm no restock is open. Profit is only $1.48 a unit, so avoid deeper price cuts",owner:"Niera",due:"2026-12-11"},
 {name:"Tool Box Foam Inserts",asin:"B0FS7WM9YQ",fba:0,awd:0,fbm:100,daily:0.83,paceNote:"(Summary average; FBM sales are not in the FBA export)",amz:"Fulfilled by merchant (FBM). Issue: high fulfillment fee.",issue:"100 units fulfilled by merchant (FBM) as of Dec 4. Issue: high fulfillment fee.",unit:"$4.19 (16%)",next:"Confirm the FBM stock level and sales pace; decide on a price cut or removal",owner:"Niera",due:"2026-12-11"}
];
UPDATES["Mighty Red Ant"]=[
 "887 units are left to sell: 367 in FBA (including 112 in transfer or inbound), 420 in AWD and 100 FBM (Foam Inserts). FBA available stock fell from 446 to 255 in a week, led by Red 3-size (down 99) and Red 4-pc (down 52), after the $17.99 repricing.",
 "The four tray sets ran at about 19 units a day over the last 7 days, against about 11 a day over 30 days. At the 7-day pace the trays clear in about 40 days (mid-January), and at the 30-day pace in about 75 days (mid-February). The week included Black Friday and Cyber Monday, so the faster pace may not hold.",
 "FBA is running low while AWD still holds stock. Red 3-size has 11 days of supply with 80 units in AWD, Red 4-pc has 14 available with 240 in AWD (20 inbound), and Black 4-pc has 31 with 100 in AWD. Replenish FBA so sales are not lost.",
 "At $17.99, profit per unit is only $1.48 to $2.57 (8% to 14%) on the tray sets. The 400 and 100 unit restock proposals are no longer listed in the Summary; confirm the May orders are cancelled with the supplier."
];
NOTES["Mighty Red Ant"]=[
 "Quantities come from the Dec 4 Summary tab and the Dec 3 FBA export. FBA units are available plus FC transfer plus inbound. Tray Set of 3 (Black) AWD fell from 144 to 0 on Nov 20, and those units now appear to be in FBA transfer or received.",
 "Pace uses the last 7 days of shipments (50, 52, 14 and 18 units), which include Black Friday and Cyber Monday. The 30-day pace is much lower and is shown on each card.",
 "The Summary's average daily sales now cover Oct 2025 to Dec 2026 (3.57, 4.57, 0.46, 0.67). Amazon's days of supply (46, 11, 51, 44) reflects its own forecast.",
 "Foam Inserts pace is the Summary's average (0.83 a day), since FBM sales are not in the FBA export.",
 "Restock status notes stop at Aug 10 and the proposals were removed from the Summary. Amazon's ship-in suggestions (68, 237, 8 and 3 units) are ignored in sell-down mode."
];

/* Profit and loss, monthly, from the P&L tab of each weekly report. Add the new month or update the partial month each week. */
var PNL = {
 "OR KO": {partial:true,months:["Dec 2025","Jan 2026","Feb 2026","Mar 2026","Apr 2026","May 2026","Jun 2026","Jul 2026","Aug 2026","Sep 2026","Oct 2026","Nov 2026","Dec 1–3"],
 sales:[1211.41,1124.45,237.88,2237.33,1781.82,552.64,2101.94,5578.36,5032.13,7556.24,7895.25,7225.91,553.21],
 units:[70,60,12,102,74,20,106,259,194,268,319,348,29],
 promo:[-27.1,0,0,-1.8,0,0,-349.8,-4.9,-12.69,-27.78,-265.6,-19.5,0],
 ads:[-576.7,-281.6,-85.39,-614.65,-226.64,-52.24,-466.35,-906.4,-1001.09,-1220.05,-1947.73,-1934.66,-136],
 refund:[0,-56.76,5,0,-20.23,-27.99,-18.99,-144.45,-331.96,-273.61,-158.44,-146.53,-38.98],
 fees:[-594.99,-443.9,-98.65,-822.88,-486.52,-155.45,-744.71,-2063.5,-1182.55,-1874.28,-1859.71,-2969.44,-203],
 cogs:[-350,-300,-102.63,-781.04,-555.74,-150.2,-496.45,-1207.56,-928.54,-1251.73,-1293.4,-1198.88,-118.27],
 net:[-337.38,42.19,-43.79,16.96,492.69,166.76,25.64,1251.55,1575.3,2908.79,2370.37,956.9,56.96],
 sessions:[1220,613,239,1565,910,264,1462,3871,3856,4491,5755,5202,0],
 fees_detail:[["FBA fulfillment fee",-1594.51],["Referral fee",-601.01],["FBA inbound convenience fee",-431.28],["FBA storage fee",-175.28],["Vine fee",-150],["Subscription",-41.65],["Other adjustments",24.29]],
 notes:["Net profit peaked in September at $2,909 (38.5% margin) and has fallen since: $2,370 in October (30.0%) and $957 in November (13.2%), even though sales held at about $7,200 to $7,900.",
  "November Amazon fees rose to $2,969 from $1,860 in October on similar sales. The jump comes from a $431 FBA inbound convenience fee, a $175 storage fee (3.6 times October) and a $150 Vine fee.",
  "Advertising took 26.8% of sales in November (TACOS), against 16.2% in September. Ad spend of $1,935 is now the second largest cost after Amazon fees.",
  "The refund rate fell from 10.8% in August to 2.0% in November.",
  "December 1 to 3 shows $553 in sales and $57 net profit (10.3% margin). The December price cuts on both kits lower unit margin to about $9, so margin may fall further (see the Inventory view)."]},
 "Mighty Red Ant": {partial:true,months:["Dec 2025","Jan 2026","Feb 2026","Mar 2026","Apr 2026","May 2026","Jun 2026","Jul 2026","Aug 2026","Sep 2026","Oct 2026","Nov 2026","Dec 1–3"],
 sales:[18184.45,10308.26,5639.8,8928.87,5906.15,4899.07,5342.78,3254.74,3740.59,3306.16,3617.62,7886.72,2392.67],
 units:[642,372,203,323,219,178,191,128,158,133,149,347,133],
 promo:[-2173.08,-621.16,-232.47,-562.41,-466.29,-303.51,-242.19,-176.29,-136.4,-230.48,-177.76,-530.27,-3.6],
 ads:[-3659.99,-3119.21,-1861.81,-2380.15,-1341.01,-1549.08,-2156.46,-811.12,-1330.35,-765.04,-931.72,-2039.78,-288.23],
 refund:[-355.57,-312.83,-228.74,-155.46,-79.83,-212.35,-143.72,-219.02,-90.7,-38.7,-53.15,-214.19,0],
 fees:[-6987.42,-4428.09,-2257.8,-3285.17,-2345.07,-2109.53,-1812.55,-1580,-2364.02,-1383.5,-1871.71,-3435.42,-1308.85],
 cogs:[-4980.8,-2876.36,-1453.8,-2301.89,-1540.01,-1136.26,-1619.98,-1108.41,-1072.92,-850.58,-813.78,-2227.17,-834.58],
 net:[27.59,-1049.39,-394.82,243.79,133.94,-411.66,-632.12,-640.1,-1253.8,37.86,-230.5,-566.18,-42.59],
 sessions:[3866,4953,3284,2847,1636,1746,1965,1058,1566,1106,1579,3237,0],
 fees_detail:[["FBA fulfillment fee",-2190.26],["Referral fee",-1103.76],["Compensated clawback",-118.08],["Storage and subscription",-98.41],["Other adjustments",75.09]],
 notes:["Sales rebounded to $7,887 in November, up from $3,618 in October, but the month still lost $566 (-7.2% margin). December 1 to 3 already has $2,393 of sales at the $17.99 price, with a small loss of $43 (-1.8%).",
  "Since December 2025 the brand has lost $4,778 on $83,408 of sales (-5.7% margin). Sales fell from $18,184 in December 2025 to a low of $3,255 in July before the November rebound.",
  "In November, Amazon fees took 43.6% of sales, cost of goods 28.2% and advertising 25.9%, which leaves no room for profit at $17.99.",
  "August was the worst month (-$1,254), which includes a $612 FBA removal fee.",
  "The brand is in sell-down mode with thin unit profit of $1.48 to $2.57 on the tray sets, so expect results near break-even until the stock clears."]}
};

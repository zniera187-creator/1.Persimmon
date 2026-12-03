/* Weekly data file for the Inventory & Supply Chain Dashboard.
   Each week, replace this file only. index.html does not change.
   Sections: REPORT (dates), DATA (products per brand), UPDATES (key changes), NOTES (data checks). */
/* ===== EDIT THIS DATA EACH WEEK ===== */
var REPORT = { week: "Week of Nov 27, 2026", today: "2026-11-27", preparedBy: "Niera Z.", source: "FBA snapshot Nov 26, Weekly OrKo Inventory Report, Orko Restock Report, OrKo Shipment Tracker" };
var STAGES = ["Recommended","Approved","PO received","In production","Shipped","Received"];
/* status: oos | low | restock | risk | new | ok.  stage = last CONFIRMED step index (-1 = none). dosSum = FBA report days of supply, dosCalc = Restock Calculator (lead time, transit, receiving and buffers). */
var DATA = {
 "OR KO": [
  {name:"Organizer Box (Medium)",asin:"B0GTVGM39J",status:"oos",fba:0,dosSum:366,dosCalc:1667,inProd:0,inTransit:300,pending:0,expected:"ETA New York Dec 1 (Summary and tracker agree), then FBA check-in. No vessel update since Nov 13.",note:"No sales in the last 30 days (57 in 90). The listing is priced at $25.99. The tracker notes freight payment and a delivery date adjustment in Seller Central on arrival.",unit:"$13.80 (53%)",next:"Prepare for the Dec 1 arrival: pay freight, adjust the delivery date in Seller Central and plan FBA check-in",owner:"Niera",due:"2026-12-01",stage:4,wait:"Arrival at New York and FBA check-in"},
  {name:"Organizer Box (Small)",asin:"B0HPKKC74B",status:"new",fba:0,dosSum:0,dosCalc:0,inProd:0,inTransit:300,pending:0,expected:"ETA New York Dec 1 (same vessel), then FBA check-in",note:"The Oct 27 email said the Small variation needed a UPC. The shipment has left, so confirm that was resolved.",unit:"$13.94 (54%)",next:"Confirm the UPC issue was resolved and track the shipment",owner:"Niera",due:"2026-12-01",stage:4,wait:"Arrival at New York and FBA check-in"},
  {name:"Powder Sifter Jars (10 Pack)",asin:"B0HGS3PX1G",status:"low",fba:105,dosSum:21,dosCalc:57,estOos:"About Dec 18 at current pace (21 days)",rec:116,orderStatus:"Order placed with the supplier (Nov 27); quantity, PO copy and ETA are not in the report",lead:"Production 20 days, air 14, check-in 14 (Settings); sea is 96 days",deadline:"Amazon suggested ship-in by Dec 1. Even by air, stock lands around mid-January, after the stockout date.",note:"Sales about 4 a day over the last 7 days vs 2.3 a day over 30 days.",unit:"$6.64 (47%)",next:"Get the PO copy, order quantity and ship method from Or K, and ask the supplier to expedite",owner:"Niera",due:"2026-12-01",stage:1,wait:"PO copy, production date and ship method",inProd:0,inTransit:0,pending:0},
  {name:"Mascara Wands",asin:"B0HGQZ4ZCX",status:"eol",fba:83,dosSum:24,dosCalc:41,estOos:"About Dec 21 at current pace (24 days)",orderStatus:"Planned to discontinue selling (Nov 27); no reorder planned",note:"Price cut to $9.99 from $11.99 on Nov 20. Amazon still suggests 245 units by Dec 2; that is not planned.",unit:"$3.90 (39%)",next:"Confirm with Or K that no supplier order is open, and plan closing the listing at sell-out",owner:"Niera",due:"2026-12-01",inProd:0,inTransit:0,pending:0},
  {name:"Makeup Applicator Kit",asin:"B0FCMX5KYS",status:"risk",fba:318,dosSum:103,dosCalc:120,inProd:1300,prodNote:"ex-factory was due Nov 25",inTransit:0,pending:0,expected:"No ETD or ETA yet. Each week of delay moves the earlier Jan 20 FBA estimate back a week.",blocker:"Shipment delayed: waiting on additional product to send (Nov 27 note); not booked",estOos:"About Mar 10 at current pace (103 days)",risk:"Amazon now estimates a $16.47 aged inventory surcharge on 316 units (181 to 210 days). 1,300 units on order is about 580 days of sales at 2.2 a day (earlier recommendation was 200).",unit:"$15.37 (51%)",next:"Settle AWD vs FBA as the destination, book the 2,800-unit sea shipment and create the ship plan (Ship ID is blank)",owner:"Niera",due:"2026-12-01",stage:3,wait:"Booking, ship plan and ETA"},
  {name:"Touch-Up Kit (10-Piece)",asin:"B0GTVFRKJ8",status:"ok",fba:645,dosSum:191,dosCalc:178,inProd:1500,prodNote:"ex-factory was due Nov 25",inTransit:0,pending:0,expected:"No ETD or ETA yet. Each week of delay moves the earlier Jan 20 FBA estimate back a week.",blocker:"Shipment delayed: waiting on additional product to send (Nov 27 note); not booked",unit:"$15.39 (55%)",next:"Settle AWD vs FBA as the destination, book the 2,800-unit sea shipment and create the ship plan (Ship ID is blank)",owner:"Niera",due:"2026-12-01",stage:3,wait:"Booking, ship plan and ETA"}
 ]
};
var UPDATES = {
 "OR KO": [
  "The 2,800-unit sea order (1,300 Applicator Kit, 1,500 Touch-Up Kit) is delayed. The Nov 27 note says it is waiting on additional product to send. Ex-factory was due Nov 25, and the tracker still shows Ordered with no booking, ETD, ETA or Ship ID. Settle the AWD vs FBA destination before booking.",
  "Applicator Kit: Amazon now estimates a $16.47 aged inventory surcharge on 316 units in the 181 to 210 day bucket. Surcharges keep applying as the units age, and sales are 2.2 a day.",
  "Sifter Jars: an order was placed with the supplier on Nov 27, with quantity and ETA not stated. Stock is 105 units (21 days, about Dec 18), and even air freight lands around mid-January, so expect about 4 weeks out of stock.",
  "Mascara Wands are planned for discontinuation (Nov 27). The 83 units should sell out around Dec 21, and no reorder is planned.",
  "The Organizer Box shipment (300 Medium, 300 Small) has ETA New York Dec 1 in both the Summary and the tracker. There has been no vessel update since Nov 13."
 ]
};
var NOTES = {
 "OR KO": [
  "The Cost Analyzer shows sea freight of $938,999 (Mascara Wands) and $536,571 (Sifter Jars) with margins below -38,000%. Unit Volume (CBM) in ASIN Master grows every week (Mascara Wands 0.62 on Nov 9, 1.19 now), which looks like a broken formula or input.",
  "Restock Calculator shows ORDER NOW for the Applicator Kit (reorder quantity 0, but 1,300 units are on order), Mascara Wands (trigger date reads Aug 2025; being discontinued) and Sifter Jars (trigger Oct 18, quantity 100).",
  "Risk Dashboard puts the Applicator Kit's aged-stock risk 60 days away, but the FBA report already charges 316 units in the 181 to 210 day bucket. It also flags aged fees for Organizer Box (Medium), which has no stock.",
  "Shipment Planner is still empty. Shipments are tracked in the OrKo Shipment Tracker, where the 2,800-unit order has no Ship ID, booking, ETD or ETA.",
  "Weekly Summary average daily sales (since Oct 2025) lag the last 30 days: Mascara Wands 0.5 vs 2.6 a day, Sifter Jars 0.3 vs 2.3, Touch-Up Kit 2.2 vs 3.4."
 ]
};

var MODE = {"OR KO":"restock","Mighty Red Ant":"sell"};
var ASOF = {"Mighty Red Ant":"2026-11-27"};
var WEEKS = {"Mighty Red Ant":"Week of Nov 27, 2026"};
var SOURCES = {"Mighty Red Ant":"Weekly MRA Inventory Report (Nov 27), FBA export (Nov 2)"};
/* Mighty Red Ant: sell down existing stock, no restocking. fba/awd/fbm = units on hand (Summary tab, Nov 27). t7/t30/t90, age91 and stor come from the Nov 2 FBA export. daily = units shipped last 30 days / 30. dosSum = days of supply in the Summary tab. restock = open restock proposal. */
DATA["Mighty Red Ant"]=[
 {name:"Tray Set of 3 (Red)",asin:"B0D4X1RR31",fba:197,awd:80,t7:19,t30:45,t90:155,daily:1.5,dosSum:21,age91:0,stor:29.54,amz:"No excess inventory flagged. Sale price set to $17.99 on Nov 27.",restock:"400 units",restockNote:"Restock order placed May 20; ETD China logged Jul 16; the last restock status note is Aug 10. Still listed in the Nov 27 report, so the status is unconfirmed.",next:"Cancel or halt the 400-unit restock; confirm whether any units already shipped",owner:"Niera",due:"2026-12-01"},
 {name:"Tray Set of 4 pcs (Red)",asin:"B0FSBZJJ5V",fba:66,awd:260,t7:3,t30:27,t90:70,daily:0.9,dosSum:78,age91:7,stor:31.14,amz:"Low traffic. Sale price set to $17.99 on Nov 27.",restock:"100 units",restockNote:"Restock PO sent Mar 17; new restock order placed May 20; ETD China logged Jul 16; the last restock status note is Aug 10. Still listed in the Nov 27 report, so the status is unconfirmed.",next:"Cancel the 100-unit restock; watch sell-through at $17.99 and add ads for the 326 units on hand",owner:"Niera",due:"2026-12-01"},
 {name:"Tray Set of 4 pcs (Black)",asin:"B0FS7WTSTB",fba:63,awd:100,t7:3,t30:9,t90:29,daily:0.3,dosSum:109,age91:1,stor:16.62,amz:"Low traffic. Sale price set to $17.99 on Nov 27.",next:"Watch sell-through at $17.99, add ads, and decide whether to remove part of the AWD stock",owner:"Niera",due:"2026-12-04"},
 {name:"Tray Set of 3 (Black)",asin:"B0D4WL9DNK",fba:120,awd:0,t7:15,t30:58,t90:168,daily:1.93,dosSum:45,age91:0,stor:35.18,amz:"No excess inventory flagged. Sale price set to $17.99 on Nov 27.",next:"Find the 144 AWD units that dropped to 0 on Nov 20 (still unexplained) and confirm no restock is open",owner:"Niera",due:"2026-12-01"},
 {name:"Tool Box Foam Inserts",asin:"B0FS7WM9YQ",fba:0,awd:0,fbm:100,daily:0.81,paceNote:"(Summary average; FBM sales are not in the FBA export)",amz:"Fulfilled by merchant (FBM). Issue: high fulfillment fee.",issue:"100 units fulfilled by merchant (FBM) as of Nov 27. Issue: high fulfillment fee.",next:"Confirm the FBM stock level and sales pace; decide on a price cut or removal",owner:"Niera",due:"2026-12-04"}
];
UPDATES["Mighty Red Ant"]=[
 "986 units are left to sell: 446 in FBA, 440 in AWD and 100 FBM (Foam Inserts). The four tray sets lost 44 FBA units this week, about 6 a day, above the 4.6 a day pace used, so the clear dates may be pessimistic. At the pace used, everything clears in about 180 days, and a Jan 31 sell-out would need about 15 a day.",
 "All four tray sets were repriced to $17.99 on Nov 27 (they were $29.99 in the Nov 2 FBA export). Watch sell-through next week, especially the two 4-pc sets.",
 "Foam Inserts now has 100 units fulfilled by merchant (FBM), up from no FBA stock.",
 "Tray Set of 3 (Black) AWD stock is still 0, and the 144 units that left AWD on Nov 20 remain unexplained."
];
NOTES["Mighty Red Ant"]=[
 "Quantities come from the Nov 27 Summary tab. Sales pace, aged stock and storage costs still come from the Nov 2 FBA export, which predates the $17.99 repricing. Upload a fresh FBA export to refresh them.",
 "The Summary tab's average daily sales (3.04, 3.96, 0.39, 0.56) have no stated period. The dashboard uses the last 30 days. Amazon's days of supply (45, 21, 109, 78) reflects its own forecast.",
 "Restock status notes stop at Aug 10, and the 400 and 100 unit restocks are still listed. With the end-of-life note, confirm they are cancelled or not yet shipped.",
 "AWD units cannot sell until replenished to FBA. 360 of the 489 units in the two 4-pc sets sit in AWD.",
 "Foam Inserts pace is the Summary's average (0.81 a day), since FBM sales are not in the FBA export. Amazon's reorder suggestions (199, 215, 26, 27 units) are ignored in sell-down mode."
];
/* ===== END DATA ===== */

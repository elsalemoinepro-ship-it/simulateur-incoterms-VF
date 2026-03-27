import { useState } from "react";

function rand(min, max) { return Math.round(Math.random() * (max - min) + min); }
function pickRandom(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

const CASES_BOX = [
  { company: "Chateau Margaux Export", product: "Bordeaux wines", origin_city: "Bordeaux", origin_port: "Le Havre", dest_port: "Manzanillo", dest_city: "Guadalajara", country_dest: "Mexico", currency_dest: "USD", exchange_rate: 1.10, flag: "🇲🇽" },
  { company: "Fromageries Bel International", product: "Aged cheeses", origin_city: "Lons-le-Saunier", origin_port: "Marseille", dest_port: "Santos", dest_city: "Sao Paulo", country_dest: "Brazil", currency_dest: "USD", exchange_rate: 1.08, flag: "🇧🇷" },
  { company: "Savencia Exports", product: "Premium confectionery", origin_city: "Lyon", origin_port: "Fos-sur-Mer", dest_port: "Durban", dest_city: "Johannesburg", country_dest: "South Africa", currency_dest: "USD", exchange_rate: 1.12, flag: "🇿🇦" },
  { company: "Legrand SAS", product: "Electrical equipment", origin_city: "Limoges", origin_port: "Bordeaux", dest_port: "Tanjung Pelepas", dest_city: "Kuala Lumpur", country_dest: "Malaysia", currency_dest: "USD", exchange_rate: 1.09, flag: "🇲🇾" },
];

const CASES_CONV = [
  { company: "Rossignol Sport Export", product: "Ski equipment", origin_city: "Voiron", origin_port: "Genoa", dest_port: "Vancouver", dest_city: "Calgary", country_dest: "Canada", currency_dest: "USD", exchange_rate: 1.10, flag: "🇨🇦" },
  { company: "Soitec Components", product: "Semiconductors", origin_city: "Crolles", origin_port: "Le Havre", dest_port: "Busan", dest_city: "Seoul", country_dest: "South Korea", currency_dest: "USD", exchange_rate: 1.11, flag: "🇰🇷" },
  { company: "SCAM SAS", product: "Electronic components", origin_city: "Kuala Lumpur", origin_port: "Malacca", dest_port: "Saint-Nazaire", dest_city: "Saint-Barnabe", country_dest: "France", currency_dest: "USD", exchange_rate: 1.08, flag: "🇫🇷" },
  { company: "Airbus Parts Export", product: "Aeronautical parts", origin_city: "Toulouse", origin_port: "Bordeaux", dest_port: "Shanghai", dest_city: "Beijing", country_dest: "China", currency_dest: "USD", exchange_rate: 1.08, flag: "🇨🇳" },
];

function generateCase() {
  const isBox = Math.random() < 0.5;
  const useDPU = Math.random() < 0.5; // 4th incoterm: DAP or DPU
  const base = pickRandom(isBox ? CASES_BOX : CASES_CONV);
  const net_cb = pickRandom([8, 10, 12, 15]);
  const common = { ...base, transport_type: isBox ? "box" : "conventional", incoterm4: useDPU ? "DPU" : "DAP" };

  if (isBox) {
    return {
      ...common,
      goods_value_eur: rand(4000, 12000),
      net_weight_kg: rand(150, 375) * net_cb,
      volume_m3: rand(8, 18),
      net_weight_cardboard_kg: net_cb,
      gross_weight_cardboard_kg: net_cb + pickRandom([2, 3, 4]),
      cardboards_per_pallet: pickRandom([8, 10, 12, 15]),
      packaging_eur: rand(600, 1400),
      loading_seller_eur_per_100kg: pickRandom([6, 7, 8, 9, 10]),
      road_origin_to_port_eur: rand(600, 1400),
      csc_origin_port_eur_per_100kg: pickRandom([1.2, 1.5, 1.8, 2.0]),
      export_clearance_eur: rand(55, 95),
      bill_of_lading_eur: 35,
      sea_freight_per_container: rand(900, 1800),
      sea_freight_currency: "USD",
      baf_pct: pickRandom([5, 6, 7, 8]),
      caf_pct: pickRandom([2, 3, 4, 5]),
      insurance_rate_pct: pickRandom([0.9, 1.0, 1.1, 1.2]),
      thc_dest_per_container: rand(120, 220),
      thc_dest_currency: "USD",
      unloading_dest_port_eur_per_100kg: pickRandom([20, 25, 29, 30]),
      import_clearance: rand(35, 75),
      import_clearance_currency: "USD",
      road_port_to_dest_city: rand(300, 700),
      road_port_to_dest_city_currency: "USD",
      duties_pct: pickRandom([5, 7, 8, 9, 10, 12]),
      local_tax_pct: pickRandom([8, 10, 12]),
    };
  } else {
    const gross_kg = rand(400, 2500);
    const vol = round2(rand(30, 200) / 10);
    const cur = base.currency_dest === "EUR" ? "EUR" : "USD";
    return {
      ...common,
      goods_value_eur: rand(4000, 12000),
      gross_weight_kg: gross_kg,
      volume_m3: vol,
      net_weight_cardboard_kg: net_cb,
      gross_weight_cardboard_kg: net_cb + pickRandom([2, 3, 4]),
      cardboards_per_pallet: pickRandom([8, 10, 12, 15]),
      packaging_eur: rand(600, 1400),
      loading_seller_eur_per_100kg: pickRandom([6, 7, 8, 9, 10]),
      boarding_origin_port_eur_per_100kg: pickRandom([10, 12, 15, 18, 20]),
      road_origin_to_port_eur: rand(600, 1400),
      export_clearance_eur: rand(55, 95),
      bill_of_lading_eur: 35,
      sea_freight_per_ton: rand(150, 600),
      sea_freight_currency: cur,
      baf_pct: pickRandom([3, 4, 5, 6, 7, 8]),
      caf_pct: pickRandom([2, 3, 4, 5, 6, 8]),
      insurance_rate_pct: pickRandom([0.9, 1.0, 1.1, 1.2]),
      unloading_dest_port_eur_per_100kg: pickRandom([20, 25, 29, 30]),
      import_clearance: rand(25, 60),
      import_clearance_currency: cur,
      road_port_to_dest_city: rand(100, 400),
      road_port_to_dest_city_currency: cur,
      duties_pct: pickRandom([3, 5, 7, 8, 9, 10]),
      local_tax_pct: pickRandom([8, 10, 12]),
    };
  }
}

function round2(n) { return Math.round(n * 100) / 100; }
function fmt(n) { return Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 }); }

function computeBox(c) {
  const r = c.exchange_rate;
  const toEur = (v, cur) => cur === "EUR" ? v : v / r;
  const numCB = Math.ceil(c.net_weight_kg / c.net_weight_cardboard_kg);
  const gt = numCB * c.gross_weight_cardboard_kg;
  const numPallets = Math.ceil(numCB / c.cardboards_per_pallet);
  const numContainers = Math.ceil(numPallets / 11);
  const loading = round2(c.loading_seller_eur_per_100kg * gt / 100);
  const csc = round2(c.csc_origin_port_eur_per_100kg * gt / 100);
  const seaBase = toEur(c.sea_freight_per_container * numContainers, c.sea_freight_currency);
  const baf = round2(seaBase * c.baf_pct / 100);
  const seaBaf = round2(seaBase + baf);
  const caf = round2(seaBaf * c.caf_pct / 100);
  const seaTotal = round2(seaBaf + caf);
  const thcDest = toEur(c.thc_dest_per_container * numContainers, c.thc_dest_currency);
  const unloadingDest = round2(c.unloading_dest_port_eur_per_100kg * gt / 100);
  const postCarriage = toEur(c.road_port_to_dest_city, c.road_port_to_dest_city_currency);
  const importClear = toEur(c.import_clearance, c.import_clearance_currency);
  const EXW  = round2(c.goods_value_eur + c.packaging_eur);
  const FCA2 = round2(EXW + loading + c.road_origin_to_port_eur + c.export_clearance_eur);
  const CPT  = round2(FCA2 + csc + c.bill_of_lading_eur + seaTotal);
  const CIP  = round2(CPT / (1 - 1.1 * c.insurance_rate_pct / 100));
  const INCO4 = c.incoterm4 === "DPU"
    ? round2(CIP + thcDest + unloadingDest)
    : round2(CIP + thcDest + postCarriage);
  const duties = round2(CIP * c.duties_pct / 100);
  const DDP  = c.incoterm4 === "DPU"
    ? round2(INCO4 + importClear + duties + postCarriage)
    : round2(INCO4 + importClear + duties);
  const localTax = round2(DDP * c.local_tax_pct / 100);
  const DDP2 = round2(DDP + localTax);
  return { EXW, FCA2, CPT, CIP, INCO4, DDP, DDP2, gt, numCB, numPallets, numContainers, loading, csc, seaBase, baf, seaBaf, caf, seaTotal, thcDest, unloadingDest, postCarriage, importClear, duties, localTax };
}

function computeConventional(c) {
  const r = c.exchange_rate;
  const toEur = (v, cur) => cur === "EUR" ? v : v / r;
  const gt = c.gross_weight_kg;
  const realWeightT = round2(gt / 1000);
  const fictiveWeightT = c.volume_m3;
  const chargeableWeightT = Math.max(realWeightT, fictiveWeightT);
  const loading = round2(c.loading_seller_eur_per_100kg * gt / 100);
  const boarding = round2(c.boarding_origin_port_eur_per_100kg * gt / 100);
  const seaBase = toEur(c.sea_freight_per_ton * chargeableWeightT, c.sea_freight_currency);
  const baf = round2(seaBase * c.baf_pct / 100);
  const seaBaf = round2(seaBase + baf);
  const caf = round2(seaBaf * c.caf_pct / 100);
  const seaTotal = round2(seaBaf + caf);
  const unloadingDest = round2(c.unloading_dest_port_eur_per_100kg * gt / 100);
  const postCarriage = toEur(c.road_port_to_dest_city, c.road_port_to_dest_city_currency);
  const importClear = toEur(c.import_clearance, c.import_clearance_currency);
  const EXW  = round2(c.goods_value_eur + c.packaging_eur);
  const FCA2 = round2(EXW + loading + c.road_origin_to_port_eur + c.export_clearance_eur);
  const CPT  = round2(FCA2 + boarding + seaTotal + c.bill_of_lading_eur);
  const CIP  = round2(CPT / (1 - 1.1 * c.insurance_rate_pct / 100));
  const INCO4 = c.incoterm4 === "DPU"
    ? round2(CIP + unloadingDest)
    : round2(CIP + unloadingDest + postCarriage);
  const duties = round2(CIP * c.duties_pct / 100);
  const DDP  = c.incoterm4 === "DPU"
    ? round2(INCO4 + importClear + duties + postCarriage)
    : round2(INCO4 + importClear + duties);
  const localTax = round2(DDP * c.local_tax_pct / 100);
  const DDP2 = round2(DDP + localTax);
  return { EXW, FCA2, CPT, CIP, INCO4, DDP, DDP2, gt, realWeightT, fictiveWeightT, chargeableWeightT, loading, boarding, seaBase, baf, seaBaf, caf, seaTotal, unloadingDest, postCarriage, importClear, duties, localTax };
}

function compute(c) { return c.transport_type === "box" ? computeBox(c) : computeConventional(c); }

function getStepsBox(key, c, ca) {
  const r = c.exchange_rate;
  const { EXW, FCA2, CPT, CIP, INCO4, DDP, DDP2, gt, numCB, numPallets, numContainers, loading, csc, seaBase, baf, caf, thcDest, unloadingDest, postCarriage, importClear, duties, localTax } = ca;
  const s = (num, label, value) => ({ num, label, value });
  const w = (label) => ({ num: null, label, value: null });
  const inco4Key = c.incoterm4;
  const map = {
    EXW: { steps: [s(0,"Goods value",fmt(c.goods_value_eur)+" EUR"), s(1,"Packaging","+ "+fmt(c.packaging_eur)+" EUR")], total: EXW, hint: "EXW = goods value + packaging only." },
    FCA2: { steps: [s(null,"EXW",fmt(EXW)+" EUR"), s(2,"Loading ("+c.loading_seller_eur_per_100kg+" EUR/100kg x "+fmt(gt)+" kg)","+ "+fmt(loading)+" EUR"), s(3,"Pre-carriage","+ "+fmt(c.road_origin_to_port_eur)+" EUR"), s(4,"Export clearance","+ "+fmt(c.export_clearance_eur)+" EUR")], total: FCA2, hint: "FCA2 = EXW + (2)loading + (3)pre-carriage + (4)export clearance." },
    CIP: { steps: [s(null,"FCA2",fmt(FCA2)+" EUR"), s(null,numCB+" cartons → "+numPallets+" pallets → "+numContainers+" x 20' container(s)",null), s(5,"CSC port "+c.origin_port+" ("+c.csc_origin_port_eur_per_100kg+" EUR/100kg x "+fmt(gt)+" kg)","+ "+fmt(csc)+" EUR"), s(6,"Sea freight ("+fmt(c.sea_freight_per_container)+" USD x "+numContainers+" / "+r+")","+ "+fmt(seaBase)+" EUR"), s(6,"BAF "+c.baf_pct+"%","+ "+fmt(baf)+" EUR"), s(6,"CAF "+c.caf_pct+"%","+ "+fmt(caf)+" EUR"), s(6,"Bill of lading","+ "+fmt(c.bill_of_lading_eur)+" EUR"), s(null,"CPT","= "+fmt(CPT)+" EUR"), s(7,"Insurance: CIP = CPT / (1 - 1.1 x "+c.insurance_rate_pct+"%)","= "+fmt(CIP)+" EUR")], total: CIP, hint: "CIP = CPT / (1 - 1.1 x insurance rate). Calculate CPT first." },
    INCO4: inco4Key === "DPU" ? {
      steps: [s(null,"CIP",fmt(CIP)+" EUR"), s(8,"THC "+c.dest_port+" ("+fmt(c.thc_dest_per_container)+" USD x "+numContainers+" / "+r+")","+ "+fmt(thcDest)+" EUR"), s(8,"Unloading at port "+c.dest_port+" ("+c.unloading_dest_port_eur_per_100kg+" EUR/100kg x "+fmt(gt)+" kg)","+ "+fmt(unloadingDest)+" EUR"), w("Step (9) excluded: no duties or taxes in DPU"), w("Step (10) excluded: no post-carriage — DPU stops at dest. port"), w("Step (11) N/A — unloading already included in step (8)")],
      total: INCO4, hint: "DPU buyer's country = CIP + (8)THC + (8)unloading at dest. port. No step 9, 10 or 11."
    } : {
      steps: [s(null,"CIP",fmt(CIP)+" EUR"), s(8,"THC "+c.dest_port+" ("+fmt(c.thc_dest_per_container)+" USD x "+numContainers+" / "+r+")","+ "+fmt(thcDest)+" EUR"), s(10,"Post-carriage to "+c.dest_city+" ("+fmt(c.road_port_to_dest_city)+" USD / "+r+")","+ "+fmt(postCarriage)+" EUR"), w("Step (9) excluded: no duties or taxes in DAP"), w("Step (11) excluded: no unloading — DAP stops at buyer's premises door")],
      total: INCO4, hint: "DAP buyer's premises = CIP + (8)THC + (10)post-carriage. No step 9 or 11."
    },
    DDP: { steps: [
      s(null,(inco4Key==="DPU"?"DPU":"DAP"),fmt(INCO4)+" EUR"),
      s(9,"Import clearance ("+fmt(c.import_clearance)+" USD / "+r+")","+ "+fmt(importClear)+" EUR"),
      s(9,"Customs duties ("+c.duties_pct+"% x CIP)","+ "+fmt(duties)+" EUR"),
      ...(inco4Key==="DPU" ? [s(10,"Post-carriage to "+c.dest_city+" ("+fmt(c.road_port_to_dest_city)+" USD / "+r+")","+ "+fmt(postCarriage)+" EUR")] : []),
      w("Local tax excluded (no tax included)"),
      w("Step (11) excluded: unloading = DPU only")
    ], total: DDP, hint: inco4Key==="DPU" ? "DDP (no tax) = DPU + (9)import clearance + (9)duties + (10)post-carriage." : "DDP (no tax) = DAP + (9)import clearance + (9)duties." },
    DDP2: { steps: [s(null,"DDP (no tax included)",fmt(DDP)+" EUR"), s(9,"Local tax ("+c.local_tax_pct+"% x DDP)","+ "+fmt(localTax)+" EUR")], total: DDP2, hint: "DDP (all tax) = DDP (no tax) + local tax." },
  };
  return map[key];
}

function getStepsConv(key, c, ca) {
  const r = c.exchange_rate;
  const { EXW, FCA2, CPT, CIP, INCO4, DDP, DDP2, gt, realWeightT, fictiveWeightT, chargeableWeightT, loading, boarding, seaBase, baf, caf, unloadingDest, postCarriage, importClear, duties, localTax } = ca;
  const s = (num, label, value) => ({ num, label, value });
  const w = (label) => ({ num: null, label, value: null });
  const inco4Key = c.incoterm4;
  const chargeLabel = realWeightT >= fictiveWeightT
    ? "Real "+fmt(realWeightT)+"T ≥ fictive "+fmt(fictiveWeightT)+"T → taxable: "+fmt(chargeableWeightT)+"T"
    : "Fictive "+fmt(fictiveWeightT)+"T > real "+fmt(realWeightT)+"T → taxable: "+fmt(chargeableWeightT)+"T";
  const cur = c.sea_freight_currency;
  const map = {
    EXW: { steps: [s(0,"Goods value",fmt(c.goods_value_eur)+" EUR"), s(1,"Packaging","+ "+fmt(c.packaging_eur)+" EUR")], total: EXW, hint: "EXW = goods value + packaging only." },
    FCA2: { steps: [s(null,"EXW",fmt(EXW)+" EUR"), s(2,"Loading ("+c.loading_seller_eur_per_100kg+" EUR/100kg x "+fmt(gt)+" kg)","+ "+fmt(loading)+" EUR"), s(3,"Pre-carriage","+ "+fmt(c.road_origin_to_port_eur)+" EUR"), s(4,"Export clearance","+ "+fmt(c.export_clearance_eur)+" EUR")], total: FCA2, hint: "FCA2 = EXW + (2)loading + (3)pre-carriage + (4)export clearance." },
    CIP: { steps: [s(null,"FCA2",fmt(FCA2)+" EUR"), s(null,"Conventional — "+chargeLabel,null), s(5,"Boarding at "+c.origin_port+" ("+c.boarding_origin_port_eur_per_100kg+" EUR/100kg x "+fmt(gt)+" kg)","+ "+fmt(boarding)+" EUR"), s(6,"Sea freight ("+fmt(c.sea_freight_per_ton)+" "+cur+"/T x "+fmt(chargeableWeightT)+"T / "+r+")","+ "+fmt(seaBase)+" EUR"), s(6,"BAF "+c.baf_pct+"%","+ "+fmt(baf)+" EUR"), s(6,"CAF "+c.caf_pct+"%","+ "+fmt(caf)+" EUR"), s(6,"Bill of lading","+ "+fmt(c.bill_of_lading_eur)+" EUR"), s(null,"CPT","= "+fmt(CPT)+" EUR"), s(7,"Insurance: CIP = CPT / (1 - 1.1 x "+c.insurance_rate_pct+"%)","= "+fmt(CIP)+" EUR")], total: CIP, hint: "Conventional: taxable = max(real, fictive). CIP = CPT / (1 - 1.1 x rate)." },
    INCO4: inco4Key === "DPU" ? {
      steps: [s(null,"CIP",fmt(CIP)+" EUR"), s(8,"Unloading at port "+c.dest_port+" ("+c.unloading_dest_port_eur_per_100kg+" EUR/100kg x "+fmt(gt)+" kg)","+ "+fmt(unloadingDest)+" EUR"), w("Step (9) excluded: no duties or taxes in DPU"), w("Step (10) excluded: no post-carriage — DPU stops at dest. port"), w("Step (11) N/A — unloading already included in step (8)")],
      total: INCO4, hint: "DPU buyer's country = CIP + (8)unloading at dest. port. No step 9, 10 or 11."
    } : {
      steps: [s(null,"CIP",fmt(CIP)+" EUR"), s(8,"Unloading at port "+c.dest_port+" ("+c.unloading_dest_port_eur_per_100kg+" EUR/100kg x "+fmt(gt)+" kg)","+ "+fmt(unloadingDest)+" EUR"), s(10,"Post-carriage to "+c.dest_city+" ("+fmt(c.road_port_to_dest_city)+" / "+r+")","+ "+fmt(postCarriage)+" EUR"), w("Step (9) excluded: no duties or taxes in DAP"), w("Step (11) excluded: no unloading — DAP stops at buyer's premises door")],
      total: INCO4, hint: "DAP buyer's premises = CIP + (8)unloading + (10)post-carriage. No step 9 or 11."
    },
    DDP: { steps: [
      s(null,(inco4Key==="DPU"?"DPU":"DAP"),fmt(INCO4)+" EUR"),
      s(9,"Import clearance ("+fmt(c.import_clearance)+" / "+r+")","+ "+fmt(importClear)+" EUR"),
      s(9,"Customs duties ("+c.duties_pct+"% x CIP)","+ "+fmt(duties)+" EUR"),
      ...(inco4Key==="DPU" ? [s(10,"Post-carriage to "+c.dest_city+" ("+fmt(c.road_port_to_dest_city)+" / "+r+")","+ "+fmt(postCarriage)+" EUR")] : []),
      w("Local tax excluded (no tax included)"),
      w("Step (11) excluded: unloading = DPU only")
    ], total: DDP, hint: inco4Key==="DPU" ? "DDP (no tax) = DPU + (9)import clearance + (9)duties + (10)post-carriage." : "DDP (no tax) = DAP + (9)import clearance + (9)duties." },
    DDP2: { steps: [s(null,"DDP (no tax included)",fmt(DDP)+" EUR"), s(9,"Local tax ("+c.local_tax_pct+"% x DDP)","+ "+fmt(localTax)+" EUR")], total: DDP2, hint: "DDP (all tax) = DDP (no tax) + local tax." },
  };
  return map[key];
}

function getSteps(key, c, ca) { return c.transport_type === "box" ? getStepsBox(key, c, ca) : getStepsConv(key, c, ca); }

const INCO_LABELS_MAP = (c) => {
  const i4 = c ? c.incoterm4 : "DAP";
  return ["Ex-Works", "Free Carrier (terminal)", "Carriage & Insurance Paid",
    i4 === "DPU" ? "Delivered At Place Unloaded (buyer's country)" : "Delivered At Place (buyer's premises)",
    "Delivered Duty Paid (No tax included)", "Delivered Duty Paid (All tax included)"];
};
const PLACES_MAP = (c) => ({
  EXW:   "Seller's premises — " + c.origin_city,
  FCA2:  "Departure terminal — port of " + c.origin_port,
  CIP:   "Destination — port of " + c.dest_port,
  INCO4: c.incoterm4 === "DPU" ? "Port of destination — " + c.dest_port + " (unloaded)" : "Buyer's premises — " + c.dest_city,
  DDP:   "Buyer's premises — " + c.dest_city + " (no tax included)",
  DDP2:  "Buyer's premises — " + c.dest_city + " (all tax included)",
});
const INCOTERMS = ["EXW", "FCA2", "CIP", "INCO4", "DDP", "DDP2"];
const ICONS  = { EXW: "🏭", FCA2: "🚛", CIP: "🚢", INCO4: "📦", DDP: "✅", DDP2: "🧾" };
const COLORS = {
  EXW:   { bg: "#EEF2FF", border: "#818CF8", text: "#3730A3", light: "#C7D2FE" },
  FCA2:  { bg: "#ECFDF5", border: "#34D399", text: "#065F46", light: "#A7F3D0" },
  CIP:   { bg: "#FFF7ED", border: "#FB923C", text: "#9A3412", light: "#FED7AA" },
  INCO4: { bg: "#F0F9FF", border: "#38BDF8", text: "#0C4A6E", light: "#BAE6FD" },
  DDP:   { bg: "#FDF4FF", border: "#C084FC", text: "#581C87", light: "#E9D5FF" },
  DDP2:  { bg: "#FFF1F2", border: "#FB7185", text: "#881337", light: "#FECDD3" },
};

export default function App() {
  const [phase, setPhase] = useState("home");
  const [c, setC] = useState(null);
  const [ca, setCa] = useState(null);
  const [current, setCurrent] = useState(0);
  const [input, setInput] = useState("");
  const [results, setResults] = useState({});

  function startNewCase() {
    const nc = generateCase();
    setC(nc); setCa(compute(nc)); setCurrent(0); setInput(""); setResults({}); setPhase("exam");
  }
  function validate() {
    const key = INCOTERMS[current];
    const val = parseFloat(input.replace(",", "."));
    const ok = !isNaN(val) && Math.abs(val - ca[key]) / ca[key] <= 0.02;
    setResults(r => ({ ...r, [key]: { input: val, ok } }));
    setPhase("feedback");
  }
  function nextQuestion() {
    if (current < INCOTERMS.length - 1) { setCurrent(i => i + 1); setInput(""); setPhase("exam"); }
    else setPhase("final");
  }

  const score = Object.values(results).filter(r => r.ok).length;

  const fieldRows = c ? (c.transport_type === "box" ? [
    [["Goods value", fmt(c.goods_value_eur)+" EUR"], ["Exchange rate","1 EUR = "+c.exchange_rate+" "+c.currency_dest]],
    [["Net weight of goods", c.net_weight_kg+" kg"], ["Volume", c.volume_m3+" m3"]],
    [["Net weight per cardboard", c.net_weight_cardboard_kg+" kg"], ["Gross weight per cardboard", c.gross_weight_cardboard_kg+" kg"]],
    [["Cardboards per pallet", ""+c.cardboards_per_pallet], ["Euro-pallet","0.8 x 1.2 m (non-stackable)"]],
    [["Sea freight", fmt(c.sea_freight_per_container)+" USD/cont."], ["Packaging", fmt(c.packaging_eur)+" EUR"]],
    [["Customs duties", c.duties_pct+" %"], ["Pre-carriage", fmt(c.road_origin_to_port_eur)+" EUR"]],
    [["Transport insurance", c.insurance_rate_pct+" %"], ["Export clearance", fmt(c.export_clearance_eur)+" EUR"]],
    [["Transport to "+c.dest_city, fmt(c.road_port_to_dest_city)+" USD"], ["Bill of lading", fmt(c.bill_of_lading_eur)+" EUR"]],
    [["Loading at origin", c.loading_seller_eur_per_100kg+" EUR/100 kg"], ["THC port "+c.dest_port, fmt(c.thc_dest_per_container)+" USD/cont."]],
    [["BAF / CAF", c.baf_pct+"% / "+c.caf_pct+"%"], ["Import clearance", fmt(c.import_clearance)+" USD"]],
    [["CSC port "+c.origin_port, c.csc_origin_port_eur_per_100kg+" EUR/100 kg"], ["Unloading at "+c.dest_port, c.unloading_dest_port_eur_per_100kg+" EUR/100 kg"]],
    [["Local tax", c.local_tax_pct+" %"], ["", ""]],
  ] : [
    [["Goods value", fmt(c.goods_value_eur)+" EUR"], ["Exchange rate","1 EUR = "+c.exchange_rate+" "+c.currency_dest]],
    [["Gross weight of goods", c.gross_weight_kg+" kg"], ["Volume", c.volume_m3+" m3"]],
    [["Net weight per cardboard", c.net_weight_cardboard_kg+" kg"], ["Gross weight per cardboard", c.gross_weight_cardboard_kg+" kg"]],
    [["Cardboards per pallet", ""+c.cardboards_per_pallet], ["Euro-pallet","0.8 x 1.2 m (non-stackable)"]],
    [["Sea freight", fmt(c.sea_freight_per_ton)+" "+c.sea_freight_currency+"/T"], ["Packaging", fmt(c.packaging_eur)+" EUR"]],
    [["Customs duties", c.duties_pct+" %"], ["Pre-carriage", fmt(c.road_origin_to_port_eur)+" EUR"]],
    [["Transport insurance", c.insurance_rate_pct+" %"], ["Export clearance", fmt(c.export_clearance_eur)+" EUR"]],
    [["Transport to "+c.dest_city, fmt(c.road_port_to_dest_city)+" "+c.road_port_to_dest_city_currency], ["Bill of lading", fmt(c.bill_of_lading_eur)+" EUR"]],
    [["Loading at origin", c.loading_seller_eur_per_100kg+" EUR/100 kg"], ["Boarding at "+c.origin_port, c.boarding_origin_port_eur_per_100kg+" EUR/100 kg"]],
    [["BAF / CAF", c.baf_pct+"% / "+c.caf_pct+"%"], ["Import clearance", fmt(c.import_clearance)+" "+c.import_clearance_currency]],
    [["Unloading at "+c.dest_port, c.unloading_dest_port_eur_per_100kg+" EUR/100 kg"], ["Local tax", c.local_tax_pct+" %"]],
  ]) : [];

  if (phase === "home") return (
    <div style={{ padding: "2rem 1rem", maxWidth: 640, margin: "0 auto" }}>
      <div style={{ textAlign: "center", marginBottom: 32 }}>
        <div style={{ fontSize: 56, marginBottom: 12, letterSpacing: 6 }}>🌍 🚢 📦</div>
        <h2 style={{ fontSize: 26, fontWeight: 500, marginBottom: 6 }}>Quotation Simulator ICC 2020</h2>
        <p style={{ fontSize: 14, color: "var(--color-text-secondary)", lineHeight: 1.6, maxWidth: 480, margin: "0 auto" }}>
          A fictional case is randomly generated — <strong>box rate</strong> or <strong>conventional</strong>, with either <strong>DAP</strong> or <strong>DPU</strong> as the 4th Incoterm.
        </p>
      </div>
      <div style={{ display: "flex", gap: 10, marginBottom: 16, justifyContent: "center", flexWrap: "wrap" }}>
        <div style={{ background: "#EFF6FF", border: "1.5px solid #93C5FD", borderRadius: 10, padding: "8px 16px", fontSize: 13, color: "#1E40AF", fontWeight: 500 }}>📦 Box rate — per container</div>
        <div style={{ background: "#F0FDF4", border: "1.5px solid #6EE7B7", borderRadius: 10, padding: "8px 16px", fontSize: 13, color: "#065F46", fontWeight: 500 }}>⚖️ Conventional — chargeable weight</div>
        <div style={{ background: "#FFF7ED", border: "1.5px solid #FCD34D", borderRadius: 10, padding: "8px 16px", fontSize: 13, color: "#92400E", fontWeight: 500 }}>🎲 DAP or DPU at question 4</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 32 }}>
        {["EXW","FCA2","CIP","INCO4","DDP","DDP2"].map((k, i) => {
          const col = COLORS[k];
          const labels = ["Ex-Works","Free Carrier (terminal)","Carriage & Insurance Paid","DAP or DPU (random)","Delivered Duty Paid (No tax)","Delivered Duty Paid (All tax)"];
          return (
            <div key={k} style={{ background: col.bg, border: "1.5px solid "+col.border, borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ fontSize: 20 }}>{ICONS[k]}</span>
              <div>
                <div style={{ fontWeight: 500, fontSize: 14, color: col.text }}>{k === "INCO4" ? "DAP / DPU" : k === "DDP2" ? "DDP" : k}</div>
                <div style={{ fontSize: 11, color: col.text, opacity: 0.8 }}>{labels[i]}</div>
              </div>
            </div>
          );
        })}
      </div>
      <div style={{ textAlign: "center" }}>
        <button onClick={startNewCase} style={{ padding: "12px 36px", fontSize: 15, background: "#4F46E5", color: "white", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 500 }}>
          Start training
        </button>
      </div>
    </div>
  );

  if ((phase === "exam" || phase === "feedback") && c && ca) {
    const key = INCOTERMS[current];
    const col = COLORS[key];
    const det = getSteps(key, c, ca);
    const res = results[key];
    const labels = INCO_LABELS_MAP(c);
    const places = PLACES_MAP(c);
    const displayKey = key === "INCO4" ? c.incoterm4 : key === "DDP2" ? "DDP" : key;
    const transportBadge = c.transport_type === "box"
      ? { label: "📦 Box rate", bg: "#EFF6FF", color: "#1E40AF", border: "#93C5FD" }
      : { label: "⚖️ Conventional", bg: "#F0FDF4", color: "#065F46", border: "#6EE7B7" };

    return (
      <div style={{ padding: "1rem", maxWidth: 700, margin: "0 auto" }}>
        <div style={{ background: "var(--color-background-secondary)", borderRadius: 12, padding: "12px 16px", marginBottom: 16, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
              <span style={{ fontWeight: 500, fontSize: 15 }}>{c.flag} {c.company}</span>
              <span style={{ fontSize: 11, fontWeight: 500, padding: "2px 8px", borderRadius: 20, background: transportBadge.bg, color: transportBadge.color, border: "1px solid "+transportBadge.border }}>{transportBadge.label}</span>
            </div>
            <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{c.product} · {c.origin_city} → {c.dest_city}, {c.country_dest}</div>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {INCOTERMS.map((k, i) => {
              const done = results[k]; const isCur = i === current;
              const label = k === "INCO4" ? c.incoterm4 : k.replace("2","").replace("TTC","");
              return (
                <div key={k} style={{ width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 8, fontWeight: 500,
                  background: done ? (done.ok ? "#D1FAE5" : "#FEE2E2") : isCur ? COLORS[k].bg : "var(--color-background-primary)",
                  border: "2px solid "+(done ? (done.ok ? "#34D399" : "#F87171") : isCur ? COLORS[k].border : "var(--color-border-tertiary)"),
                  color: done ? (done.ok ? "#065F46" : "#991B1B") : isCur ? COLORS[k].text : "var(--color-text-secondary)" }}>
                  {done ? (done.ok ? "✓" : "✗") : label}
                </div>
              );
            })}
          </div>
        </div>

        <div style={{ marginBottom: 16 }}>
          <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Case data</div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {fieldRows.flatMap(row => row).filter(([l]) => l).map(([l, v]) => (
              <div key={l} style={{ background: "#f0fdf4", border: "1.5px solid #1e3a5f", borderRadius: 10, padding: "8px 12px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#1e3a5f", textTransform: "uppercase", letterSpacing: 0.5 }}>{l}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: "#1e3a5f", whiteSpace: "nowrap" }}>{v}</div>
              </div>
            ))}
          </div>
        </div>

        {INCOTERMS.slice(0, current).filter(k => results[k]).length > 0 && (
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 8, textTransform: "uppercase", letterSpacing: 1 }}>Previous answers</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
              {INCOTERMS.slice(0, current).filter(k => results[k]).map(k => {
                const col2 = COLORS[k]; const r2 = results[k];
                const dk = k === "INCO4" ? c.incoterm4 : k === "DDP2" ? "DDP" : k;
                return (
                  <div key={k} style={{ background: r2.ok ? "#F0FDF4" : "#FFF1F2", border: "1.5px solid "+(r2.ok ? "#34D399" : "#F87171"), borderRadius: 10, padding: "8px 14px", display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 16 }}>{ICONS[k]}</span>
                    <span style={{ fontWeight: 500, fontSize: 13, color: col2.text }}>{dk}</span>
                    <span style={{ fontSize: 11, color: col2.text, opacity: 0.8 }}>📍 {places[k]}</span>
                    <span style={{ marginLeft: "auto", fontSize: 14 }}>{r2.ok ? "✅" : "❌"}</span>
                    <span style={{ fontWeight: 500, fontSize: 13, color: col2.text }}>{fmt(ca[k])} EUR</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        <div style={{ background: col.bg, border: "2px solid "+col.border, borderRadius: 12, padding: "16px 18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 28 }}>{ICONS[key]}</span>
            <div>
              <div style={{ fontWeight: 500, fontSize: 18, color: col.text }}>{displayKey} — {labels[current]}</div>
              <div style={{ fontSize: 12, color: col.text, opacity: 0.85 }}>📍 {places[key]}</div>
            </div>
            <div style={{ marginLeft: "auto", background: col.light, borderRadius: 20, padding: "3px 10px", fontSize: 12, fontWeight: 500, color: col.text }}>{current + 1}/6</div>
          </div>

          {phase === "exam" && (
            <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <input type="number" step="0.01" placeholder="Your answer in EUR" value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === "Enter" && input && validate()}
                style={{ flex: 1, fontSize: 16, padding: "10px 14px", borderRadius: 8, border: "1.5px solid "+col.border, background: "white", outline: "none" }} />
              <button onClick={validate} disabled={!input}
                style={{ padding: "10px 20px", background: col.text, color: "white", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: input ? "pointer" : "not-allowed", opacity: input ? 1 : 0.5 }}>
                Validate
              </button>
            </div>
          )}

          {phase === "feedback" && res && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 14px", borderRadius: 8, background: res.ok ? "#D1FAE5" : "#FEE2E2", border: "1.5px solid "+(res.ok ? "#34D399" : "#F87171"), marginBottom: 12 }}>
                <span style={{ fontSize: 20 }}>{res.ok ? "✅" : "❌"}</span>
                <div>
                  <div style={{ fontWeight: 500, fontSize: 14, color: res.ok ? "#065F46" : "#991B1B" }}>{res.ok ? "Correct!" : "Incorrect"}</div>
                  <div style={{ fontSize: 13, color: res.ok ? "#065F46" : "#991B1B" }}>Your answer: {fmt(res.input)} EUR &nbsp;|&nbsp; Expected: {fmt(ca[key])} EUR</div>
                </div>
              </div>
              <div style={{ background: "white", borderRadius: 8, padding: "12px 14px", border: "0.5px solid var(--color-border-tertiary)" }}>
                <div style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 10, textTransform: "uppercase", letterSpacing: 0.8 }}>Calculation breakdown</div>
                {det.steps.map((step, i) => {
                  if (step.value === null) return (
                    <div key={i} style={{ fontSize: 12, padding: "3px 0", fontStyle: "italic", fontWeight: step.label.includes("Conventional") ? 500 : 400, color: step.label.includes("Conventional") ? "#1E40AF" : "#D97706" }}>
                      {step.label.includes("Conventional") ? "ℹ️ " : "⚠ "}{step.label}
                    </div>
                  );
                  return (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 13, padding: "4px 0", borderBottom: "0.5px solid var(--color-border-tertiary)", gap: 8 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 8, color: "var(--color-text-secondary)" }}>
                        {step.num !== null && step.num !== undefined && (
                          <span style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", minWidth: 22, height: 22, borderRadius: "50%", border: "1.5px solid "+col.border, fontSize: 11, fontWeight: 500, color: col.text, flexShrink: 0 }}>
                            {String(step.num)}
                          </span>
                        )}
                        {step.label}
                      </span>
                      <span style={{ fontWeight: 500, whiteSpace: "nowrap" }}>{step.value}</span>
                    </div>
                  );
                })}
                <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 8, borderTop: "2px solid "+col.border, fontWeight: 500, fontSize: 14 }}>
                  <span style={{ color: col.text }}>{displayKey} price</span>
                  <span style={{ color: col.text }}>{fmt(ca[key])} EUR</span>
                </div>
                {!res.ok && <div style={{ marginTop: 8, fontSize: 12, color: "#92400E", background: "#FEF3C7", borderRadius: 6, padding: "6px 10px" }}>{"Tip: " + det.hint}</div>}
              </div>
              <div style={{ textAlign: "right", marginTop: 12 }}>
                <button onClick={nextQuestion} style={{ padding: "10px 24px", background: col.text, color: "white", border: "none", borderRadius: 8, fontSize: 14, fontWeight: 500, cursor: "pointer" }}>
                  {current < 5 ? "Next question →" : "See final result"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === "final") {
    const scoreColor = score >= 5 ? "#059669" : score >= 3 ? "#D97706" : "#DC2626";
    const scoreBg    = score >= 5 ? "#D1FAE5" : score >= 3 ? "#FEF3C7" : "#FEE2E2";
    const places = c ? PLACES_MAP(c) : {};
    return (
      <div style={{ padding: "1.5rem 1rem", maxWidth: 640, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 52, marginBottom: 8 }}>{score === 6 ? "🏆" : score >= 4 ? "👍" : "📚"}</div>
          <h2 style={{ fontSize: 22, fontWeight: 500, marginBottom: 8 }}>Final result</h2>
          <div style={{ display: "inline-block", background: scoreBg, borderRadius: 16, padding: "8px 28px", marginBottom: 8 }}>
            <span style={{ fontSize: 32, fontWeight: 500, color: scoreColor }}>{score}/6</span>
          </div>
          <p style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>
            {score === 6 ? "Perfect! All Incoterm prices mastered." : score >= 4 ? "Good work — a few points to review." : "Keep practising — the fundamentals need consolidating."}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 28 }}>
          {INCOTERMS.map(k => {
            const r = results[k]; const col = COLORS[k];
            const dk = k === "INCO4" ? c.incoterm4 : k === "DDP2" ? "DDP" : k;
            return (
              <div key={k} style={{ background: r && r.ok ? "#F0FDF4" : "#FFF1F2", border: "1.5px solid "+(r && r.ok ? "#34D399" : "#F87171"), borderRadius: 12, padding: "12px 14px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span>{ICONS[k]}</span>
                  <span style={{ fontWeight: 500, fontSize: 14, color: col.text }}>{dk}</span>
                  <span style={{ marginLeft: "auto", fontSize: 18 }}>{r && r.ok ? "✅" : "❌"}</span>
                </div>
                <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>Your answer: {r ? fmt(r.input)+" EUR" : "—"}</div>
                <div style={{ fontSize: 12, fontWeight: 500 }}>Expected: {fmt(ca[k])} EUR</div>
              </div>
            );
          })}
        </div>
        <div style={{ textAlign: "center" }}>
          <button onClick={startNewCase} style={{ padding: "12px 36px", fontSize: 15, background: "#4F46E5", color: "white", border: "none", borderRadius: 10, cursor: "pointer", fontWeight: 500 }}>
            New case
          </button>
        </div>
      </div>
    );
  }
  return null;
}

// Built by @frenkiofficial — https://github.com/frenkiofficial
"use strict";
function pcRound2(n) { return Math.round(n * 100) / 100; }
function pcMoney(n) {
  return "$" + Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function pcCalculate(inp) {
  var labor = inp.hours * inp.rate;
  var base = inp.material + labor;
  var overheadAmt = base * (inp.overhead / 100);
  var cost = base + overheadAmt;
  var marginRate = Math.min(95, Math.max(0, inp.margin)) / 100;
  var costPlus = marginRate >= 1 ? cost : cost / (1 - marginRate);
  // Value/demand adjustment: scores are 1-10, neutral at 5. Each point above/below moves price 2%.
  var adjust = 1 + ((inp.demand - 5) + (inp.value - 5)) * 0.02;
  var recommended = costPlus * adjust;
  // Charm-round to .99 for prices under $200, whole dollars above.
  var shelf = recommended < 200 ? Math.max(0.99, Math.ceil(recommended) - 0.01) : Math.round(recommended);
  var profit = shelf - cost;
  var profitPct = shelf > 0 ? (profit / shelf) * 100 : 0;
  var monthlyProfit = profit * inp.units;
  var monthlyRevenue = shelf * inp.units;
  var vsCompetitor = inp.competitor > 0 ? ((shelf - inp.competitor) / inp.competitor) * 100 : 0;
  return {
    labor: pcRound2(labor), base: pcRound2(base), overheadAmt: pcRound2(overheadAmt),
    cost: pcRound2(cost), breakEven: pcRound2(cost), costPlus: pcRound2(costPlus),
    adjustPct: pcRound2((adjust - 1) * 100), recommended: pcRound2(recommended),
    shelf: pcRound2(shelf), profit: pcRound2(profit), profitPct: pcRound2(profitPct),
    monthlyProfit: pcRound2(monthlyProfit), monthlyRevenue: pcRound2(monthlyRevenue),
    vsCompetitor: pcRound2(vsCompetitor),
    tiers: [
      { name: "Basic", price: pcRound2(shelf * 0.7), note: "Core offer, fewer extras" },
      { name: "Standard", price: pcRound2(shelf), note: "Recommended — full offer" },
      { name: "Premium", price: pcRound2(shelf * 1.6), note: "Priority + extras bundled" }
    ]
  };
}
function pcVerdict(r, inp) {
  if (r.profit <= 0) return "This price loses money — raise the margin or cut costs before selling.";
  if (r.vsCompetitor > 25) return "Priced well above your competitor. That can work with strong value, but expect price questions — be ready to show why.";
  if (r.vsCompetitor < -25) return "Priced well below your competitor. You may be leaving money on the table — test a higher price.";
  if (r.profitPct >= 40) return "Healthy margin and in line with the market. This is a price you can defend.";
  return "Workable, but the margin is thin. Small cost increases will eat the profit.";
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { pcCalculate: pcCalculate, pcVerdict: pcVerdict, pcMoney: pcMoney };
}
if (typeof document !== "undefined") {
  function pcEl(id) { return document.getElementById(id); }
  function pcRead() {
    return {
      name: pcEl("inName").value.trim() || "Your offer",
      material: parseFloat(pcEl("inMaterial").value) || 0,
      hours: parseFloat(pcEl("inHours").value) || 0,
      rate: parseFloat(pcEl("inRate").value) || 0,
      overhead: parseFloat(pcEl("inOverhead").value) || 0,
      margin: parseFloat(pcEl("inMargin").value) || 0,
      competitor: parseFloat(pcEl("inCompetitor").value) || 0,
      demand: parseFloat(pcEl("inDemand").value) || 5,
      value: parseFloat(pcEl("inValue").value) || 5,
      units: parseFloat(pcEl("inUnits").value) || 0
    };
  }
  function pcRender() {
    var inp = pcRead(), r = pcCalculate(inp);
    pcEl("demandVal").textContent = inp.demand + " / 10";
    pcEl("valueVal").textContent = inp.value + " / 10";
    pcEl("outName").textContent = inp.name;
    pcEl("outShelf").textContent = pcMoney(r.shelf);
    pcEl("outVerdict").textContent = pcVerdict(r, inp);
    var rows = [
      ["Materials / tools", pcMoney(inp.material)],
      ["Labour (" + inp.hours + " h × " + pcMoney(inp.rate) + ")", pcMoney(r.labor)],
      ["Overhead (" + inp.overhead + "%)", pcMoney(r.overheadAmt)],
      ["True cost (break-even price)", pcMoney(r.breakEven)],
      ["Cost-plus price at " + inp.margin + "% margin", pcMoney(r.costPlus)],
      ["Demand + value adjustment", (r.adjustPct >= 0 ? "+" : "") + r.adjustPct.toFixed(0) + "%"],
      ["Recommended price", pcMoney(r.shelf)],
      ["Profit per sale", pcMoney(r.profit) + " (" + r.profitPct.toFixed(1) + "% margin)"],
      ["Vs competitor (" + pcMoney(inp.competitor) + ")", (r.vsCompetitor >= 0 ? "+" : "") + r.vsCompetitor.toFixed(1) + "%"],
      ["Monthly revenue at " + inp.units + " sales", pcMoney(r.monthlyRevenue)],
      ["Monthly profit at " + inp.units + " sales", pcMoney(r.monthlyProfit)]
    ];
    pcEl("breakdown").innerHTML = rows.map(function (row, i) {
      return '<tr' + (i === 6 ? ' class="highlight"' : "") + "><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>";
    }).join("");
    var max = Math.max(r.cost, r.shelf, inp.competitor, 1);
    function bar(label, val, cls) {
      return '<div class="bar-row"><span>' + label + '</span><div class="bar-track"><div class="bar ' + cls + '" style="width:' + Math.max(2, (val / max) * 100) + '%"></div></div><strong>' + pcMoney(val) + "</strong></div>";
    }
    pcEl("bars").innerHTML = bar("Your cost", r.cost, "cost") + bar("Your price", r.shelf, "price") + bar("Competitor", inp.competitor, "comp");
    pcEl("tiers").innerHTML = r.tiers.map(function (t) {
      return '<div class="tier' + (t.name === "Standard" ? " featured" : "") + '"><h3>' + t.name + "</h3><p class=\"tier-price\">" + pcMoney(t.price) + "</p><p>" + t.note + "</p></div>";
    }).join("");
  }
  function pcApply(p) {
    pcEl("inName").value = p.name; pcEl("inMaterial").value = p.material; pcEl("inHours").value = p.hours;
    pcEl("inRate").value = p.rate; pcEl("inOverhead").value = p.overhead; pcEl("inMargin").value = p.margin;
    pcEl("inCompetitor").value = p.competitor; pcEl("inDemand").value = p.demand; pcEl("inValue").value = p.value;
    pcEl("inUnits").value = p.units; pcRender();
  }
  document.addEventListener("DOMContentLoaded", function () {
    var wrap = pcEl("presets");
    PC_DATA.presets.forEach(function (p) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = p.label; b.setAttribute("data-preset", p.id);
      b.addEventListener("click", function () {
        Array.prototype.forEach.call(wrap.children, function (c) { c.classList.toggle("active", c === b); });
        pcApply(p);
      });
      wrap.appendChild(b);
    });
    ["inName","inMaterial","inHours","inRate","inOverhead","inMargin","inCompetitor","inDemand","inValue","inUnits"].forEach(function (id) {
      pcEl(id).addEventListener("input", pcRender);
    });
    wrap.children[0].classList.add("active");
    pcApply(PC_DATA.presets[0]);
  });
}

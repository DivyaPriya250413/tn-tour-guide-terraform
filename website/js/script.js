(function () {
  "use strict";

  var places = [
    { name: "Meenakshi Amman Temple", type: "temple", city: "Madurai", best: "Oct to Mar",
      text: "Towering painted gateways and a hall of a thousand pillars in the heart of old Madurai." },
    { name: "Brihadeeswarar Temple", type: "temple", city: "Thanjavur", best: "Oct to Mar",
      text: "A Chola-era granite temple and UNESCO World Heritage Site with a 66 m vimana." },
    { name: "Ramanathaswamy Temple", type: "temple", city: "Rameswaram", best: "Oct to Apr",
      text: "Known for its long pillared corridors and the sacred wells inside the temple." },
    { name: "Shore Temple and Pancha Rathas", type: "temple", city: "Mahabalipuram", best: "Nov to Feb",
      text: "Pallava rock-cut monuments beside the Bay of Bengal." },
    { name: "Ooty", type: "hill", city: "Coimbatore", best: "Mar to Jun, Sep to Nov",
      text: "Tea gardens, the Nilgiri mountain railway and the Botanical Gardens." },
    { name: "Kodaikanal", type: "hill", city: "Madurai", best: "Mar to Jun",
      text: "A lake town with pillar rocks, pine forests and misty viewpoints." },
    { name: "Yercaud", type: "hill", city: "Salem", best: "Oct to Jun",
      text: "A quieter hill stop in the Shevaroy range with coffee estates and short treks." },
    { name: "Marina Beach", type: "beach", city: "Chennai", best: "Nov to Feb",
      text: "One of the longest urban beaches in India, best at sunrise and early evening." },
    { name: "Kanyakumari", type: "beach", city: "Kanyakumari", best: "Oct to Mar",
      text: "Where three seas meet. Watch the sunrise and take the ferry to the Vivekananda Rock." },
    { name: "Dhanushkodi", type: "beach", city: "Rameswaram", best: "Nov to Mar",
      text: "A ghost town on a narrow sand spit where the sea sits on both sides of the road." },
    { name: "Pichavaram Mangrove Forest", type: "nature", city: "Chidambaram", best: "Oct to Feb",
      text: "Boat through channels of mangroves, one of the largest mangrove forests in India." },
    { name: "Hogenakkal Falls", type: "nature", city: "Dharmapuri", best: "Aug to Dec",
      text: "Cauvery river cascades known for coracle rides." },
    { name: "Mudumalai National Park", type: "nature", city: "Ooty", best: "Oct to Jun",
      text: "Tiger reserve in the Nilgiri Biosphere with elephants and gaur." },
    { name: "Courtallam Falls", type: "nature", city: "Tenkasi", best: "Jun to Sep",
      text: "A cluster of waterfalls in the Western Ghats, popular in the monsoon." }
  ];

  var typeLabel = { temple: "Temple", hill: "Hill station", beach: "Beach", nature: "Nature" };

  var foods = [
    ["Idli, dosa and sambar", "The everyday breakfast across the state, served with coconut and tomato chutney."],
    ["Chettinad cuisine", "Peppery curries and kuzhambu from Karaikudi and the Chettinad region."],
    ["Madurai jigarthanda", "A cold milk, almond gum and ice cream drink that locals swear by in summer."],
    ["Kari dosa", "Madurai's thick dosa topped with spiced minced mutton."],
    ["Filter coffee", "Strong decoction with hot milk, served in a steel tumbler and dabara."],
    ["Pongal and vadai", "Rice and lentil dish with a crisp lentil fritter, a temple-town favourite."],
    ["Thanjavur kothu parotta", "Shredded flatbread stir-fried with egg, curry and spices."],
    ["Fresh seafood", "Fish fry and crab masala along the Chennai, Pondicherry and Rameswaram coast."]
  ];

  var placeList = document.getElementById("placeList");
  var foodList = document.getElementById("foodList");
  var chips = document.querySelectorAll(".chip");
  var itinerary = document.getElementById("itinerary");

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text) n.textContent = text;
    return n;
  }

  function renderPlaces(filter) {
    placeList.innerHTML = "";
    places.forEach(function (p) {
      if (filter !== "all" && p.type !== filter) return;
      var li = el("li", "place");
      li.setAttribute("data-type", p.type);
      li.appendChild(el("span", "band"));

      var body = el("div");
      body.appendChild(el("h3", "", p.name));
      body.appendChild(el("p", "", p.text));
      li.appendChild(body);

      var meta = el("div", "meta");
      meta.appendChild(el("strong", "", typeLabel[p.type] + " near " + p.city));
      meta.appendChild(document.createTextNode("Best: " + p.best));
      li.appendChild(meta);

      placeList.appendChild(li);
    });
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      chips.forEach(function (c) {
        c.classList.remove("is-active");
        c.setAttribute("aria-pressed", "false");
      });
      chip.classList.add("is-active");
      chip.setAttribute("aria-pressed", "true");
      renderPlaces(chip.getAttribute("data-filter"));
    });
  });

  function renderFood() {
    foods.forEach(function (f) {
      foodList.appendChild(el("dt", "", f[0]));
      foodList.appendChild(el("dd", "", f[1]));
    });
  }

  function buildItinerary() {
    var days = parseInt(document.getElementById("days").value, 10);
    if (isNaN(days) || days < 1) days = 1;
    if (days > 10) days = 10;

    var picked = Array.prototype.slice
      .call(document.querySelectorAll('input[name="interest"]:checked'))
      .map(function (i) { return i.value; });

    itinerary.innerHTML = "";

    if (picked.length === 0) {
      itinerary.appendChild(el("li", "empty", "Choose at least one interest to build an itinerary."));
      return;
    }

    // Rotate through the chosen interests so each day varies.
    var pools = picked.map(function (t) {
      return places.filter(function (p) { return p.type === t; });
    });
    var used = {};
    var count = 0;
    var round = 0;

    while (count < days && round < 50) {
      var pool = pools[round % pools.length];
      var next = pool.filter(function (p) { return !used[p.name]; })[0];
      round++;
      if (!next) {
        if (pools.every(function (pl) { return pl.every(function (p) { return used[p.name]; }); })) break;
        continue;
      }
      used[next.name] = true;
      count++;
      var li = el("li");
      li.appendChild(el("strong", "", next.name));
      li.appendChild(el("span", "", typeLabel[next.type] + " near " + next.city + ". Best months: " + next.best + "."));
      itinerary.appendChild(li);
    }

    if (count < days) {
      itinerary.appendChild(el("li", "empty", "That is every place on the list for your interests. Ask the AI guide for more ideas."));
    }
  }

  document.getElementById("planBtn").addEventListener("click", buildItinerary);

  renderPlaces("all");
  renderFood();
})();

// Fills the speaker and organizer photo grids from data.js.
(function () {
  var edition = window.SOE_EDITIONS[document.body.dataset.edition];
  var ROW_BREAK_BEFORE = "jianwen_xie"; // the second organizer row starts here

  function card(p) {
    var a = document.createElement("a");
    a.className = "person";
    a.href = p.url;
    a.target = "_blank";
    a.rel = "noopener";
    var img = document.createElement("img");
    img.src = "../" + p.photo;
    img.alt = p.name;
    var name = document.createElement("b");
    name.textContent = p.name;
    var aff = document.createElement("span");
    aff.textContent = p.aff;
    a.append(img, name, aff);
    return a;
  }

  function fill(id, keys) {
    var grid = document.getElementById(id);
    keys.forEach(function (key) {
      if (key === ROW_BREAK_BEFORE) {
        var br = document.createElement("i");
        br.className = "brk";
        grid.append(br);
      }
      grid.append(card(window.SOE_PEOPLE[key]));
    });
  }

  fill("speakers-grid", edition.speakers);
  fill("organizers-grid", edition.organizers);
})();

/* Shared material legend for every START page (folder: assets/).
   Edit this list once and every project page updates.
   A page shows the legend by containing: <aside class="legend" id="legend"></aside> */
(function () {
  var items = [
    { color: "#00B0F0", label: "Beton – prefab" },
    { color: "#00B050", label: "Beton – ter plaatse gestort" },
    { color: "#00FFCC", label: "Beton – platen" },
    { color: "#FF5050", label: "Prémuren / Architectonisch beton" },
    { color: "#FFE480", label: "Kalkzandsteen" },
    { color: "#BFBFBF", label: "Metselwerk – dragend" },
    { color: "#3A3937", label: "Metselwerk – niet-dragend" },
    { color: "#20C99D", label: "Prefabbeton – aanduiding stortzijde", shape: "triangle" }
  ];

  function render() {
    var box = document.getElementById("legend");
    if (!box) return;
    var html = "<h2>Legende</h2><ul>";
    items.forEach(function (it) {
      if (it.shape === "triangle") {
        html += '<li><span class="swatch triangle" aria-hidden="true">' +
          '<svg viewBox="0 0 24 21"><polygon points="12,1 23,20 1,20" fill="' + it.color + '"/></svg>' +
          "</span>" + it.label + "</li>";
      } else {
        html += '<li><span class="swatch" style="background:' + it.color + '" aria-hidden="true"></span>' +
          it.label + "</li>";
      }
    });
    box.innerHTML = html + "</ul>";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", render);
  } else {
    render();
  }
})();

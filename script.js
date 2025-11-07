window.addEventListener("load", () => {
  const zonesMap = document.getElementById("zonesMap");

  // Wait until SVG is loaded inside the <object>
  zonesMap.addEventListener("load", () => {
    const svgDoc = zonesMap.contentDocument;

    // Find clickable elements (example: paths, regions, or groups)
    const clickableZones = svgDoc.querySelectorAll("path, g, polygon");

    clickableZones.forEach(zone => {
      zone.style.cursor = "pointer";
      zone.addEventListener("click", () => {
        // Go to schools page
        window.location.href = "schools.html";
      });

      // Add hover effect
      zone.addEventListener("mouseover", () => {
        zone.style.opacity = 0.7;
      });
      zone.addEventListener("mouseout", () => {
        zone.style.opacity = 1;
      });
    });
  });
});

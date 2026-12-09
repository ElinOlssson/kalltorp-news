const lineStyles = {
  1: { background: "#FFFFFF", color: "#003C5C" },
  3: { background: "#0081C3", color: "#FFFFFF" },
  5: { background: "#EF3E42", color: "#FFFFFF" },
  17: { background: "#003C5C", color: "#F9E000" },
};

const lineTypes = {
    1: "images/traffic/tram-front.svg",
    3: "images/traffic/tram-front.svg",
    5: "images/traffic/tram-front.svg",
    17: "images/traffic/bus.svg",
}

async function getTrafficPage() {
  const data = await getTraffic();
  console.log(Object.keys(data));

  const trafficContainer = document.querySelector(".traffic-container");
  const trafficTemplate = document.querySelector(".traffic-template");

  for (const [line, faults] of Object.entries(data)) {
    for (const fault of faults) {
      const row = trafficTemplate.content.cloneNode(true);
      row.querySelector(".traffic-status").textContent = fault.severity;
      row.querySelector(".traffic-startTime").textContent = fault.startTime;
      row.querySelector(".traffic-endTime").textContent = fault.endTime;
      row.querySelector(".traffic-icon").src = lineTypes[line];
      const trafficLine = row.querySelector(".traffic-line");
      trafficLine.textContent = line;
      trafficLine.style.backgroundColor = lineStyles[line].background;
      trafficLine.style.color = lineStyles[line].color;
      trafficContainer.appendChild(row);
    }
  }
}

getTrafficPage();

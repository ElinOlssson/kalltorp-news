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
};

function formatTrafficDate(date) {
  return new Date(date).toLocaleString("sv-SE", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function renderTrafficLines(container, lines, showIcon = false) {
  for (const line of lines) {
    const trafficLine = document.createElement("span");

    trafficLine.classList.add("traffic-line");
    trafficLine.dataset.line = line;
    trafficLine.textContent = line;
    trafficLine.style.backgroundColor = lineStyles[line].background;
    trafficLine.style.color = lineStyles[line].color;

    if (showIcon) {
      const trafficIcon = document.createElement("img");

      trafficIcon.classList.add("traffic-icon");
      trafficIcon.src = lineTypes[line];
      trafficIcon.alt = line === "17" ? "Buss" : "Spårvagn";

      container.appendChild(trafficIcon);
    }

    container.appendChild(trafficLine);
  }
}

async function getTrafficPage() {
  const data = await getTraffic();

  const ongoingContainer = document.querySelector(".traffic-ongoing");
  const plannedContainer = document.querySelector(".traffic-planned");
  const trafficTemplate = document.querySelector(".traffic-template");

  const realTime = new Date();

  const displayedDisruptions = [];
  const allDisruptions = [];

  for (const [line, disruptions] of Object.entries(data)) {
    for (const disruption of disruptions) {
      const endTime = new Date(disruption.endTime);

      if (endTime <= realTime) {
        continue;
      }

      if (displayedDisruptions.includes(disruption.situationNumber)) {
        const existingDisruption = allDisruptions.find((item) => item.disruption.situationNumber === disruption.situationNumber);

        existingDisruption.lines.push(line);

        continue;
      }

      displayedDisruptions.push(disruption.situationNumber);
      allDisruptions.push({ lines: [line], disruption: disruption });
    }
  }

  allDisruptions.sort((a, b) => {
    let earliestFirst = new Date(a.disruption.startTime) - new Date(b.disruption.startTime);
    return earliestFirst;
  });

  for (const { lines, disruption } of allDisruptions) {
    const row = trafficTemplate.content.cloneNode(true);
    row.querySelector(".traffic-status").textContent = disruption.severity;
    row.querySelector(".traffic-description").textContent = disruption.description;
    row.querySelector(".traffic-startTime").textContent = formatTrafficDate(disruption.startTime);
    row.querySelector(".traffic-endTime").textContent = formatTrafficDate(disruption.endTime);
    const trafficLines = row.querySelector(".traffic-lines");

    renderTrafficLines(trafficLines, lines, true);
    const startTime = new Date(disruption.startTime);
    if (startTime <= realTime) {
      ongoingContainer.appendChild(row);
    } else {
      plannedContainer.appendChild(row);
    }
  }
  if (ongoingContainer.children.length === 0) {
    ongoingContainer.textContent = "Inga pågående trafikstörningar";
  }

  if (plannedContainer.children.length === 0) {
    plannedContainer.textContent = "Inga planerade trafikstörningar";
  }
}
const monitoredLines = document.querySelector(".traffic-monitored-lines");

renderTrafficLines(monitoredLines, Object.keys(lineStyles));

getTrafficPage();

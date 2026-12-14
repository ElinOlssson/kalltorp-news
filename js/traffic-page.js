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

/* Omvandlar datum formatet till text och rätt antal siffror*/
function formatTrafficDate(date) {
  return new Date(date).toLocaleString("sv-SE", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/*hämtar kollektivlinjes styling och innehåll och hämtar icon för buss eller spårvagn */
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

/* Byter ut severity beskrivning till mer passande */
const severityDescriptions = {
  slight: "Mindre störning",
  normal: "Trafikstörning",
  severe: "Allvarlig störning",
};

async function getTrafficPage() {
  try {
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

    /*sorterar pågående störningar till senaste först och kommande störningar till närmaste*/
    allDisruptions.sort((a, b) => {
      const startA = new Date(a.disruption.startTime);
      const startB = new Date(b.disruption.startTime);

      if (startA <= realTime && startB <= realTime) {
        return startB - startA;
      }

      return startA - startB;
    });

    for (const { lines, disruption } of allDisruptions) {
      const row = trafficTemplate.content.cloneNode(true);
      row.querySelector(".traffic-status").textContent = severityDescriptions[disruption.severity] || disruption.severity;
      row.querySelector(".traffic-description").textContent = disruption.description;
      row.querySelector(".traffic-startTime").textContent = formatTrafficDate(disruption.startTime);
      row.querySelector(".traffic-endTime").textContent = formatTrafficDate(disruption.endTime);
      row.querySelector(".traffic-title").textContent = disruption.title;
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
  } catch (error) {
    console.error(error);

    const trafficContainer = document.querySelector(".main-right-traffic");

    trafficContainer.innerHTML = `
      <h2>Trafikläget</h2>
      <p class="traffic-error">
        Det gick inte att hämta trafikinformationen.
        Försök igen senare.
      </p>
    `;
  }
}
const monitoredLines = document.querySelector(".traffic-monitored-lines");

renderTrafficLines(monitoredLines, Object.keys(lineStyles));

getTrafficPage();

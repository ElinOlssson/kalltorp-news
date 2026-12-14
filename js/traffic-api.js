async function getTraffic() {
  const response = await fetch("safety/traffic.php");
  if (!response.ok) {
    throw new Error("Det gick inte att hämta trafikdata");
  }
  const data = await response.json();
  return data;
}

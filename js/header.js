async function getHeader() {
  const response = await fetch("header.html");
  const header = await response.text();

  const headerContainer = document.querySelector(".header");

  headerContainer.innerHTML = header;
}

getHeader();

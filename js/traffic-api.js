

async function getTraffic() {

    const response = await fetch("safety/traffic.php");
    const data = await response.json();
    return data;
    
}

getTraffic();

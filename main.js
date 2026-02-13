// ALL API https://restcountries.com/v3.1/all?fields=name,capital,currencies

const grid = document.getElementById("grid");

async function loadAll() {
    grid.innerHTML = "Loading..."

    const response = await fetch("https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags")
    const data = await response.json();

    console.log(response);
    
    console.log(data);
    
    grid.innerHTML = ""

    

    data.forEach(country => {
        const currencyObj = country.currencies ? Object.values(country.currencies)[0] : null
        const currencyName = currencyObj?.name || "-"
        grid.innerHTML += `
            <div class="card">
                <img src="${country.flags.png}" alt="">
                <h3>${country.name.common}</h3>
                <p>${country.capital[0]}</p>
                <p>${currencyName}</p>
            </div>
        `
    });
}

loadAll();

const getCountry=async (country)=>
{
    try{
        const spinner=document.getElementById("loading-spinner");
        const response=await fetch("https://restcountries.com/v3.1/name/"+country);
        const data=await response.json();
        displayCountry(data);
        const output=document.getElementById("bordering-countries");
        output.innerHTML+=`<h2>Border Countries<h2>`
        for(let i=0;i<data[0].borders.length;i++)
        {
            const responseB=await fetch("https://restcountries.com/v3.1/alpha/"+data[0].borders[i]);
            const dataB=await responseB.json();
            displayBorder(dataB)
            
        }
        spinner.style.display="none";
        
       

    }catch(error)
    {
        console.log(error);
        alert("error loading country");
        const spinner=document.getElementById("loading-spinner");
        spinner.style.display="none";
    }
}

function displayCountry(country){
        const info=document.getElementById("country-info");
        info.innerHTML=`<h2>${country[0].name.common}</h2>
    <p><strong>Capital:</strong> ${country[0].capital[0]}</p>
    <p><strong>Population:</strong> ${country[0].population.toLocaleString()}</p>
    <p><strong>Region:</strong> ${country[0].region}</p>
    <img src="${country[0].flags.svg}" alt="${country[0].name.common} flag">`;
}

function displayBorder(country){
    const output=document.getElementById("bordering-countries");
    output.innerHTML+=`<h3>${country[0].name.common}<h3>
    <img Width=100 src="${country[0].flags.svg}" alt="${country[0].name.common} flag">`;
    

}

const input=document.getElementById("country-input");

const button=document.getElementById("search-btn");
button.addEventListener("click", () => {
    const spinner=document.getElementById("loading-spinner");
    spinner.style.display="block";
    getCountry(input.value);
    
});









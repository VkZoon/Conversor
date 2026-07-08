const valorReal = document.querySelector("#valorReal");
const btn = document.querySelector("#btn");
const res = document.querySelector("#resultado");
const valormoeda = document.querySelector("#valorMoeda");

btn.addEventListener("click", () =>{

    res.innerText = "";
    const moeda = parseFloat(valormoeda.value);
    const real = parseFloat(valorReal.value);

    const nomeMoeda = valormoeda.options[valormoeda.selectedIndex].text;

    const conver = real / moeda;
    const conversao = conver.toFixed(2);

    res.innerText = `R$ ${real} vale aproximandamente ${conversao} em ${nomeMoeda}`;
})
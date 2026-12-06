function showWelcome(){
document.getElementById("result").textContent="Welcome to Johnix Poultry Farm! Explore our products today.";
}
function checkOrder(){
let q=Number(document.getElementById("quantity").value);
if(q>0){document.getElementById("order").textContent="You selected "+q+" trays. Contact us to confirm availability and price.";}
else{document.getElementById("order").textContent="Please enter a valid quantity.";}
}
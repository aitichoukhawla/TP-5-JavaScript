let secret = 5; 
let tentatives = 0;
let trouve = false;
while (!trouve) {
    let prop = parseInt(prompt("Devinez un nombre entre 1 et 10 :"));
    tentatives++;
    if (prop < secret) {
        window.alert("Trop petit !");
    } 
    else if (prop > secret) {
        window.alert("Trop grand !");
    } 
    else {
        trouve = true;
        window.alert("Vous avez trouvé en " + tentatives + " tentative(s) !");
        console.log("Score :", tentatives);
    }
}
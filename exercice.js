//Exercice 2
let i = 0;
i = i + 1;
i = i + 1;
i = i + 1;
i = i + 1;
i = i + 1;
console.log(i);
//Le code est répétitif et long

//Exercice 3
let prenom="Leya";
let nom="Moussa";
let nomComplet= prenom+" "+nom;
console.log(nomComplet);

//Exercice 4
let interpol=`Bonjour ${prenom} comment vas-tu aujourd'hui ?`;
console.log(interpol);
let coucou="Bonjour "+ prenom + " comment vas-tu aujourd'hui ?"
console.log(coucou);

//Exercice 5
let phrase= "J'aime beaucoup la nouriture";
console.log(phrase.length) //=28;

//Exercice 6
let mot="Pancacke";
console.log(mot[0]) //= "P"

//Exercice 7
let couleur = ["rouge","jaune","bleu","vert","orange","rose"];
console.log(couleur.length) //= 6
console.log(`Dans le tableau il y a ${couleur.length} couleurs`);
console.log(couleur[2]) //='bleu'
console.log(`La couleur en position 2 est ${couleur[2]}.`);

//Exemple
let leprenom="Madeleine"
let text=`Bonjour ${leprenom}, je te propose un petit exercice de js; bla bla es-tu d'accord ${leprenom} de travailler avec moi ?`

/* ---------------------------- */

/* TESTS et COMPARAISONS */

//Exercice 5
let meteo = "Pluie"

if(meteo === "Neige"){
console.log("Met des bottes")
}else if (meteo === "Pluie"){
console.log("N’oublie pas ton parapluie")
}else if (meteo === "Soleil"){
console.log("Prends une casquette")
}
else{
    console.log("Je n'ai pas compris")
}

//Exercice 6
let age=Number(prompt("Quel est ton âge ?"))

if(age <= 12){
console.log("Enfant")
}else if(age>=12 && age<=18){
console.log("Adolescent")
}else{
console.log("Adulte")
}
/*---------*/

for(let i=1;i<=1000;i++){
    console.log(i)
}

//Je veux afficher en console 10 fois le mot "chat"

for(let i=1;i<=10;i++){
    console.log("chat")
}

//Je veux afficher les nombres de 0 à 1000 en ajoutant 2 à chaque fois
//3 façons d'incrémenter 1
//i++
//i=i+1
//1+=1
for(let i=0;i<=1000;i=i+2){
    console.log(i)
}

//Poulet
//Je veux afficher en console les lettres du mot poulet une par une
let mot="Poulet"
for(let i=0;i <= mot.length -1;i++ ){
    //afficher la lettre à la position i
    console.log(mot[i])
}
//J'ai une adresse mail: je teste si le mail contient bien un arobase
let mail="adresse.mail@gmail.com"
for(let i=0; i < mail.length -1;i++){
    //si la lettre que je suis entrain de lire est un arrobase alors j'affiche :"il y a un arobase"
    if(mail[i]==="@"){
        console.log("il y a un arobase")
    }
}

//On peut aussi parcourir les tableaux en prenant les éléments un par un

let mood=["😊","😐","😔","😴"]

for(let i=0; i<=mood.length-1;i++){
    //a chaque étape j'affiche l'élément de mon tableau qui est à la position i
    console.log(mood[i])
}

//Boucle spécial pour les TABLEAUX:
mood.forEach(element=>{
    console.log(element)
})
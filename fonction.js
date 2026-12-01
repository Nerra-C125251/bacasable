//Rôle: Aditionner deux nombres
//Paramètres: n1 n2 deux nombres
//Retour: Résultat de l'adition

function addition(n1,n2){
    return n1+n2
}

//Imaginer une fonction qui fait la somme d'un tableau de nombre
//Rôle: Aditionner les nombres d'un tableau
//Paramètres: tableauNombres un tableau de nombres
//Retour: Somme

function somme(tableauNombres){
    //je vais stoker la somme dans une variable
    let somme=0
    //je parcours mon tableau de nombre
    tableauNombres.forEach(nombre=>{
        somme=somme+nombre
    })
    return somme
}

//Rôle: Affiche dans le document (ma page web)
//Paramètres: Texte à afficher
//Retour: Rien

function AfficheDansBody(texte){
    document.querySelector("Body").innerHTML += texte
}
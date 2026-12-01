/* ----------------------------------------------
1. Le visiteur entre un mot de passe.
2. Si le mot de passe tapé contient plus de 12 caractères
Alors
J'affiche une pop-up: "Mot de passe valide"
Sinon
J'affiche une pop-up: "Mot de passe invalide"
-------------------------------------------------*/

let MotDePasse= prompt("Quel est votre mot de passe ?")
MotDePasse= MotDePasse.length

if(MotDePasse >= 12){
    alert("Mot de passe valide")
}else{
    alert("Mot de passe invalide")
}


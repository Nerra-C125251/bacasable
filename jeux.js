//Initiliser le score à 0
let score = 0;
//Créer une liste de questions
let questions=[
    "Combien font 3+4 ?",
    "Quelle est la couleur du ciel quand il fait beau ? (Sans majuscule)",
    "Quel mot-clé crée une varaible modifiable en JS ? (Sans majuscule)"
]
//Crée une liste de réponse
let reponses=[
    "7",
    "bleu",
    "let",
]
/*--------------------------------------------------------------------
Pour chaque question de la lise: 
Afficher la question avec prompt() et récupérer la réponse du joueur.
Si la réponse est égale strictement à la bonne réponse :
Ajouter 1 au score
Afficher avec alert() Bonne réponse
Sinon:
Afficher avec alert() Rater
--------------------------------------------------------------------*/
for (let i = 0; i <= questions.length -1; i++) {
  let reponseJoueur = prompt(questions[i]);

  if (reponseJoueur === reponses[i]) {
    score = score + 1;
    alert(`Bravo, bonne réponse ! Score actuel ${score}`);
  } else {
    alert(`Dommage ! La bonne réponse était : ${reponses[i]}`);
  }
}
alert(`Partie terminée ! Ton score final est de ${score} / ${questions.length}. Félicitations !`);
//Exercice 2
let table=[0,1,2,3,4,5,6,7,8,9,10]
let n=1
for(let i=0;i<=table.length-1;i++){
    console.log(`${i}x${n}=${i*n}`)
}

//Exercice 3
//à partir d'un tableau de note
let notes = [11, 17, 6, 18, 12, 3, 6];
let somme = 0;
notes.forEach(note=>{
    somme=somme+note
})
let moyenne=somme/notes.length
console.log(`La moyenne de l'élève est ${moyenne}`)


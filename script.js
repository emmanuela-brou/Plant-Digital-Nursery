const question = document.querySelector("#question");
const reponses = document.querySelector("#reponses");
const boutonSuivant = document.querySelector("#suivant");
const resultat = document.querySelector("#resultat");

//Les questions du quiz//
const questions = [
    {
        question: "C'est quoi la deuxième étapes à faire pour réaliser une pépinère ?",
        reponses: [
        "Le semis",
        "La préparation du substrat",
        "Le choix de substance"
    ],
    bonneReponse: 1
    },
    {
        question: "Qu'est-ce que le repiquage ?",
        reponses: [
            "L'arrosage des plants",
            "Le transfert des jeunes plants vers un autre emplacement",
            "La récolte des graines"
        ],
        bonneReponse: 1
    },
    {
        question: "Pourquoi réalise-t-on l'acclimatation des plants ?",
        reponses: [
            "Pour les habituer progressivement aux conditions extérieures",
            "Pour les faire grandir plus vite",
            "Pour leur bronsage"
        ],
        bonneReponse: 0
    },
    {
        question: "C'est quoi la deuxième phase d'un semis ? ",
        reponses: [
            "Faire un trou dans le pot",
            "Laver les graines de semis",
            "Faire un trou de 0.5-1cm dans le substrat"
        ],
        bonneReponse: 2
    },
    {
        question: "Après le semis que faut-il faire pour la reussite d'une pépinière ?",
        reponses: [
            "Faire des entretients",
            "Faire des photos",
            "Laisser les graine germer jusqu'a porter des fruits"
        ],
        bonneReponse: 0
    }
];
//vérification du type et la taille du tableau//
console.log("Mon tableau :", questions);
console.log("Type du tableau :", typeof questions);
console.log("Nombre de questions :", questions.length);
//suivre la question sur la quelle nous somme//
let numeroQuestion = 0;
function afficherQuestion() {
    const q = questions[numeroQuestion]; //pour afficher la question actuelle//
    question.textContent = q.question;  //pour afficher le texte de la question
    reponses.innerHTML = "";  //pour effacer les anciennes reponses//
    //pour afficher les éléments de reponse//
    q.reponses.forEach ((reponse, index) => {
        const bouton = document.createElement("button");
        bouton.textContent = reponse;
       bouton.addEventListener("click", function(){
        if(index === q.bonneReponse) {
            resultat.textContent = "Bonne réponse ! Bravo !";
        } else{
            resultat.textContent = "Mauvaise réponse. Essaie encore !";
        }
       });
       reponses.appendChild(bouton);
    });

}
boutonSuivant.addEventListener("click", function(){
    numeroQuestion++;       //augmente le numéro de la question de 1//
    console.log("Numéro actuel :", numeroQuestion);
    console.log("Nombre total de questions :", questions.length);
    if(numeroQuestion < questions.length) {
        afficherQuestion();
        resultat.textContent = "";
    } else {
        question.textContent = "Bravo ! Tu as terminé le quiz.";
        reponses.innerHTML = "";
        boutonSuivant.style.display = "none";  // masque le bouton//
    }
});
afficherQuestion();
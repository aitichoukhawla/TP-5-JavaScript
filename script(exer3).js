var QUESTIONS = [
  ["Quelle est la capitale de la France ?", "Paris"],
  ["Combien font 7 x 8 ?", "56"],
  ["Quel est le plus grand océan du monde ?", "Pacifique"],
  ["Combien de continents y a-t-il sur Terre ?", "7"],
  ["De quelle couleur est le ciel ?", "Bleu"]
];
window.lancerQuiz = function() {
  var score = 0;
  for (var i = 0; i < QUESTIONS.length; i++) {
    var question = QUESTIONS[i][0];
    var bonneReponse = QUESTIONS[i][1];
    var reponseUtilisateur = prompt(question);
    if (reponseUtilisateur.toLowerCase() == bonneReponse.toLowerCase()) {
      alert("Réponse juste !");
      score = score + 1;
    } else {
      alert("Réponse fausse !");
    }
  }
  alert("Vous avez répondu correctement à " + score + " questions sur " + QUESTIONS.length);
};
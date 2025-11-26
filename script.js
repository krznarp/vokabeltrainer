const vocab={"diverse": "unterschiedlich", "society": "Gesellschaft", "apartheid": "Apartheid", "relation": "Beziehung", "the pros and cons": "das Für und Wider", "reserve": "Schutzgebiet", "facet": "Facette", "rainbow": "Regenbogen", "lingua franca": "Verkehrssprache", "optimistic": "optimistisch", "pessimistic": "pessimistisch", "beyond": "jenseits", "transition": "Übergang", "resistance": "Widerstand", "rural": "ländlich", "hardship": "Härte", "incident": "Vorfall", "chameleon": "Chamäleon", "perception": "Wahrnehmung", "architect": "Architekt", "effort": "Anstrengung", "physical": "körperlich", "mood": "Stimmung", "theme": "Thema"};
let keys=Object.keys(vocab);
let current="";

function next(){
  current=keys[Math.floor(Math.random()*keys.length)];
  document.getElementById("word").innerText=current;
  document.getElementById("answer").value="";
  document.getElementById("result").innerText="";
}
function check(){
  let a=document.getElementById("answer").value.trim().toLowerCase();
  let sol=vocab[current].toLowerCase();
  if(a===sol) document.getElementById("result").innerText="✓ Richtig!";
  else document.getElementById("result").innerText="✗ Falsch! Lösung: "+vocab[current];
}
next();
"use strict"
let firstcard = 7;
let secondcard = 11;
let cards = [firstcard,secondcard];
let sum = firstcard + secondcard;
let messageEl = document.getElementById('message');
let sumEl = document.getElementById('sum');
let cardsEl = document.getElementById('cards');
let card;


function startGame(){
// This is used to render the cards
cardsEl.textContent = "Cards: " + cards[0]+ " " + cards[1];
    // this is performing the sum of the cards
    sumEl.textContent = "Sum: " + sum;
if (sum < 21) {
    
    messageEl.textContent = "Do you want to draw a new card?"
}
else if (sum === 21) {
    messageEl.textContent = "You've got Blackjack!"
}
else{
    messageEl.textContent = "You're out of the game!"
}
}

function newCard(){
    // we are going to draw a new card from the deck (2-11)
    card = Math.floor(Math.random()*(11-2+1)) +2
    // call the startGame() function
    //push card
    cards.push(card)
    // add the new card to the sum variable
    sum += card
    // the sum value should reflect the new changes made
    sumEl.textContent ="Sum: " +sum
    // it should now do the logical reasoning to see
    startGame()
    // the new card shold reflect
    cardsEl.textContent +="  "+ card
    
    
}

///function startGame(){
   // messageEl.textContent=''
  //  sumEl.textContent= 'Sum: '
   // cardsEl.textContent='Cards: '
  //  sum=0
//}

function loop() {
    for( let count = 1; count<11; count+=1 ){
         console.log(count)
    }
}
loop()

console.log(cards[2])

/// variable shadowing
let c = 200;
console.log(c);
{
    c=300
    console.log(c)
    console.log(d)
}
var d=40;

console.log(7n/6n)

let country =['Malawi','mnms']
console.log(country instanceof Array)
let nae = country[0]
console.log(nae instanceof Array)



// confirm decision 
let decision = window.confirm('Is it okay?')
let message = decision? 'deleting all data':'Cancelled'
console.log(message)

let name =window.prompt('What is your name?')
name = name? name:'anonymous'
let age = window.prompt("Hell" + name + "How old are you?")
alert( name + "is " + age + ' Old')

// 
console.log(2*3**3+1)

/// functions
let temp = [12,4,523,13,12,11,53,78];
let sums = 0
let meanTemp
for(let i=0; i< temp.length; i++ ){
    sum += temp[i];
}
// Calculate Mean Tempreture
meanTemp = sum / temp.length 
// print the results
console.log('mean:',meanTemp)


/// parametered functions

function add(first,second){
    return first+second

}
console.log(add(2,5))

function getElement( element, index){
    console.log(element[index])
}
getElement(temp,4)
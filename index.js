// count function
let count_el= document.getElementById('count-el');
let count =0;
function increment(){
    count= count + 1;
    count_el.innerText= count;
}

// save function
let entries = document.getElementById('saveEl')
function save(){
    let count_str = count + ' - '
    let entry = count
    entries.textContent += ' ' + count_str ;
    count_el.textContent = 0;
    count = 0
}  


// Strings

let username = 'per';
let message = 'You have 3 new notifications';

let messsagetoUser = message+ ', ' + username + '!';
console.log( messsagetoUser);



//
let welcome = document.getElementById('welcome-el')

let name = 'Per Harald Borgen'
let greetings = 'Welcome back  '

welcome.innerText = greetings + name
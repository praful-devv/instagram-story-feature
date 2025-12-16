let h1 = document.querySelector('h1')
let button = document.querySelector('button')
let body = document.querySelector('body')


let arr = [
  {
    Team: "CSK",
    primary: "Yellow",
    secondary: "Black",
    fullName: "Chennai Super Kings",
    trophies: 5,
    captain: "manhindra sing dhoni",
  },
  {
    Team: "DC",
    primary: "Blue",
    secondary: "Red",
    fullName: "Delhi Capitals",
    trophies: "0",
    captain: "Axar Patel ",
  },
  {
    Team: "MI",
    primary: "Blue",
    secondary: "White",
    fullName: "Mumbai Indians ",
    trophies: "5",
    captain: "Hardik Pandya",
  },
  {
    Team: "KKR",
    primary: "Purple",
    secondary: "Gold",
    fullName: "Kolkata Knight Riders",
    trophies: "3",
    captain: "Ajinkya Rahane",
  },
  {
    Team: "RCB",
    primary: "Red",
    secondary: "Black",
    fullName: "Royal Challengers Bengaluru",
    trophies: "1",
    captain: "Rajat Patidar",
  },
  {
    Team: "GT",
    primary: "Navy",
    secondary: "White",
    fullName: "Gujarat Titans",
    trophies: "1",
    captain: "Hardik Pandya",
  },
  {
    Team: "SHR",
    primary: "Orange",
    secondary: "Black",
    fullName: "Sunrisers Hyderabad",
    trophies: "1",
    captain: "rohit sharma",
  },
  {
    Team: "RR",
    primary: "Pink",
    secondary: "Black",
    fullName: "Rajasthan Royals",
    trophies: "0",
    captain: "virat kohli",
  },
  {
    Team: "PBKS",
    primary: "Red",
    secondary: "White",
    fullName: "Punjab Kings (PBKS)",
    trophies: "0",
    captain: "Shreyas Iyer",
  },
  {
    Team: "DC",
    primary: "Blue",
    secondary: "Red",
    fullName: "Delhi Capitals",
    trophies: "0",
    captain: "Axar Patel (",
  },
];





button.addEventListener('click',function(){
    let a = Math.floor(Math.random() * arr.length)

    h1.innerHTML = arr[a].fullName ;
    h1.style.backgroundColor = arr[a].primary;
    body.style.backgroundColor = arr[a].secondary;

})
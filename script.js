var myself = "My name is Abdul Basit.My father name is Afaq Ahmed.I study in class 9.My school name is The trainers school.I learn Mern stack development from SMIT(Saylani Mass IT Training)"

var hide = document.getElementById("para").innerHTML = myself.slice(0 , 22) +"..."+ `<button onclick="more()">Show More</button>`;
// document.writeln(hide)

function more() {
  document.getElementById("para").innerHTML = myself

}


// less

function less() {
    var less = document.getElementById("para").innerHTML = myself +`<button onclick="less()">Show less</button>`; 

console.log(less)
}

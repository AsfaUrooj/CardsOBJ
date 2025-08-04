
var cards = document.getElementById("profilecards");

var student =[
  {
    image: "\\download (1).jpg",
    name: "Noor Ahmed",
    age: 20,
    course: "Computer Science",
    email: "noor@gmail.com"
  },
  {
    image: "\\download.jpg",
    name: "Ayesha Amjad",
    age: 22,
    course: "Business Administration",
    email: "ayesha@gmail.com"
  },
  {
    image: "\\images.jpg",
    name: "Rabia Fatima",
    age: 21,
    course: "Engineering",
    email: "rabia@gmail.com"
  }
]
//  function seeMore(){

//   }
student.forEach(student => {
    cards.innerHTML += `
      <div class="card">
       <div class="img"> <img src="${student.image}" width="100" height="100"> <\div>
        <div class= "details"><strong>Name: </strong> ${student.name} <br>
        <strong>Age:</strong> ${student.age} <br>
        <strong>Course:</strong> ${student.course} <br>
        <strong>Email:</strong> ${student.email}
        <\div>
        <div class="btn"> <button> See more </button> </div>
        <\div>
      
    `;
  });

 
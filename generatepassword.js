let characters = ["A","B","C","D","E","F","G","H","I","G","K","L","/","=","+","-","1","2","3"]
let passwordEl = document.getElementById("pass")
function generate(){
  let password = ""
for(let i = 0; i<10;i++){
  password += characters[Math.floor(Math.random()*15)]
  passwordEl.textContent = "your password is : " + password
}

}
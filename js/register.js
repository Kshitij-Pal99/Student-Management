
let form = document.forms[0];

console.log(form);


form.addEventListener("submit",(e)=>{

    e.preventDefault();

    let inputs = document.querySelectorAll("input");

    let fname= inputs[0].value
    let lname= inputs[1].value
    let email= inputs[2].value
    let password= inputs[3].value
    let number= inputs[4].value
    let address= inputs[5].value


    console.log(fname, lname, email, password,number,address);
    
    let student ={

        fname:fname,
        lname:lname,
        email:email,
        password:password,
        address:address,
        mobileNumber:number
    

    }
    

let x = fetch("http://localhost:8080/savestudent", {
                    method :"POST",
                    headers : {
                        "Content-Type" : "application/json"
                    },

                    body : JSON.stringify(student)

})
// console.log(x); 

x.then((res)=>{
    return res.json()
    
}).then((res)=>{
console.log(res);

})
.catch((err)=>{
    console.log(err);
    
})
window.open("./login.html")

})
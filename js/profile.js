let fname = localStorage.getItem("fname");
let id = localStorage.getItem("id");
let lname = localStorage.getItem("lname");
let email = localStorage.getItem("email");
let address = localStorage.getItem("address");
let mobileNumber = localStorage.getItem("mobileNumber");
let password = localStorage.getItem("password");


let profile = document.getElementById("profile");
profile.innerHTML = `
<tr>
    <td>Id:</td>
    <td>${id}</td>
</tr>
<tr>
    <td>Fname:</td>
    <td>${fname}</td>
</tr>

<tr>
    <td>Lname:</td>
    <td>${lname}</td>
</tr>

<tr>
    <td>Email:</td>
    <td>${email}</td>
</tr>

<tr>
    <td>Address:</td>
    <td>${address}</td>
</tr>

<tr>
    <td>MobileNumber:</td>
    <td>${mobileNumber}</td>
</tr>

<tr>
    <td>Password:</td>
    <td>${password}</td>
</tr>`;

let deletebtn = document.getElementById("deletebtn");

deletebtn.addEventListener("click", (e) => {
  e.preventDefault();

  let x = fetch(`http://localhost:8080/deletestudent/${id}`, {
    method: "DELETE",
  });
  console.log(x);
  x.then((resp) => {
    console.log(resp);
    return resp.json();
  }).then((res) => {
    console.log(res);
    alert(res.msg);
  });
  localStorage.clear();
  window.open("./index.html");
});


let x = fetch(`http://localhost:8080/fetchimage/${id}`)
console.log(x);

x.then(response=>{
  console.log(response);
  return response.blob()
  
})
.then(res=>{
  console.log(res);
  let y =URL.createObjectURL(res);
  console.log(y);
  document.getElementById("picture").src=y;
 
})

let uploadBtn = document.getElementById("uploadBtn");
let imageInput = document.getElementById("imageInput");
uploadBtn.addEventListener("click",()=>{
    let file = imageInput.files[0];
    console.log(file);
    let formData = new FormData();
    formData.append("id",id);
    formData.append("file",file);
    let x = fetch(`http://localhost:8080/uploadimage/${id}`,{
        method : "PUT",
        body : formData
    })
    console.log(x);
    x.then(response=>{
        console.log(response);
        return(response.json())
    }).then(res=>{
       console.log(res.msg);
       
      alert(res.msg)
    })
  })
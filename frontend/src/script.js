async function f1(){
    // e.preventDefault();
    const x=document.getElementById("name").value
    const y=document.getElementById("email").value
    const z=document.getElementById("password").value

    const response=await axios.post("http://localhost:3000/user",{
        name:x,
        email:y,
        password:z
    })
    console.log(response)
    if(response.data.message==="success")
        alert("User created")
}

async function f2(){
    const response=await axios.get("http://localhost:3000/getUsers")
    console.log(response)
    const users = response.data.User
    const a=document.getElementById("get")
    let s=""
    for(let i=0;i<users.length;i++)
        s=s+users[i].name+" "+users[i].email+"<br>"
    a.innerHTML=s
}

async function f3(){
    const b=document.getElementById("getById").value
    const response=await axios.get(`http://localhost:3000/user/${b}`)
    const user=response.data.data
    console.log(user)
}
async function f4(){
    const b=document.getElementById("del").value
    const response=await axios.delete(`http://localhost:3000/user/${b}`)
    console.log(response)
}
const form =
document.querySelector("form");

form.addEventListener("submit",function(event){
    event.preventDefault();
    alert("Complaint Submitted Successfully");

});
const form =
document.querySelector("form");

form.addEventListener("submit",function(event){
    event.preventDefault();

    alert("Complaint Submitted Successfully");

    form.reset();
})
function trazckComlaint(){
    let id =
    document.getElementById("trackid")
    .ariaValueMax;
        let status =
        document.getElementById("status");
        if(id = = = "123"){
            statuz.innerHTML =
            "Complaint Status: In progress";
        } else {
            status.innerHTML =
            "Complaint Not Found";
             
        }
    }
    function trackcomplaint(){
        const id =
    document.getElementById("complaint-id").ariaValueMax;

    if(id !== ""){
        document.getElementById("status-result").innerHTML=
        "<h3>Status: In Process</h3>";
    }
    }
    
    
    
    
    
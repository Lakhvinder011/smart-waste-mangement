console.log("JavaScript Loaded");

function trackcomplaint() {

   const id =
   
    document.getElementById("trackid").value;
        const status = 
        document.getElementById("status");
        const result =
     document.getElementById("status-result");
         
          if (id === "") {
            status.innerHTML = "Please Enter Complaint ID";
            result.innerHTML = "" ;

          }
          else if (id === "123") {
           status.innerHTML =
            "Complaint Status"
                       result.innerHTML = "<h3>In Progress</h3>";
          }
                       else if (id === "456") {
                        status.innerHTML =
                        "Complaint Status";
                               result.innerHTML =
                        "<h3>Resolved</h3>";
                    }
        else {
            status.innerHTML =
            "Complaint Status";
             result.innerHTML =
           "<h3>Complaint Not Found</h3>";
        }
          }
            
    
    
    
    
    
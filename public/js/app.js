const API_BASE_URL = "http://localhost:3000";

function showMessage(message){
    const messageDiv = document.getElementById('message');
    messageDiv.innerHTML = message;
    setTimeout(()=>{
        messageDiv.innerHTML = "";
    }, 3000);
}


// function test(){
//     console.log("Form Submitted");
//     return false;
// }

//add new employee
document.addEventListener('DOMContentLoaded', function(){
    document.getElementById('addEmployeeForm').addEventListener('submit', async(e)=>{
        e.preventDefault();
        const name = document.getElementById('employeeName').value;
        const email = document.getElementById('employeeEmail').value;
        try{
            const response = await fetch(`${API_BASE_URL}/employees`,{
                method : 'POST',
                headers: {
                    'Content-Type' : 'application/json',
                },
                body : JSON.stringify({name, email})
            });
            const result = await response.json();
            if(response.ok){
                showMessage('Employee Added Successfully');
                document.getElementById('addEmployeeForm').reset();
                loadAllEmployees();
            }else{
                showMessage("Failed to add employee");
            }
        }catch(err){
            console.log("Error adding employee: ", err);
        }
    });
    loadAllEmployees();
})

// load existing employee
async function loadAllEmployees(){
    try{
        const response = await fetch(`${API_BASE_URL}/employees`);
        const data = await response.json();

        const table = document.getElementById('employeeTable');
        const tbody = document.getElementById('employeeTableBody');

        tbody.innerHTML = '';
        if(data && data.length > 0){
            data.forEach(employee=>{
                const row=  tbody.insertRow();
                row.innerHTML = `
                    <td>${employee.id}</td>
                    <td>${employee.name}</td>
                    <td>${employee.email}</td>
                `
            });
            table.style.display = 'table';
        }else{
            table.style.display = 'none';
            showMessage('No employee Found.');
        }
    }catch(err){
        console.log("Theres error loading all the employees: ", err);
    }
}

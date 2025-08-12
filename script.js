  let employees = [];
     let idCounter = 1;

        function addEmployee() {
            const name = document.getElementById("name").value.trim();
            const profession = document.getElementById("profession").value.trim();
            const age = document.getElementById("age").value.trim();
            const message = document.getElementById("msg");

            if (!name || !profession || !age) {
                message.textContent = "Error: Please make sure all the fields are filled before adding an employee!";
                message.className = "error";
                return;
            }

            const employee = {
                id: idCounter++,
                name,
                profession,
                age: parseInt(age)
            };

            employees.push(employee);
            message.textContent = "Success: Employee Added!";
            message.className = "success";
            renderEmployees();

            document.getElementById('name').value = "";
            document.getElementById('profession').value = "";
            document.getElementById('age').value = "";
        }

        function deleteEmployee(id) {
            employees = employees.filter(emp => emp.id !== id);
            renderEmployees();
        }

        function renderEmployees() {
            const list = document.getElementById("employeelist");

            list.innerHTML = employees.map(emp =>
                `<div class="employee">
                    <div style="display:flex; gap:30px; width:50vw">
                        <span> ${emp.name}</span>
                        <span> ${emp.profession}</span>
                        <span> ${emp.age}</span>
                    </div>
                    <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete User</button>
                </div>`
            ).join('');
        }
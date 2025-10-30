const form = document.getElementById('registrationForm');
const tableBody = document.querySelector('#studentTable tbody');
const studentIdInput = document.getElementById('studentId');
const submitBtn = document.getElementById('submitBtn');
const resetBtn = document.getElementById('resetBtn');

// --- READ: Retrieve and Display Data ---
function loadStudents() {
    // Get array of students from localStorage, or an empty array if none exists
    const students = JSON.parse(localStorage.getItem('students')) || [];
    tableBody.innerHTML = ''; // Clear existing records

    students.forEach((student, index) => {
        const row = tableBody.insertRow();

        row.insertCell().textContent = student.name;
        row.insertCell().textContent = student.idnum;
        row.insertCell().textContent = student.mail;
        row.insertCell().textContent = student.contact;


        // Actions cell (Edit & Delete buttons)
        const actionsCell = row.insertCell();
        
        const editButton = document.createElement('button');
        editButton.textContent = 'Edit';
        editButton.classList.add('edit-btn');
        editButton.onclick = () => editStudent(index);

        editButton.style.backgroundColor='orange';
        editButton.style.border='2px solid black';
        editButton.style.borderRadius='40%';
        editButton.style.padding='2px';
        editButton.style.margin='2px';

        
        const deleteButton = document.createElement('button');
        deleteButton.textContent = 'Delete';
        deleteButton.classList.add('delete-btn');
        deleteButton.onclick = () => deleteStudent(index);

        deleteButton.style.backgroundColor='red';
        deleteButton.style.border='2px solid black';
        deleteButton.style.borderRadius='40%';
        deleteButton.style.padding='2px';
        deleteButton.style.margin='2px'


        actionsCell.appendChild(editButton);
        actionsCell.appendChild(deleteButton);
    });
}

// --- CREATE & UPDATE: Handle Form Submission ---
form.addEventListener('submit', function(edit) {
    edit.preventDefault();

    const student = {
        name: document.getElementById('name').value,
        idnum: document.getElementById('idnum').value,
        mail: document.getElementById('mail').value,
        contact: document.getElementById('contact').value,
    };

    let students = JSON.parse(localStorage.getItem('students')) || [];
    const studentIndex = studentIdInput.value;

    if (studentIndex === '') {
        // CREATE: Add new student
        students.push(student);
    } else {
        // UPDATE: Replace existing student record
        students[studentIndex] = student;
        studentIdInput.value = ''; // Clear hidden ID after update
        submitBtn.textContent = 'Register Student';
        resetBtn.style.display = 'none';
    }

    localStorage.setItem('students', JSON.stringify(students));
    form.reset(); // Clear the form fields
    loadStudents(); // Refresh the table
});

// --- EDIT: Pre-fill form for Update ---
function editStudent(index) {
    const students = JSON.parse(localStorage.getItem('students')) || [];
    const studentToEdit = students[index];

    // Populate form fields with selected student's data
    document.getElementById('name').value = studentToEdit.name;
    document.getElementById('idnum').value = studentToEdit.idnum;
    document.getElementById('mail').value = studentToEdit.mail;
    document.getElementById('contact').value = studentToEdit.contact;

    // Set the hidden studentId to the array index for updating
    studentIdInput.value = index;
    
    // Change button text to reflect "Update" mode
    submitBtn.textContent = 'Update Student';
    resetBtn.style.display = 'inline-block';
}

// --- DELETE: Remove a Record ---
function deleteStudent(index) {
    if (confirm('Are you sure you want to delete this record?')) {
        let students = JSON.parse(localStorage.getItem('students')) || [];
        
        // Remove the student at the given index
        students.splice(index, 1);

        localStorage.setItem('students', JSON.stringify(students));
        loadStudents(); // Refresh the table
    }
}

// --- CANCEL EDIT ---
resetBtn.addEventListener('click', function() {
    form.reset();
    studentIdInput.value = '';
    submitBtn.textContent = 'Register Student';
    resetBtn.style.display = 'none';
});

// Initial load when the page starts
loadStudents();

const colname= document.getElementById("name");
const colid= document.getElementById("idnum");
const colmail=document.getElementById("mail");
const colno=document.getElementById("contact");
const coladd=document.getElementById("submitBtn");

colname.style.backgroundColor= 'white';
colid.style.backgroundColor= 'white';
colmail.style.backgroundColor= 'white';
colno.style.backgroundColor= 'white';
coladd.style.backgroundColor= 'white';

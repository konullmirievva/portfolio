import { projectCardData } from "./data.js";

const projectList = document.getElementById('projectList');
const addForm = document.getElementById('addProjectForm');
const projectName = document.getElementById('projectName');
const projectImage = document.getElementById('projectImage');
const projectDescription = document.getElementById('projectDescription');

let projects = JSON.parse(localStorage.getItem('projects')) || projectCardData;
localStorage.setItem('projects', JSON.stringify(projects));

function renderProjects() {
    projectList.innerHTML = '';
    projects.forEach((item, index) => {
        const card = document.createElement('div');
        card.classList.add('project-card');
        card.innerHTML = `
            <img src="${item.image}" alt="Project Image">
            <h3>${item.title}</h3>
            <p>${item.description}</p>
            <div class="card-actions">
                <button class="edit-btn" data-index="${index}">Edit</button>
                <button class="delete-btn" data-index="${index}">Delete</button>
            </div>
        `;
        projectList.appendChild(card);
    });

    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const i = e.target.dataset.index;
            const newTitle = prompt('Edit Project Title:', projects[i].title);
            const newDesc = prompt('Edit Description:', projects[i].description);
            if(newTitle) projects[i].title = newTitle;
            if(newDesc) projects[i].description = newDesc;
            localStorage.setItem('projects', JSON.stringify(projects));
            renderProjects();
        });
    });

    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', e => {
            const i = e.target.dataset.index;
            if(confirm('Are you sure to delete this project?')) {
                projects.splice(i,1);
                localStorage.setItem('projects', JSON.stringify(projects));
                renderProjects();
            }
        });
    });
}

addForm.addEventListener('submit', e=>{
    e.preventDefault();

    const file = projectImage.files[0];
    if(file) {
        const reader = new FileReader();
        reader.onload = function() {
            const imageUrl = reader.result; 
            addNewProject(imageUrl);
        }
        reader.readAsDataURL(file); 
    } else {
        addNewProject("https://picsum.photos/300/160");
    }
});

function addNewProject(imageUrl) {
    const newProject = {
        id: Date.now(),
        title: projectName.value,
        image: imageUrl,
        description: projectDescription.value
    };
    projects.unshift(newProject);
    localStorage.setItem('projects', JSON.stringify(projects));
    addForm.reset();
    renderProjects();
}


renderProjects();

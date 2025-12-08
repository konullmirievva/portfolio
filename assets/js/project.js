import { projectCardData } from "./data.js";

const projectCardRow = document.querySelector('.project-card-row');
const searchInput = document.querySelector('.searchInput');


let projects = JSON.parse(localStorage.getItem('projects')) || projectCardData;

//* PROJECT SEARCH
const writeProjectHtml = () => {

    projectCardRow.innerHTML = "";
    const searchVal = searchInput.value.trim().toLowerCase();
    const filteredProject = projects.filter(item => {
        return searchVal === '' || item.title.toLowerCase().includes(searchVal);
    });
    if (filteredProject.length === 0) {
        projectCardRow.innerHTML = `<p>No results found</p>`;
    } else {
        filteredProject.forEach((item, index) => {
            projectCardRow.innerHTML += `
            <a href="#">
              <div class="card-img">
                  <img src="${item.image}" alt="">
              </div>
              <div class="card-text">
                  <h2>${item.title}</h2>
                  <p>${item.description}</p>
                  <div class="tech-stack">
                      <div class="tech-item"><i class="fa-brands fa-square-js"></i><p>Javascript</p></div>
                      <div class="tech-item"><i class="fa-brands fa-html5"></i><p>HTML5</p></div>
                      <div class="tech-item"><i class="fa-brands fa-css3-alt"></i><p>CSS</p></div>
                  </div>
              </div>
              <div class="arrow"><i class="fa-solid fa-arrow-right"></i></div>
            </a>`;
        });
    }
}
searchInput.addEventListener('input', writeProjectHtml);

writeProjectHtml();



//? EDIT DELETE
export const deleteProject = (id) => {
    projects = projects.filter(p => p.id !== id);
    localStorage.setItem('projects', JSON.stringify(projects));
    writeProjectHtml();
}

export const editProject = (id, newTitle, newDescription) => {
    const project = projects.find(p => p.id === id);
    if (project) {
        project.title = newTitle;
        project.description = newDescription;
        localStorage.setItem('projects', JSON.stringify(projects));
        writeProjectHtml();
    }
}

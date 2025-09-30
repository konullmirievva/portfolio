import {projectCardData, techItemData, worksData, skillsData,slideItemData,generalSkillsDt, frontEndSkillsDt} from "./data.js";
const projectCardRow = document.querySelector('.project-card-row');
const techStack = document.querySelector('.tech-stack');
const  worksArea = document.querySelector('.works-area');
const skills = document.querySelector('.skills')
const slideTrack = document.querySelector('.slide-track');
const generalSkills = document.querySelector('#general');
const frontendSkills = document.querySelector('#frontEnd');
const searchForm = document.querySelector('.seaarchForm');
const searchInput = document.querySelector('.searchInput');


///Search project hisse
const writeProjectHtml =()=>{
      if (!projectCardRow) return; 
       projectCardRow.innerHTML = "";
      const searchVal = searchInput.value.trim().toLowerCase();
      const filteredProject = projectCardData.filter(item=>{
      return  searchVal==''|| item.title.toLowerCase().includes(searchVal)
      })
    
      
    if (filteredProject==0) {
        projectCardRow.innerHTML+=`<p>No results found</p>`
    }else{
         filteredProject.forEach(item => {
    projectCardRow.innerHTML += `<a href="#">
      <div class="card-img">
          <img src="${item.image}" alt="">
      </div>
      <div class="card-text">
          <h2>${item.title}</h2>
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Sed eligendi beatae ducimus alias,
              in culpa iure adipisci, tempora ullam, velit reprehenderit amet id architecto veritatis!
              Facere praesentium rerum totam itaque? Lorem ipsum dolor sit amet consectetur
              adipisicing elit. Quod, aut.</p>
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
window.writeProjectHtml = writeProjectHtml
if (searchInput) {
  searchInput.addEventListener('input', writeProjectHtml);
} //

const writeIndexHtml =()=>{
    techStack.innerHTML=''
techItemData.map(item=>{
    techStack.innerHTML+=`<div class="tech-item" data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000">${item.image ? `<div class="scss-icon"><img src="${item.image}" alt=""></div>` : `<i class="${item.icon}"></i>`}
                                    <p>${item.title}</p>
                                </div>`
})

worksArea.innerHTML = ''
worksData.map(item=>{
    worksArea.innerHTML+=`<div class="item ${item.class}" data-aos="${item.dataAos}"  data-aos-duration="1000">
                            <div class="item-img">
                                <img src="${item.image}" alt="${item.image}">
                            </div>
                            <div class="item-text">
                                <p>${item.title}</p>
                                <i class="fa-solid fa-arrow-right"></i>
                            </div>
                        </div>`
})

slideTrack.innerHTML=''
for(let i = 0; i<2; i++){
   slideItemData.map(item=>{
     slideTrack.innerHTML+=`
      <div class="item">
                ${item.img ? `<div class="scss-icon"><img src="${item.image}" alt=""></div>` : `<i class="${item.icon}"></i>`}
                    <span>${item.title}</span>
                    </div>`
   })
}

generalSkills.innerHTML='';
generalSkillsDt.forEach(item=>{
    generalSkills.innerHTML+=`<p>${item.skill}</p>`
})

frontendSkills.innerHTML=''
frontEndSkillsDt.map(item=>{
    frontendSkills.innerHTML+=`<p>${item.skill}</p>`
})
}
window.writeIndexHtml = writeIndexHtml

const writeAboutHtml=()=>{
    if (!skills) return;   
skills.innerHTML=''
skillsData.map(item=>{
    skills.innerHTML+=`
                            <p><span>${item.title}:</span>${item.description}</p> `
})
}
window.writeAboutHtml = writeAboutHtml


//TAB
function showTabContent(divId){
    let tabContent;
    tabContent = document.querySelectorAll('.tabContent')
tabContent.forEach(item=>{
item.style.display="none"
})
document.getElementById(divId).style.display="block"
}
window.showTabContent = showTabContent
let defaultBtn = document.getElementById('default')
if (defaultBtn) {
  defaultBtn.click(); 
}
//clicklenen buttonun backgr deyismesi
document.querySelectorAll('.tab button').forEach(btn => {
    btn.addEventListener('click', (e) => {
         document.querySelectorAll('.tab button').forEach(item=> {
            item.style.backgroundColor = '';
        });

        e.target.style.backgroundColor = 'rgba(75, 75, 75, 0.354)';
    }
)
})


document.addEventListener('DOMContentLoaded', () => {
  if (document.querySelector('.skills')) writeAboutHtml();
  if (document.querySelector('.project-card-row')) writeProjectHtml();
  if (document.querySelector('.tech-stack')) writeIndexHtml();
});
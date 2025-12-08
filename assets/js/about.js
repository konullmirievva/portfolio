import {skillsData, generalSkillsDt, frontEndSkillsDt  } from "./data.js";
const skills = document.querySelector('.skills')
const generalSkills = document.querySelector('#general');
const frontendSkills = document.querySelector('#frontEnd');

const writeAboutHtml = ()=>{
//* Bacariqlar
    skills.innerHTML=''
    skillsData.map(item=>{
        skills.innerHTML+=`
                                <p><span>${item.title}:</span>${item.description}</p> `
    })
}
//* TAB
const createTab = ()=>{
    generalSkills.innerHTML='';
generalSkillsDt.forEach(item=>{
    generalSkills.innerHTML+=`<p>${item.skill}</p>`
})

frontendSkills.innerHTML=''
frontEndSkillsDt.map(item=>{
    frontendSkills.innerHTML+=`<p>${item.skill}</p>`
})

//* default olaraq hansi buttonun yazilarinin gorunmesi
let defaultBtn = document.getElementById('default')

if (defaultBtn) {
  defaultBtn.click();
  defaultBtn.style.backgroundColor ='rgba(75, 75, 75, 0.354)'
 
}
document.querySelectorAll('.tab button').forEach(btn => {
    btn.addEventListener('click', (e) => {
        defaultBtn.style.backgroundColor =''
         document.querySelectorAll('.tab button').forEach(item=> {
            item.style.backgroundColor = '';
        });

        e.target.style.backgroundColor = 'rgba(75, 75, 75, 0.354)';
    }
)
})



}
function showTabContent(divId){
    let tabContent;
    tabContent = document.querySelectorAll('.tabContent')
tabContent.forEach(item=>{
item.style.display="none"
})
document.getElementById(divId).style.display="block"
}

window.showTabContent = showTabContent
writeAboutHtml()
createTab()
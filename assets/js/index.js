import { techItemData, worksData, slideItemData } from "./data.js";
const techStack = document.querySelector('.tech-stack');
const worksArea = document.querySelector('.works-area');
const slideTrack = document.querySelector('.slide-track');

const writeIndexHtml = () => {
    //* TECH-STACK 
    techStack.innerHTML = ''
    techItemData.map(item => {
        techStack.innerHTML += `<div class="tech-item" data-aos="flip-left"
     data-aos-easing="ease-out-cubic"
     data-aos-duration="2000">${item.image ? `<div class="scss-icon"><img src="${item.image}" alt=""></div>` : `<i class="${item.icon}"></i>`}
                                    <p>${item.title}</p>
                                </div>`
    })
    //* WORKS
    worksArea.innerHTML = ''
    worksData.map(item => {
        worksArea.innerHTML += `<div class="item ${item.class}" data-aos="${item.dataAos}"  data-aos-duration="1000">
                            <div class="item-img">
                                <img src="${item.image}" alt="${item.image}">
                            </div>
                            <div class="item-text">
                                <p>${item.title}</p>
                                <i class="fa-solid fa-arrow-right"></i>
                            </div>
                        </div>`
    })
    //* SLIDE
    slideTrack.innerHTML = ''
    for (let i = 0; i < 2; i++) {
        slideItemData.map(item => {
            slideTrack.innerHTML += `
      <div class="item">
                ${item.image ? `<div class="scss-icon"><img src="${item.image}" alt=""></div>` : `<i class="${item.icon}"></i>`}
                    <span>${item.title}</span>
                    </div>`
        })
    }
}

window.writeIndexHtml = writeIndexHtml




writeIndexHtml()
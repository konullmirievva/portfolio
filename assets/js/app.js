import {  footerLinkData} from "./data.js";

const socialIcon = document.querySelector('.social-icons')

//*FOOTER SOCIAL
const writeSocialIcons = () => {
    if (!socialIcon) return;
    socialIcon.innerHTML = '';
    footerLinkData.forEach(item => {
        socialIcon.innerHTML += `<a href="${item.href}"><i class="${item.icon}"></i></a>`;
    });
}

 

// assets/js/app.js və ya index.js faylınıza əlavə edin


writeSocialIcons()







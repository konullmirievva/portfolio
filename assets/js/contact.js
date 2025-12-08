import { contactLinksDt } from "./data.js";
const emailNum = document.querySelector('.email-num')
document.addEventListener('DOMContentLoaded', () => {


  const inputIds = ['name', 'email', 'subject', 'message'];  //? Textarea daxil

  form.addEventListener('submit', function (e) {
    let valid = true;
    inputIds.forEach(id => {
      const input = document.getElementById(id);
      const errGroup = input.closest('.form-err-group') || input.parentElement;
      //* NAME CHECK
      if (id === 'name') {
        const fixedName = /^[A-Za-z\s]+$/;
        if (!fixedName.test(input.value.trim())) {
          errGroup.classList.add('error');
          valid = false;
          return;
        } else {
          errGroup.classList.remove('error');
        }
      }

      //!  EMAIL CHECK
      if (input.type === 'email') {
        if (input.value.trim() === '' || !input.checkValidity()) {
          errGroup.classList.add('error');
          valid = false;
        } else {
          errGroup.classList.remove('error');
        }
      } else {
        if (input.value.trim() === '') {
          errGroup.classList.add('error');
          valid = false;
        } else {
          errGroup.classList.remove('error');
        }
      }
    });

    if (!valid) {
      e.preventDefault();
      e.stopImmediatePropagation();
      const firstInvalid = form.querySelector('.form-err-group.error input, .form-err-group.error textarea');
      if (firstInvalid) firstInvalid.focus();
      return false;
    }

  }, { capture: true }); 
});


const writeContactHtml = () => {
  emailNum.innerHTML = ''
  contactLinksDt.map(item => {
    emailNum.innerHTML += `<a target="_blank" rel="noreferrer noopener"
                                href="${item.href}"><span>${item.title}</span><span>${item.description}</span></a>
                            `
  })
}

writeContactHtml()
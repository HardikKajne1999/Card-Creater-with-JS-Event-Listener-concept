const submit = document.querySelector('#submit');
const form = document.querySelector('form');
const divs = document.querySelector('#divs');
const myName = document.querySelector('#name');
const role = document.querySelector('#role');
const bio = document.querySelector('#bio');
const photo = document.querySelector('#photo');

form.addEventListener('submit',(e)=>{
    e.preventDefault();
    console.log('form submitted');    
    let div = document.createElement('div');
    div.classList.add('div');
    let div1 = document.createElement('div');
    div1.classList.add('image');
    div.append(div1);
    let img = document.createElement('img');
    div1.append(img);
    img.src = `${photo.value}`;
    const h2 = document.createElement('h2');
    h2.textContent = `${myName.value}`;
    img.alt = `${myName.value}`;
    div.append(h2);
    const p = document.createElement('p');
    p.textContent = `${role.value}`;
    div.append(p);
    const span = document.createElement('span');
    span.textContent = `${bio.value}`;
    div.append(span);

    divs.append(div);

    form.reset();

})

let input = document.querySelector('.input');
let btn = document.querySelector('.send');
let note = document.querySelector('.note');
let list = document.querySelector('.list');
let darkLight = document.querySelector('.lightDark');
let body = document.body;
let star1 = document.createElement('span');
let star2 = document.createElement('span');
let star3 = document.createElement('span');
star1.classList.add('star');

localStorage.setItem('Film1', 'Я легенда');
localStorage.setItem('Film2', 'Аватар пламя и пепел');
localStorage.setItem('Film3', 'Титаник');
localStorage.setItem('Film4', 'Интерстеллар');
localStorage.setItem('Osenka', '8');
localStorage.setItem('Osenka2', '2');
localStorage.setItem('Osenka3', '7');
localStorage.setItem('Osenka4', '9');

btn.addEventListener('click', () => {
    if (input.value.trim() === '') {
        alert('Что-то напиши животное!');
        return;
    }

    const value = input.value.toLowerCase().trim();
    let img = null;
    let osenka = 0;

    if (value === 'я легенда') {
        img = document.createElement('img');
        img.src = 'https://ru-images.kinorium.com/movie/1080/360395.jpg?1677684074';
        osenka = +localStorage.getItem('Osenka');
    } else if (value === 'аватар пламя и пепел') {
        img = document.createElement('img');
        img.src = 'https://avatars.mds.yandex.net/get-kinopoisk-image/10703959/9e1359f1-63da-4f34-b857-b00b308462a9/600x900';
        osenka = +localStorage.getItem('Osenka2');
    } else if (value === 'титаник') {
        img = document.createElement('img');
        img.src = 'https://avatars.mds.yandex.net/get-kinopoisk-image/1773646/9ef93477-736c-4b5f-9cc8-3a602316efbd/180';
        osenka = +localStorage.getItem('Osenka3');
    } else if (value === 'интерстеллар') {
        img = document.createElement('img');
        img.src = 'https://avatars.mds.yandex.net/get-kinopoisk-image/1704946/39da639d-9f89-4cfa-98ee-ebbb1293fc44/180';
        osenka = +localStorage.getItem('Osenka4');
    }

    if (!img) return;

    img.width = 100;

    let Film = document.createElement('li');
    Film.classList.add('note');
    list.appendChild(Film);

    let star = document.createElement('span');
    star.classList.add('star');
    star.textContent = '★';

    if (osenka < 5) {
        star.style.color = 'rgb(228, 48, 48)';
        star.classList.add('star-red');
    } else if (osenka < 8) {
        star.style.color = 'rgb(224, 255, 25)';
        star.classList.add('star-yellow');
    } else {
        star.style.color = 'rgb(40, 255, 25)';
        star.classList.add('star-green');
    }

    let p = document.createElement('p');
    p.textContent = input.value;

    // Дата создания li
    let dateSpan = document.createElement('span');
    let now = new Date();
    let day = String(now.getDate()).padStart(2, '0');
    let month = String(now.getMonth() + 1).padStart(2, '0');
    let year = now.getFullYear();
    dateSpan.textContent = `Добавлен: ${day}.${month}.${year}`;
    dateSpan.classList.add('li-date');

    let delt = document.createElement('span');
    delt.classList.add('delete');
    delt.classList.add('delt');
    delt.textContent = '🗑️';

    delt.addEventListener('click', () => {
        list.removeChild(Film);
    });

    Film.appendChild(img);
    Film.appendChild(star);
    Film.appendChild(p);
    Film.appendChild(dateSpan);
    Film.appendChild(delt);
});

span.textContent = list.children.length;

quit.addEventListener('click', () => {
    window.close();
});

const clock = document.querySelector(".clock");
const time = document.createElement("div");
time.classList.add("time");
clock.appendChild(time);

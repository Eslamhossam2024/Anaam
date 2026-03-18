// change phone image
let img = document.querySelector('.img');

function phone(x) {
    img.src = x;
}

// change background
let container = document.querySelector('.container');

function bg(image) {
    container.style.backgroundImage = "url(" + image + ")";
}
//scroll
let up = document.getElementById('up');
window.onscroll = function () {
    if(scrollY >= 20) {
        up.style.display = 'block';
    }else {
        up.style.display = 'none ';
    }
}
up.onclick = function () {
    scroll({
        top:0,
        left:0,
        bahavior:'smooth'
    })
}
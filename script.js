const daily = document.getElementById('daily');
const weekly = document.getElementById('weekly');
const monthly = document.getElementById('monthly');
const innerBoxes = document.querySelectorAll('.inner');


let data = [];
const labels = {
    daily: "Last Day",
    weekly: "Last Week",
    monthly: "Last Month"
}

fetch('/data.json')
.then(function(response){
    if(!response.ok) return console.log('Hiba tortent!');

    return response.json();
})
.then(function(json){
    data = json;
    updateDom('daily');
})

const updateDom = function(view){
    data.forEach(function(item,index){
        const box = innerBoxes[index];
        box.innerHTML = '';

        let div = document.createElement('div');
        let p1 = document.createElement('p');
        p1.textContent = item.title;
        let img = document.createElement('img');
        img.src = 'images/icon-ellipsis.svg';

        div.appendChild(p1);
        div.appendChild(img);

        let div2 = document.createElement('div');
        let h2 = document.createElement('h2');
        h2.textContent = item.timeframes[view].current + 'hrs';
        let p2 = document.createElement('p');
        p2.classList.add('innerText');
        p2.textContent = labels[view] + ' - ' + item.timeframes[view].previous + 'hrs';

        div2.appendChild(h2);
        div2.appendChild(p2);

        box.appendChild(div);
        box.appendChild(div2);
    })
}

daily.addEventListener('click', () => updateDom('daily'));
weekly.addEventListener('click', function(){
    updateDom('weekly');
})
monthly.addEventListener('click', function(){
    updateDom('monthly');
})



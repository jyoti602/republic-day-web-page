
function generateWish() {
    const name = document.getElementById("username").value.trim();
    const wishElement = document.getElementById("wish");

    if (!name) {
        wishElement.innerText = "कृपया अपना नाम दर्ज करें!";
        wishElement.style.color = "red";
        wishElement.style.fontSize = "18px";
        wishElement.style.fontWeight = "500";
    } else {
        wishElement.innerText =
            `🎉 ${name} जी, आपको गणतंत्र दिवस की हार्दिक शुभकामनाएँ!  Jai Hind!`;
        wishElement.style.color = "#138808";
        wishElement.style.fontWeight = "600";
        wishElement.style.fontSize = "20px";
    }
}
document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const target = document.querySelector(targetId);

        if (target) {
            const headerOffset = 90;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const showFlagBtn = document.getElementById('showFlagBtn');
const flagWrapper = document.querySelector('.flag-wrapper');
const flowersContainer = document.querySelector('.flowers');

function createFlower() {
    const flower = document.createElement('div');
    flower.classList.add('flower');
    
    
    flower.style.left = Math.random() * 200 - 100 + 'px';
   
    flower.style.fontSize = (Math.random() * 15 + 15) + 'px';
   
    const duration = Math.random() * 2 + 3; // 3s to 5s
    flower.style.animationDuration = duration + 's';
    
    flower.innerText = "🌸🌼🌺"; 
    
    flowersContainer.appendChild(flower);
    
    flower.addEventListener('animationend', () => flower.remove());
}
let flowerInterval;
function startFlowerRain() {
    if (flowerInterval) return;
    flowerInterval = setInterval(createFlower, 300);
}
showFlagBtn.addEventListener('click', () => {
    flagWrapper.classList.remove('hidden');
    startFlowerRain();
});
                   
let text = document.getElementById('text')
let timeOut = document.getElementById('time')
let btn = document.getElementById('btn')
let level = document.getElementById('levels')
let userText = document.getElementById('usertext')
let valid = document.getElementById('valid')

const randomText = [
  "This is only the beginning.",
  "Every step forward demands more focus.",
  "Progress requires patience, discipline, and consistency.",
  "Pressure builds when comfort disappears and effort becomes mandatory.",
  "Only those who adapt under stress continue moving forward.",
  "Complex decisions, limited time, and high expectations define this stage.",
  "Mastery is tested when failure is costly and precision is required.",
  "Control the chaos, execute without hesitation, and outperform expectations."
];
let i = 0
text.textContent = randomText[i]
   timeOut.textContent = 120
        function countDown(){
            timeOut.innerHTML -= 1
            if (timeOut.innerHTML === '0'){
                clearInterval(counter)
                console.log('time is over')
                valid.textContent = 'time is over'
            } 
        }
        let counter = setInterval(countDown, 1000)


btn.onclick = function(event){
    event.preventDefault()
    
        if(userText.value.trim().toLowerCase() === randomText[i].toLowerCase() && timeOut.innerHTML > 0){
            i++
            if(i >= randomText.length) i=0
            text.textContent = randomText[i]
            valid.textContent = 'you win'
            timeOut.textContent = Number(timeOut.textContent) + 10;
            userText.value = "";
               level.textContent = i + 1
        } else {
            console.log('you lose')
        }
    }

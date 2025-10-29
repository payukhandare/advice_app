
let count = 0;



async function getAdvice() {
  
    count++;
    document.getElementById('advice-count').textContent = count;

  
    try {
        
        const url = 'https://api.adviceslip.com/advice?t=' + new Date().getTime();
        const response = await fetch(url);
        
      
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        
      
        const advice = data.slip.advice;

        
        document.getElementById('advice-text').textContent = advice;

        console.log(`Advice #${count} fetched: ${advice}`);

    } catch (error) {
     
        console.error('Error fetching advice:', error);
        document.getElementById('advice-text').textContent = "Sorry, couldn't fetch advice. Please try again later.";
    }
}


const adviceButton = document.getElementById('get-advice-btn');
adviceButton.addEventListener('click', getAdvice);


getAdvice();
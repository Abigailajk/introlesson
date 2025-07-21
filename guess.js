    let attemptleft = 10;
    const chosen = Math.floor(Math.random()*100)+1;
    document.getElementById("attempts").innerText = `You have ${attemptleft} attempts left`;
    document.getElementById("button").addEventListener("click",function(){
    let inputValue= Number(document.getElementById("inputvalue").value);
    let paragraph = document.getElementById("paragraph"); 
        if (inputValue < 1 || inputValue > 100 || isNaN(inputValue)) {
            paragraph.innerText= `Please enter a valid number between 1 and 100`;
            paragraph.style.color = "red";
            paragraph.style.fontSize = "medium";
            return;
        }
        if (inputValue === chosen ) {
            paragraph.innerText = `Congratulations!🎉 Your guess was right.`;
            setTimeout(() => {
              location.reload();  
            },2500);
            paragraph.style.color = "green";
            paragraph.style.fontSize = "medium";
            document.getElementById("button").disabled = true;  
            return;  
        }
    attemptleft--;
        if (inputValue < chosen ) {
            paragraph.innerText = `your guess was too low! Try again.`;
            paragraph.style.color = "red";
            paragraph.style.fontSize = "medium";
        }else if (inputValue > chosen){
            paragraph.innerText = `Your guess was too high! Try again.`;
            paragraph.style.color = "red";
            paragraph.style.fontSize = "medium";
        }  
        document.getElementById("attempts").innerText = `You have ${attemptleft} attempts left.` ;
        if (attemptleft === 0 && inputValue !== chosen) {
            paragraph.innerText=` game over🥺, The number was ${chosen}`;
            setTimeout(() => {
                location.reload();
            },2500);
            paragraph.style.fontSize = "medium";
            document.getElementById("button").disabled = true;
        }
    });

    document.getElementById("inputvalue").addEventListener("keydown", function (go) {
        if (go.key === "Enter") {
            go.preventDefault();
            document.getElementById("button").click();
            
        }
        
    })
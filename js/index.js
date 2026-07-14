function updateClock(){
    const now = new Date();
    let hours = now.getHours().toString().padStart(2,0);
    const meridiem = hours>=12 ? "PM":"AM";
    hours=hours%12 || 12;
    hours = hours.toString().padStart(2,0);
    const minutes = now.getMinutes().toString().padStart(2,0);
    const seconds = now.getSeconds().toString().padStart(2,0);
    const timeString = `${hours}:${minutes}:${seconds} ${meridiem}`;
    document.getElementById("clock").textContent = timeString;

    const hour24 = now.getHours();
    
    if(hour24>=5 && hour24<12){
        document.body.style.backgroundImage = "url(../pics/morning.jpg)"
    }
    else if(hour24>=12 && hour24<17){
        document.body.style.backgroundImage = "url(../pics/afternoon.jpeg)"
    }
    else if(hour24>=17 && hour24<20){
        document.body.style.backgroundImage = "url(../pics/evening.jpg)"
    }
    else{
        document.body.style.backgroundImage = "url(../pics/night.jpeg)"
    }
}
updateClock();
setInterval(updateClock,1000);
function updateTime() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let currentDay = now.getDate();
  let month = now.getMonth() + 1;
  let year = now.getFullYear();
  let day;
  if (hours >= 12) {
    day = "PM";
  } else {
    day = "AM";
  }

  if (hours > 12) {
    hours = hours - 12;
  }
  if (hours === 0) {
    hours = 12;
  }

  if (hours < 10) {
    hours = "0" + hours;
  }
  if (minutes < 10) {
    minutes = "0" + minutes;
  }

  if (seconds < 10) seconds = "0" + seconds;

  if (currentDay < 10) currentDay = "0" + currentDay;
  if (month < 10) month = "0" + month;

  let time = hours + " : " + minutes + " : " + seconds + " " + day;
  let date = currentDay + " / " + month + " / " + year;
  document.getElementById("count").textContent = time;
  document.getElementById("date").textContent = date;
}

updateTime();

setInterval(updateTime, 1000);

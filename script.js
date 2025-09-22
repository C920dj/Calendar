const monthNames = [
  "January","February","March","April","May","June",
  "July","August","September","October","November","December"
];


const dayNames = ["Week","Mon","Tue","Wed","Thu","Fri","Sat","Sun"];

const holidays2003 = {
  "1-1": { title: "New Year’s Day", desc: "The celebration of the start of the Gregorian calendar year.", img: "New year's day.jpg" },
  "4-9": { title: "Araw ng Kagitingan", desc: "Day of Valor, honoring the heroism of Filipino soldiers.", img: "Araw ng kagitingan.jpg" },
  "4-17": { title: "Maundy Thursday", desc: "Christian holiday commemorating the Last Supper.", img: "Maundy Thursday.jpg" },
  "4-18": { title: "Good Friday", desc: "Commemorates the crucifixion of Jesus Christ.", img: "Good Friday.jpg" },
  "5-1": { title: "Labor Day", desc: "Celebrating workers and labor movements.", img: "Labor Day.jpg" },
  "6-12": { title: "Independence Day", desc: "Marks Philippine independence from Spain in 1898.", img: "Independence Day.jpg" },
  "8-25": { title: "National Heroes Day", desc: "Honors all Filipino heroes who fought for the country’s freedom.", img: "National Heroes Day.jpg" },
  "11-1": { title: "All Saints' Day", desc: "A day to honor all saints and deceased loved ones.", img: "All Saints Day.jpg" },
  "11-30": { title: "Bonifacio Day", desc: "Honors the birth of revolutionary leader Andrés Bonifacio.", img: "Bonifacio Day.jpg" },
  "12-25": { title: "Christmas Day", desc: "Celebration of the birth of Jesus Christ.", img: "Christmas Day.jpg" },
  "12-30": { title: "Rizal Day", desc: "Commemorates the execution of national hero José Rizal.", img: "Rizal Day.jpg" }
};

function createCalendar(year) {
  const container = document.getElementById("calendarContainer");

  monthNames.forEach((monthName, monthIndex) => {
    const monthCard = document.createElement("div");
    monthCard.className = "month-card";

    const header = document.createElement("div");
    header.className = "month-header";
    header.textContent = `${monthName} ${year}`;
    monthCard.appendChild(header);

    const calendar = document.createElement("div");
    calendar.className = "calendar";

  
    dayNames.forEach(day => {
      const dayHeader = document.createElement("div");
      dayHeader.className = "day-header";
      dayHeader.textContent = day;
      calendar.appendChild(dayHeader);
    });

   
    let firstDay = new Date(year, monthIndex, 1).getDay();
    firstDay = (firstDay === 0 ? 6 : firstDay - 1);

    const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

    let currentWeek = getWeekNumber(new Date(year, monthIndex, 1));
    let dayOfWeek = 0;

  
    let weekCell = document.createElement("div");
    weekCell.className = "week-number";
    weekCell.textContent = currentWeek;
    calendar.appendChild(weekCell);

    
    for (let i = 0; i < firstDay; i++) {
      const empty = document.createElement("div");
      empty.className = "date empty";
      calendar.appendChild(empty);
      dayOfWeek++;
    }

    
    for (let day = 1; day <= daysInMonth; day++) {
      const date = document.createElement("div");
      date.className = "date";
      date.textContent = day;

      const key = `${monthIndex + 1}-${day}`;
      if (holidays2003[key]) {
        date.classList.add("holiday");
        date.addEventListener("click", () =>
          showHolidayInfo(holidays2003[key])
        );
      }

      calendar.appendChild(date);
      dayOfWeek++;

      
      if (dayOfWeek === 7 && day < daysInMonth) {
        currentWeek = getWeekNumber(new Date(year, monthIndex, day + 1));
        const newWeekCell = document.createElement("div");
        newWeekCell.className = "week-number";
        newWeekCell.textContent = currentWeek;
        calendar.appendChild(newWeekCell);
        dayOfWeek = 0;
      }
    }

    monthCard.appendChild(calendar);
    container.appendChild(monthCard);
  });
}


function getWeekNumber(date) {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = d.getUTCDay() || 7; 
  d.setUTCDate(d.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(d.getUTCFullYear(), 0, 1));
  return Math.ceil((((d - yearStart) / 86400000) + 1) / 7);
}


const modal = document.getElementById("holidayModal");
const closeBtn = document.querySelector(".close");

function showHolidayInfo(holiday) {
  document.getElementById("holidayTitle").textContent = holiday.title;
  document.getElementById("holidayDesc").textContent = holiday.desc;
  document.getElementById("holidayImg").src = holiday.img;
  modal.style.display = "block";
}

closeBtn.onclick = () => modal.style.display = "none";
window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};


document.addEventListener("DOMContentLoaded", () => createCalendar(2003));


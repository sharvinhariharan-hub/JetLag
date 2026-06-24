function fillDropdowns() {

    let fromSelect = document.getElementById("fromCountry")
    let toSelect = document.getElementById("toCountry")

    for (let i = 0; i < countries.length; i++) {

        let option1 = document.createElement("option")
        option1.value = countries[i].zone
        option1.text = countries[i].name
  fromSelect.appendChild(option1)

        let option2 = document.createElement("option")
        option2.value = countries[i].zone
        option2.text = countries[i].name
        toSelect.appendChild(option2)

    }

    document.getElementById("fromZone").value = countries[0].zone
    document.getElementById("toZone").value = countries[0].zone

}


function updateZone(dropdownId, hiddenId) {

    let selected = document.getElementById(dropdownId).vue
    document.getElementById(hiddenId).value = selected

}


function makePlan() {

    let fromZone = Number(document.getElementById("fromZone").value)
    let toZone let arriveHour = departHour + flightHours + diff
    if (arriveHour >= 24) {
        arriveHour = arriveHour - 24
    }
    if (arriveHour < 0) {
        arriveHour = arriveHour + 24
    }
    arriveHour = Math.round(arriveHour)

 let recoveryDays = Math.ceil(hourDiff / 2)

    let severity = "mild"
    if (hourDiff > 3 && hourDiff <= 6) {
        severity = "moderate"
       if (hourDiff > 6) {
        = Number(document.getElementById("toZone").value)
    let departTime = document.getElementById("departTime").value
    let flightHours = Number(document.getElementById("flightHours").value)
    let sleepType = document.getElementById("sleepType").value
    let caffeine = document.getElementById("caffeine").value

    let fromName = document.getElementById("fromCountry").options[document.getElementById("fromCountry").selectedIndex].text
    let toName = document.getElementById("toCountry").options[document.getElementById("toCountry").selectedIndex].text

    if (flightHours == 0 || isNaN(flightHours)) {
     alert("Please enter how many hours your flight is")
        return
    }

    let diff = toZone - fromZone
    let hourDiff = Math.abs(diff)

    if (diff == 0) {
        document.getElementById("result").innerHTML = "<p>Same time zone! No jet lag. Enjoy your trip!</p>"
        return
    }

    let direction = "east"
    if (diff < 0) {
        direction = "west"
    }

    let departHour = Number(departTime.split(":")[0])

    severity = "severe"
       }
  let sleepHour = 23
    if (sleepType == "early") {
        sleepHour = 21
    }
    if (sleepType == "late") {
  sleepHour = 1
    }

    let wakeHour = sleepHour - 7
    if (wakeHour < 0) {
        wakeHour = wakeHour + 24
    }

    let breakfastHour = wakeHour + 1
    if (breakfastHour >= 24) {
        breakfastHour = breakfastHour - 24
    }

    let lunchHour = wakeHour + 5
    if (lunchHour >= 24) {
        lunchHour = lunchHour - 24
    }

    let dinnerHour = sleepHour - 2
    if (dinnerHour < 0) {
        dinnerHour = dinnerHour + 24
    }

    let caffeineStopHour = sleepHour - 6
    if (caffeineStopHour < 0) {
        caffeineStopHour = caffeineStopHour + 24
    }

    let output = ""

    output += "<h3>" + fromName + " to " + toName + "</h3>"
    output += "Time difference: <b>" + hourDiff + " hours going " + direction + "</b><br>"  output += "You land around: <b>" + showTime(arriveHour) + " local time</b><br>"
    output += "Jet lag level: <b>" + severity + "</b><br>"
    output += "Recovery time: <b>about " + recoveryDays + " days</b><br>"

    output += "<br><b>Light Exposure</b><br>"
    for (let i = 0; i < lightTips[direction].length; i++) {
        output += "- " + lightTips[direction][i] + "<br>"
    }

    output += "<br><b>Sleep Schedule (destination time)</b><br>"
    output += "- Try to sleep by " + showTime(sleepHour) + "<br>"
 output += "- Try to wake up by " + showTime(wakeHour) + "<br>"

    if (arriveHour >= 20 || arriveHour <= 5) {
        output += "- You arrive at night or early morning. Stay awake until " + showTime(sleepHour) + "<br>"
    } else {
        output += "- You arrive during the day. Stay active and avoid napping<br>"
    }

    output += "<br><b>Meal Times (destination time)</b><br>"
    output += "- Breakfast: " + showTime(breakfastHour) + "<br>"
    output +=."- Lunch: " + showTime(lunchHour) + "<br>"
    output += "- Dinner: " + showTime(dinnerHour) + "<br>"
    output += "- Eating at local times helps your body clock reset faster<br>"

    output += "<br><b>Caffeine</b><br>"
    if (caffeine == "yes") {
        output += "- Coffee or tea is fine in the morning<br>"
        output += "- Stop caffeine after " + showTime(caffeineStopHour) + " destination time<br>"
        if (direction == "east") {
            output += "- Use morning coffee to help wake up earlier than you feel<br>"
        } else {
            output += "- Do not use caffeine to force yourself to stay up too late<br>"
        }
    } else {
        output += "- No caffeine so your body will adjust on its own<br>"
        output += "- Get sunlight at the right time to help your body adjust<br>"
    }

    output += "<br><b>Day by Day</b><br>"

 for (let day = 1; day <= recoveryDays; day++) {

        output += "<br>Day " + day + ":<br>"

        if (day == 1) {
            for (let i = 0; i < dayOneTips.length; i++) {
                output += "- " + dayOneTips[i] + "<br>"
            }
        }

        if (day == 2) {
            for (let i = 0; i < dayTwoTips.length; i++) {
                output += "- " + dayTwoTips[i] + "<br>"
            }
        }

        if (day == 3) {
            for (let i = 0; i < dayThreeTips.length; i++) {
                output += "- " + dayThreeTips[i] + "<br>"
            }
        }

        if (day > 3) {
            output += "- keep consistent sleep and meal times<br>"
            output += "- most people feel fully adjusted by now<br>"
        }

 }

    output += "<br><b>General Flight Tips</b><br>"
    for (let i = 0; i < generalTips.length; i++) {
        output += "- " + generalTips[i] + "<br>"
    }

    if (hourDiff >= 8) {
        output += "<br>Your time difference is " + hourDiff + " hours which is a big jump. Be patient with yourself.<br>"
    }

    document.getElementById("result").innerHTML = output

    }


function showTime(hour) {

    hour = Math.round(hour)

    if (hour >= 24) {
        hour = hour - 24
    }
    if (hour < 0) {
        hour = hour + 24
    }

    let period = "AM"
    let display = hour

    if (hour == 0) {
        display = 12
        period = "AM"
    } else if (hour < 12) {
        display = hour
     period = "AM"
    } else if (hour == 12) {
        display = 12
        period = "PM"
    } else {
        display = hour - 12
        period = "PM"
    }

    return display + ":00 " + period

}


fillDropdowns().                   
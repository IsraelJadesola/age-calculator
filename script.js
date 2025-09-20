const show = document.getElementById('result')

function ageCalculate() {
    const ageInput = ageSelected.value

    if (ageInput === "") {
        alert('please choose your date')
    } else {
        const ageNew = getAge(ageInput);
        show.innerHTML = `You are ${ageNew} ${ageNew > 1 ? "years" : "year"} old`
    }
}


function getAge(ageInput) {
    const recentDate = new Date()
    const birthDate = new Date(ageInput)
    let age = recentDate.getFullYear() - birthDate.getFullYear()
    let month = recentDate.getMonth() - birthDate.getMonth()

    if (month < 0 || (month === 0 && recentDate.getDay - birthDate.getDay)) {
        age--
    }

    return age;
}
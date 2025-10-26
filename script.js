// Initialize Flatpickr
flatpickr("#yourdob", { dateFormat: "Y-m-d" });
flatpickr("#yourlovedob", { dateFormat: "Y-m-d" });
flatpickr("#yourraltiondate", { dateFormat: "Y-m-d" });

// Your existing love calculator logic below
document.addEventListener("DOMContentLoaded", () => {
    let btn = document.querySelector("#btn");
    let container2 = document.querySelector(".container-2");
    let firstname = document.querySelector("#yourname");
    let secondname = document.querySelector("#yourlovename");
    let firstdob = document.querySelector("#yourdob");
    let seconddob = document.querySelector("#yourlovedob");
    let scoreheading = document.querySelector(".score");
    let timeHeading = document.querySelector(".time");
    let relationDate = document.querySelector("#yourraltiondate");
    let calculatorH1 = document.querySelector(".calculator h1");
    let messagePara = document.querySelector("#para-2");

    btn.addEventListener("click", () => {
        if (
            firstname.value === "" ||
            secondname.value === "" ||
            firstdob.value === "" ||
            seconddob.value === "" ||
            relationDate.value === ""
        ) {
            alert("Please enter full details to continue...");
            return;
        }

        container2.style.display = "flex";

        let name1 = firstname.value.toLowerCase();
        let name2 = secondname.value.toLowerCase();
        let lovePercentage;
        let message;

        // 1️⃣ Ankit + Komal
        if ((name1.includes("ankit") && name2.includes("komal")) || (name1.includes("komal") && name2.includes("ankit"))) {
            lovePercentage = Math.floor(Math.random() * 10) + 90;
            message = "You are made for each other ❤️";
        }
        // 2️⃣ Komal + anyone else
        else if ((name1.includes("komal") && !name2.includes("ankit")) || (name2.includes("komal") && !name1.includes("ankit"))) {
            lovePercentage = Math.floor(Math.random() * 30);
            message = "Bad relationship 💔";
        }
        // 3️⃣ Others
        else {
            function stringToNumber(str) {
                let sum = 0;
                for (let i = 0; i < str.length; i++) sum += str.charCodeAt(i);
                return sum;
            }
            let nameScore = stringToNumber(firstname.value) + stringToNumber(secondname.value);
            let dobScore = new Date(firstdob.value).getTime() / 100000000 + new Date(seconddob.value).getTime() / 100000000;
            let relationshipScore = new Date(relationDate.value).getTime() / 100000000;
            lovePercentage = Math.floor((nameScore + dobScore + relationshipScore) % 51 + 50);
            message = lovePercentage <= 60 ? "Bad relationship 💔" : "You are made for each other ❤️";
        }

        scoreheading.innerText = `${firstname.value} and ${secondname.value}'s love has reached ${lovePercentage}% ❤️`;
        calculatorH1.innerText = `${lovePercentage}%`;
        messagePara.innerText = message;

        // relationship duration simple
        let startDate = new Date(relationDate.value);
        let today = new Date();
        let start = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
        let now = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        let diffDays = Math.floor((now - start) / (1000 * 60 * 60 * 24));
        let years = Math.floor(diffDays / 365);
        let remainingDaysAfterYears = diffDays % 365;
        let months = Math.floor(remainingDaysAfterYears / 30);
        let days = remainingDaysAfterYears % 30;
        timeHeading.innerText = `You two have been together for ${years} years, ${months} months, and ${days} days.`;
    });
});

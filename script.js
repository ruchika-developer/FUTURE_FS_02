// ==============================
// Lead Source Doughnut Chart
// ==============================

const leadChart = new Chart(
document.getElementById("leadChart"),
{
type: "doughnut",

data: {

labels: [
"Website",
"Social Media",
"Referral",
"Email"
],

datasets: [{

data: [35,25,20,20],

backgroundColor: [
"#449ff5",
"#7C4DFF",
"#00C49A",
"#FFB547"
],

borderWidth:0

}]

},

options:{

responsive:true,

plugins:{

legend:{
position:"bottom"
}

},

cutout:"70%"

}

});

// ==============================
// Sales Stage Bar Chart
// ==============================

const salesChart = new Chart(
document.getElementById("salesChart"),
{

type:"bar",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun"
],

datasets:[{

label:"Sales",

data:[
12,
19,
8,
14,
22,
17
],

backgroundColor:"#4EA8FF",
borderRadius:8

}]

},

options:{

responsive:true,

plugins:{
legend:{
display:false
}
},

scales:{
y:{
beginAtZero:true
}
}

}

});
// ==============================
// Monthly Revenue Line Chart
// ==============================

const revenueChart = new Chart(
document.getElementById("revenueChart"),
{

type:"line",

data:{

labels:[
"Jan",
"Feb",
"Mar",
"Apr",
"May",
"Jun",
"Jul",
"Aug",
"Sep",
"Oct",
"Nov",
"Dec"
],

datasets:[{

label:"Revenue",

data:[
12000,
15000,
18000,
17000,
22000,
25000,
28000,
26000,
30000,
34000,
36000,
40000
],

borderColor:"#3fa0fa",
backgroundColor:"rgba(78, 169, 255, 0.17)",
fill:true,
tension:0.4,
pointRadius:4,
pointHoverRadius:6

}]

},

options:{

responsive:true,

plugins:{
legend:{
display:false
}
},

scales:{
y:{
beginAtZero:true
}
}

}

});

// ==============================
// Users Growth Chart
// ==============================

const userChart = new Chart(
document.getElementById("userChart"),
{

type:"polarArea",

data:{

labels:[
"New Users",
"Returning",
"Premium",
"Inactive"
],

datasets:[{

data:[
350,
220,
150,
80
],

backgroundColor:[
"#4EA8FF",
"#7C4DFF",
"#00C49A",
"#FFB547"
]

}]

},

options:{

responsive:true,

plugins:{
legend:{
position:"bottom"
}
}

}

});
// ==============================
// Dashboard Animation
// ==============================

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".card");

    cards.forEach((card, index) => {
        card.style.opacity = "0";
        card.style.transform = "translateY(30px)";

        setTimeout(() => {
            card.style.transition = "all 0.6s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }, index * 200);
    });

});

// ==============================
// Sidebar Active Menu
// ==============================

const menuItems = document.querySelectorAll(".sidebar ul li");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(i => i.classList.remove("active"));

        item.classList.add("active");

    });

});

// ==============================
// Search Filter
// ==============================

const searchInput = document.querySelector(".search input");

searchInput.addEventListener("keyup", function () {

    const value = this.value.toLowerCase();

    menuItems.forEach(item => {

        const text = item.innerText.toLowerCase();

        if (text.includes(value)) {

            item.style.display = "flex";

        } else {

            item.style.display = "none";

        }

    });

});

// ==============================
// Profile Button
// ==============================

const profileBtn = document.querySelector(".profile-card button");

if (profileBtn) {

    profileBtn.addEventListener("click", () => {

        alert("Profile editing feature will be added soon.");

    });

}

console.log("CRM Dashboard Loaded Successfully");
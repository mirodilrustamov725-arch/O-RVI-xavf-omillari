const risks = [
  "Immunitetning pasayishi",
  "Yosh omili (0–5 yosh)",
  "Sovuq ob-havo va namlik",
  "Bog‘cha yoki maktabga borish",
  "Havoning ifloslanishi",
  "Tibbiy madaniyatning pastligi",
  "Rejimga rioya qilmaslik",
  "Ota-onaning zararli odatlari",
  "Surunkali nafas yo‘llari kasalliklari",
  "Allergik holatlar",
  "Suv-issiqlik rejimining buzilishi",
  "Vaksinatsiyaning yo‘qligi yoki kechikishi",
  "Ijtimoiy-iqtisodiy sharoitlar yomonligi",
  "Noqulay turmush sharoiti",
  "Genetik moyillik"
];

const qDiv = document.getElementById("questions");

/* Savollarni chiqarish */
risks.forEach((r, i) => {
  qDiv.innerHTML += `
    <div class="card">
      <h3>${i + 1}. ${r}</h3>
      <div class="options">
        <label>
          <input type="radio" name="q${i}" value="1"> Mavjud
        </label>
        <label>
          <input type="radio" name="q${i}" value="0" checked> Mavjud emas
        </label>
      </div>
    </div>
  `;
});

/* RO‘YXATGA OLISH */
function startSurvey() {
  const fields = ["surname", "name", "fatherName", "age", "gender", "address"];
  for (let id of fields) {
    if (!document.getElementById(id).value.trim()) {
      alert("Iltimos, barcha maydonlarni to‘ldiring!");
      return;
    }
  }
  document.getElementById("register").classList.add("hidden");
  document.getElementById("survey").classList.remove("hidden");
}

/* XAVFNI HISOBLASH */
function calculate() {
  let total = 0;
  for (let i = 0; i < risks.length; i++) {
    total += parseInt(
      document.querySelector(`input[name="q${i}"]:checked`).value
    );
  }

  let status = "", prognosis = "", color = "";

  if (total === 0) {
    status = "Xavf yo‘q";
    prognosis = "Yaxshi istiqbol";
    color = "green";
  } else if (total <= 2) {
    status = "Eng kam xavf";
    prognosis = "Ogohlantiruvchi – yengil";
    color = "lightgreen";
  } else if (total <= 4) {
    status = "O‘rtacha xavf";
    prognosis = "Ogohlantiruvchi – o‘rtacha og‘ir";
    color = "orange";
  } else {
    status = "Eng yuqori xavf";
    prognosis = "Xavfli og‘ir istiqbol";
    color = "red";
  }

  document.getElementById("result").innerHTML = `
    <div class="result-card ${color}">
      <h2>⚠️ XAVF BAHOLASH NATIJASI</h2>
      <div class="score">${total} / 15</div>
      <p><b>${status}</b></p>
      <p>${prognosis}</p>
    </div>
  `;
}

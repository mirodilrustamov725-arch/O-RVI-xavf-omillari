const risks = [
  "Immunitetning pasayishi. Sog‘lom ovqatlanmaslik, vitamin etishmovchiligi, surunkali kasalliklar oqibatida immun tizim susaygan  ",
  "Yosh omili (0–5 yoshli bolalar)  Immunitet to‘liq shakllanmagan bo‘ladi, shu sabab yosh bolalar xavf guruhida  ",
  "Sovuq ob-havo va namlik. Mavsumiy o‘zgarishlar, sovuq va nam muhit viruslarni faollashtiradi.",
  "Bolalar maktabgacha ta’lim muassasasi yoki maktabga borish (ijtimoiy  muhit)– Virus yuqishi xavfi jamoaviy muhitda ancha yuqori.",
  "Havoning ifloslanishi (aerozollar, tutun, chang) Turli ximik moddalar nafas yo‘llarining shilliq qavatini zararlab, virusga mos muhit yaratadi.",
  "Tibbiy madaniyatni pastligi (qo‘l yuvmaslik, og‘iz-burun niqobsiz yurish)– Virus yuqishi imkoni keskin oshadi.",
  "Rejimga rioya qilmaslik (etarli uyqu, dam olish etishmasligi) Bolaning zaiflashgan organizmi virusga moyil bo‘ladi.",
  "Ota-onaning zararli odatlari (masalan, uyda chekish) Passiv chekish bolalar nafas tizimiga salbiy ta’sir ko‘rsatadi.",
  "Surunkali nafas yo‘llari kasalliklari (tonzillit, adenoid, bronxit) Qaytalanuvchi infeksiyalarga moyillikni oshiradi.",
  "Bolada allergik holatlar (bronxial astma, atopik dermatit) Immun tizimning muvozanati buzilgan bo‘ladi.",
  "Suv-issiqlik rejimining buzilishi (haddan tashqari sovuq yoki issiq kiyinish) Organizm himoya qobiliyati kamayadi.",
  "Vaksinatsiyaning yo‘qligi yoki kechiqishi. Gripp va boshqa respirator infeksiyalarga qarshi immunitet yo‘q.",
  "Ijtimoiy-iqtisodiy sharoitlar yomonligi. Kam ta’minlangan oilalarda parvarish va sog‘liqqa etarli e’tibor bo‘lmasligi.",
  "Noqulay turmush sharoiti (hammom yo‘q, issiqlik ta’minlanmagan uy va h.) Uy sharoitida viruslar tez tarqalishi mumkin.",
  "Genetik moyillik va irsiy omillar. Ayrim bolalarda irsiy jihatdan immunitetning zaifligi kuzatilishi mumkin."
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

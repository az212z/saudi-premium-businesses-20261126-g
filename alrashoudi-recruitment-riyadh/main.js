// Preview build: no storage, no network calls of our own. WhatsApp links use the office's verified WhatsApp Business number.
const WA = ""; // set to "966551983999" after approval to send the contact form straight to WhatsApp
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const ar = (n) => Number(n).toLocaleString("ar-SA");

const io = "IntersectionObserver" in window && !reduce ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
document.querySelectorAll(".reveal").forEach((el) => (io ? io.observe(el) : el.classList.add("in")));

// Musaned journey — the 5 steps as listed on the office's former site and the Musaned platform
const STEPS = [
  ["إصدار التأشيرة", "تصدر تأشيرة العمالة المنزلية إلكترونياً من حسابك في مساند.", "نوضّح لك المتطلبات ونجيب عن أسئلتك قبل البدء."],
  ["دفع رسوم التأشيرة", "تدفع رسوم التأشيرة عبر مساند.", "نتأكد معك أن الطلب جاهز للخطوة التالية."],
  ["اختيار السيرة الذاتية", "تتصفح السير الذاتية لدى المكتب في مساند وتختار.", "نرشّح لك ونساعدك في المفاضلة حسب احتياجك."],
  ["دفع رسوم الاستقدام", "تدفع رسوم الاستقدام في مساند وفق العقد.", "نتابع إجراءات العاملة في بلدها أولاً بأول."],
  ["وصول العاملة", "تستقبل العاملة بعد وصولها.", "نتابع معك موعد الوصول حتى استلام العاملة."],
];
const ol = document.getElementById("stations"), bar = document.getElementById("bar");
const sno = document.getElementById("sno"), stitle = document.getElementById("stitle"), you = document.getElementById("you"), us = document.getElementById("us");
STEPS.forEach(([t], i) => {
  const b = document.createElement("button");
  b.type = "button"; b.setAttribute("role", "tab"); b.id = `st-${i}`; b.setAttribute("aria-controls", "card");
  b.append(Object.assign(document.createElement("span"), { textContent: `المحطة ${ar(i + 1)}` }), document.createTextNode(t));
  b.addEventListener("click", () => pick(i));
  b.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") pick(Math.min(4, i + 1), true); if (e.key === "ArrowRight") pick(Math.max(0, i - 1), true); });
  ol.append(b);
});
function pick(i, focus) {
  ol.querySelectorAll("button").forEach((b, j) => { b.setAttribute("aria-selected", String(j === i)); b.tabIndex = j === i ? 0 : -1; b.classList.toggle("done", j < i); });
  const [t, a, b] = STEPS[i];
  sno.textContent = `المحطة ${ar(i + 1)} من ٥`; stitle.textContent = t; you.textContent = a; us.textContent = b;
  document.getElementById("card").setAttribute("aria-labelledby", `st-${i}`);
  bar.style.width = `${(i + 1) * 20}%`;
  if (focus) document.getElementById(`st-${i}`).focus();
}
pick(0);

// Open-now (Riyadh): Sat–Wed 16:00–22:00, Thu 16:00–19:00, Fri closed
const now = new Date(new Date().toLocaleString("en-US", { timeZone: "Asia/Riyadh" }));
const d = now.getDay(), m = now.getHours() * 60 + now.getMinutes(), st = document.getElementById("status"), stt = document.getElementById("st");
const close = d === 4 ? 1140 : d === 5 ? 0 : 1320;
if (d !== 5 && m >= 960 && m < close) { st.classList.add("open"); stt.textContent = `المكتب مفتوح الآن · حتى ${d === 4 ? "٧" : "١٠"} مساءً`; }
else { st.classList.add("closed"); stt.textContent = d === 5 ? "المكتب مغلق اليوم · يفتح السبت ٤ عصراً" : m < 960 ? "المكتب مغلق الآن · يفتح ٤ عصراً" : "المكتب مغلق الآن"; }

// Contact form → WhatsApp preview
const cf = document.getElementById("cf");
cf.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = cf.elements.name.value.trim(), err = document.getElementById("err");
  if (!name) { err.hidden = false; cf.elements.name.setAttribute("aria-invalid", "true"); cf.elements.name.focus(); return; }
  err.hidden = true; cf.elements.name.removeAttribute("aria-invalid");
  const pref = cf.elements.pref.value.trim();
  const msg = ["السلام عليكم، من موقع مكتب الرشودي:", `الاسم: ${name}`, `نوع الطلب: ${cf.querySelector("input[name=kind]:checked").value}`, pref ? `المطلوب: ${pref}` : null].filter(Boolean).join("\n");
  if (WA) { window.open(`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`, "_blank", "noopener"); return; }
  document.getElementById("msg").textContent = msg;
  const o = document.getElementById("out"); o.hidden = false; o.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
});

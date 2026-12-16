const LEVELS = [
  {name:"Jade", left:50, right:50, reward:"1 BNB / 3 Months"},
  {name:"Dragon Silver", left:100, right:100, reward:"2 BNB / 3 Months"},
  {name:"Dragon Golden", left:300, right:300, reward:"3 BNB / 3 Months"},
  {name:"Dragon Diamond", left:500, right:500, reward:"4 BNB / 3 Months"},
  {name:"Dragon Platinum", left:1000, right:1000, reward:"5 BNB / 3 Months"},
  {name:"Dragon Imperial", left:3000, right:3000, reward:"8 BNB / 3 Months"},
  {name:"Dragon Eternal", left:5000, right:5000, reward:"10 BNB / 3 Months"},
  {name:"Dragon King", left:10000, right:10000, reward:"1 BNB / Day"}
];
const $ = id => document.getElementById(id);
const money = n => "$" + n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
function renderLevels(){
  $("publicLevelTable").innerHTML = LEVELS.map((l,i)=>`<tr><td>${i+1}</td><td>${l.name}</td><td>${l.left.toLocaleString()} : ${l.right.toLocaleString()}</td><td>${l.reward}</td></tr>`).join("");
}
function calculate(){
  const left = Math.max(0, Number($("leftVolume").value)||0);
  const right = Math.max(0, Number($("rightVolume").value)||0);
  const leftJoins = Math.max(0, Math.floor(Number($("leftJoins").value)||0));
  const rightJoins = Math.max(0, Math.floor(Number($("rightJoins").value)||0));
  const unit = Math.max(1, Number($("pairUnit").value)||50);
  const direct = (leftJoins + rightJoins) * 20;
  const pairs = Math.floor(Math.min(left,right) / unit);
  const pairIncome = pairs * 3;
  $("directIncome").textContent = money(direct);
  $("matchedPairs").textContent = pairs.toLocaleString();
  $("pairIncome").textContent = money(pairIncome);
  $("totalIncome").textContent = money(direct + pairIncome);
  const eligible = LEVELS.filter(l=>left>=l.left && right>=l.right);
  const current = eligible.length ? eligible[eligible.length-1] : null;
  $("levelBadge").textContent = current ? `Level ${LEVELS.indexOf(current)+1}: ${current.name}` : "Not qualified";
  $("levelRows").innerHTML = LEVELS.map((l,i)=>{
    const ok = left>=l.left && right>=l.right;
    return `<div class="level-row ${ok?"active":""}"><span class="level-name">${i+1}. ${l.name}</span><span class="threshold">${l.left.toLocaleString()} : ${l.right.toLocaleString()}</span><span class="reward">${ok?"Qualified":"Not yet"}</span></div>`;
  }).join("");
}
["leftVolume","rightVolume","leftJoins","rightJoins","pairUnit"].forEach(id=>$(id).addEventListener("input",calculate));
$("resetCalc").addEventListener("click",()=>{ $("leftVolume").value=500; $("rightVolume").value=350; $("leftJoins").value=2; $("rightJoins").value=1; $("pairUnit").value=50; calculate(); });

const loginModal=$("loginModal"), dashboardModal=$("dashboardModal");
$("openLogin").onclick=()=>loginModal.classList.remove("hidden");
$("closeLogin").onclick=()=>loginModal.classList.add("hidden");
$("closeDashboard").onclick=()=>dashboardModal.classList.add("hidden");
$("loginSubmit").onclick=()=>{
  const u=$("loginUser").value.trim(), p=$("loginPass").value;
  if(p!=="demo123" || !["admin","member"].includes(u)){
    $("loginError").textContent="Invalid demo credentials. Please use one of the sample accounts.";
    return;
  }
  $("loginError").textContent="";
  loginModal.classList.add("hidden");
  $("dashboardTitle").textContent=u==="admin"?"Admin dashboard":"Member dashboard";
  $("dashboardRole").textContent=u==="admin"?"Signed in as demo administrator.":"Signed in as demo member.";
  $("dashName").textContent=u==="admin"?"Admin":"Demo Member";
  $("adminTools").classList.toggle("hidden",u!=="admin");
  dashboardModal.classList.remove("hidden");
};
$("logout").onclick=()=>dashboardModal.classList.add("hidden");
$("saveAnnouncement").onclick=()=>{
  const val=$("announcement").value;
  try{localStorage.setItem("minebnb_demo_announcement",val);$("saveStatus").textContent="Saved in this browser only.";}catch(e){$("saveStatus").textContent="Local storage unavailable.";}
};
try{const saved=localStorage.getItem("minebnb_demo_announcement");if(saved)$("announcement").value=saved;}catch(e){}
renderLevels();calculate();

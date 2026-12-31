import { images } from "./images.js";

const productNames = [
["Makeup","Sylvimak Foundation"],["Makeup","Avour Concealer"],["Makeup","Blossom Moisturizer"],["Makeup","Blossom Primer"],["Makeup","Cotton Pads"],["Makeup","Kaizm"],["Makeup","Makeup Sponge"],["Makeup","Flawless Hydrating Mist"],["Makeup","Blossom Mascara"],["Makeup","Tehila Gel Liner"],["Makeup","Blossom Eyeshadow Primer"],["Makeup","Glitter Glue"],["Makeup","Art Eyeshadow Diary"],["Makeup","Lip Applicators"],["Makeup","Powder Puff"],["Makeup","Snail Cream"],["Makeup","Mixing Palette"],["Makeup","Eyebrow Tame"],["Makeup","Blossom Micellar Water"],["Makeup","Razor Blades"],["Makeup","Lashes"],["Makeup","Omaricode Matte O’Clock Primer"],["Makeup","Charlotte Tilbury Setting Spray"],["Makeup","One/Size Setting Spray"],["Makeup","Morphe Setting Spray"],["Makeup","Wet Wipes"],["Makeup","Wynk Beauty Lashes"],["Makeup","Embryolisse Moisturizer"],["Makeup","Merak Setting Powder"],["Makeup","Fenty Beauty Setting Powder"],["Makeup","Sylvimak Powder Palette"],["Makeup","Mattifying Primer"],["Makeup","Lip Balm"],["Makeup","Yanga Beauty Foundation"],["Makeup","Avour Foundation"],["Makeup","Sylvimak Concealer"],["Makeup","Pond’s Blurring Cream"],["Makeup","Makeup Mirror"],["Makeup","Ms Metics Moisture Bomb"],["Makeup","Ms Metics Aqua Grip Primer"],["Makeup","Omaricode Contour Stick"],["Makeup","Flawless Ivy Stay On"],["Makeup","Avour / Sylvimak Brush Set"],["Makeup","Ceendes Beauty Blush Palette"],["Makeup","Glow Oil"],["Makeup","Glow Spray"],["Makeup","Annie’s Beauty Eyeshadow"],["Makeup","Ben Nye Eyeshadow Primer"],["Makeup","Blossom Vitamin C"],["Makeup","Blossom Snail Cream"],["Makeup","LA Girl Pro Conceal White"],["Makeup","Brush Washer"],["Makeup","Kojie San Soap"],
["Nails","Mix Rhinestone"],["Nails","Sugar Beads"],["Nails","Glitter Powder (Silver)"],["Nails","Gloves"],["Nails","Bow Tie Charm"],["Nails","Acrylic Liquid"],["Nails","Trimmer"],["Nails","Acrylic Powder (Nude)"],["Nails","Carving Gel"],["Nails","3D Flower Brush"],["Nails","Flash Curer"],["Nails","Silicone Tool"],["Nails","Nail Brush Holder"],["Nails","Gel Polish"],["Nails","Liquid Holder"],["Nails","Nail Glue"],["Nails","Nail Stone Picker"],["Nails","Dotting Pen Set"],["Nails","Dissolving Bowl"],["Nails","Cuticle Pen"],["Nails","Builder Gel"],["Nails","Rubber Base Glue"],["Nails","Protein Bond"],["Nails","Spider Gel"],["Nails","Table Clip Lamp"],["Nails","Umbrella Drill Bit"],["Nails","Disposable Nail Tissue"],["Nails","Butterfly Charm"],["Nails","Aurora Chrome Powder"],["Nails","Nipper"],["Nails","Extension Nail Gel"],["Nails","Matte Top Coat"],["Nails","Nail Flowers"],["Nails","Luminous Gel Top Coat"],
["Brow & Lash","Microshading Machine"],["Brow & Lash","Microshading Cartridges"],["Brow & Lash","Microblading Blades"],["Brow & Lash","After Care Ointment Pack"],["Brow & Lash","KTTX Numbing Cream"],["Brow & Lash","Cleansing Mousse"],["Brow & Lash","Mapping Pen"],["Brow & Lash","Mapping Ruler"],["Brow & Lash","Cotton Swabs"],["Brow & Lash","False Lashes"],["Brow & Lash","Empty Water Bottle"],["Brow & Lash","Cling Film"],["Brow & Lash","Alcohol Pads"],["Brow & Lash","Pigment Ring"],["Brow & Lash","AC Fan"],["Brow & Lash","Lash Tape"],["Brow & Lash","Under-eye Patch"],["Brow & Lash","Lash Glue"],["Brow & Lash","Tweezers & Isolator"],["Brow & Lash","Caliper Mapping Ruler"],["Brow & Lash","Microblading Pen"],["Brow & Lash","Lash Primer"],["Brow & Lash","Chocolate Brown Pigment"],["Brow & Lash","Red Pigment"],["Brow & Lash","Brow Sealant"],["Brow & Lash","Practice Skin"],["Brow & Lash","Mascara Wand"],["Brow & Lash","Eyebrow Mapping Stickers"],["Brow & Lash","Eyebrow Mapping String"],["Brow & Lash","Lash Wash Brush"],["Brow & Lash","Dummy Head"],["Brow & Lash","Spoolies"],["Brow & Lash","Brow Scissors"],["Brow & Lash","Hand Gloves"],["Brow & Lash","Baby Wipes"],["Brow & Lash","Johnson Blades"],["Brow & Lash","Brow Tint"],["Brow & Lash","Lash Tray"],["Brow & Lash","Moving Tray"],["Brow & Lash","Coating Mascara"],["Brow & Lash","Practice False Lashes"],["Brow & Lash","Mapping Pencil"],
["Hair","Kemei Curling Iron"],["Hair","Crimper"],["Hair","Mannequin Head"],["Hair","Melt Band"],["Hair","Wig Stand"],["Hair","ORS Wrap & Set Mousse"],["Hair","Curl Keeper"],["Hair","Heat Protectant"],["Hair","Wig Cap"],["Hair","Metal Clips"],["Hair","Hair Scissors"],["Hair","Bender Rollers"],["Hair","Table Clamp"],["Hair","Glue Remover"],["Hair","Hair Brush"],["Hair","Pins"],["Hair","Spray Bottle"],["Hair","Hair Mirror"],["Hair","Bold Hold Bond"],["Hair","Spiral Rods"],["Hair","Straightener"],["Hair","Hair Dryer"],["Hair","Hot Comb"],["Hair","Curl Keeper & Detangler"],["Hair","Hair Tweezers"],["Hair","Wooden Brush"],["Hair","Got2b Gel Edge Control"],["Hair","Styling Mousse"],["Hair","Holding Spray"],["Hair","Hawaiian Silky"],["Hair","ORS Nourishing Spray"],["Hair","Blow Dryer Attachment"],["Hair","Full Length Tripod"],["Hair","Lace Bond Spray"]
];

const categoryImages = {Makeup:images.productFoundation,Nails:images.productNails,"Brow & Lash":images.homeLashes,Hair:images.productHair};
const $ = (s,root=document)=>root.querySelector(s);
const $$ = (s,root=document)=>[...root.querySelectorAll(s)];
const image = (key)=>images[key] || images.homeHero;

function header(){
 const target=$("#site-header"); if(!target)return;
 target.innerHTML=`<header class="site-header" id="main-header">
  <button class="mobile-menu-button" id="mobile-menu-toggle" aria-label="Open navigation" aria-expanded="false"><span></span><span></span><span></span></button>
  <nav class="nav-left" aria-label="Primary navigation"><a href="index.html">Home</a><a href="services.html">Services</a><a href="shop.html">Shop</a><a href="academy.html">Training</a><a href="lookbook.html">Lookbook</a></nav>
  <a class="brand-mark" href="index.html" aria-label="Cisca Makeovers home"><span class="brand-cisca">CISCA</span><span class="brand-makeovers">MAKEOVERS</span></a>
  <nav class="nav-right" aria-label="Secondary navigation"><a class="desktop-link" href="about.html">Our story</a><a class="desktop-link" href="contact.html">Contact</a><a class="button button-dark header-book" href="booking.html">Book now</a></nav>
 </header>
 <div class="drawer-scrim" id="drawer-scrim"></div>
 <aside class="mobile-drawer" id="mobile-menu" aria-label="Mobile navigation" aria-hidden="true">
  <div class="drawer-top"><span>MENU</span><button type="button" id="drawer-close" aria-label="Close navigation">×</button></div>
  <a href="index.html">Home</a><a href="services.html">Services</a><a href="academy.html">Training</a><a href="lookbook.html">Lookbook</a><a href="about.html">Our story</a><a href="contact.html">Contact</a><a href="shop.html">Shop</a>
  <a class="drawer-book" href="booking.html">Book an appointment</a>
  <p class="drawer-foot">CISCA MAKEOVERS · GHANA</p>
 </aside>`;
 const head=$("#main-header"), menu=$("#mobile-menu"), scrim=$("#drawer-scrim"), toggle=$("#mobile-menu-toggle");
 const close=()=>{menu.classList.remove("open");scrim.classList.remove("open");menu.setAttribute("aria-hidden","true");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Open navigation");toggle.innerHTML="<span></span><span></span><span></span>";document.body.classList.remove("drawer-open")};
 const open=()=>{menu.classList.add("open");scrim.classList.add("open");menu.setAttribute("aria-hidden","false");toggle.setAttribute("aria-expanded","true");toggle.setAttribute("aria-label","Close navigation");toggle.innerHTML="<span></span><span></span><span></span>";document.body.classList.add("drawer-open")};
 toggle.addEventListener("click",()=>menu.classList.contains("open")?close():open());
 scrim.addEventListener("click",close);$("#drawer-close").addEventListener("click",close);
 menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",close));
 document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});
 let last=window.scrollY;
 window.addEventListener("scroll",()=>{const y=window.scrollY;head.classList.toggle("scrolled",y>25);if(y>120&&y>last+4&&!menu.classList.contains("open"))head.classList.add("hidden");else if(y<last-4)head.classList.remove("hidden");last=y;},{passive:true});
}
function footer(){
 const target=$("#site-footer");if(!target)return;
 target.innerHTML=`<footer class="site-footer"><div class="footer-top"><div><a class="footer-brand" href="index.html" aria-label="Cisca Makeovers home"><img src="${image("logo")}" alt="Cisca Makeovers"></a><p class="footer-intro">Beauty services, practical education and the little things that make getting ready feel good.</p></div><div class="footer-col"><h4>Find your thing</h4><a href="services.html">Beauty Studio</a><a href="academy.html">Cisca Makeovers Training</a><a href="shop.html">Beauty Shop</a><a href="lookbook.html">Lookbook</a></div><div class="footer-col"><h4>Say hello</h4><a href="tel:0594186445">059 418 6445</a><a href="https://wa.me/233594186445" target="_blank" rel="noreferrer">WhatsApp us</a><a href="mailto:hello@ciscamakeovers.com">Email Cisca</a></div><div class="footer-col"><h4>Follow along</h4><a href="https://instagram.com/cisca.makeovers" target="_blank" rel="noreferrer">Instagram <i class="fa-brands fa-instagram"></i></a><a href="https://youtube.com/@Cisca.makeovers" target="_blank" rel="noreferrer">YouTube</a><a href="https://pinterest.com/CiscaMakeovers" target="_blank" rel="noreferrer">Pinterest</a></div></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} Cisca Makeovers</span><span>Made with care in Ghana</span></div></footer>`;
}
function applyImages(){ $$("[data-image]").forEach(el=>{const key=el.dataset.image;if(image(key))el.src=image(key)}); }
function menuHover(){const img=$("#menu-photo");if(!img)return;const show=key=>{img.src=image(key);img.className=img.className.replace(/menu-photo-home\w+/g,"").trim()+` menu-photo-${key}`;};show("homeMakeup");$$("[data-menu-image]").forEach(link=>{link.addEventListener("mouseenter",()=>show(link.dataset.menuImage));link.addEventListener("focus",()=>show(link.dataset.menuImage));});}
function renderProducts(){
 const grid=$("#product-grid");if(!grid)return;
 const tabs=$$(".category-tab");let active="All",term="";
 function paint(){const list=productNames.filter(([cat,name])=>(active==="All"||cat===active)&&name.toLowerCase().includes(term.toLowerCase()));
 grid.innerHTML=list.map(([cat,name])=>`<a class="product-card" href="product.html?name=${encodeURIComponent(name)}"><div class="product-visual"><img src="${categoryImages[cat]}" alt="${name}" loading="lazy"><span class="sold-label">Sold out</span></div><div class="product-info"><h3>${name}</h3><p>${cat}</p><div class="sold-copy">Currently unavailable</div></div></a>`).join("")||`<div class="product-empty">Nothing found. Try another search.</div>`;
 $("#product-count").textContent=`${list.length} products`;
 }
 tabs.forEach(t=>t.addEventListener("click",()=>{tabs.forEach(x=>x.classList.remove("active"));t.classList.add("active");active=t.dataset.category;paint()}));
 $("#product-search")?.addEventListener("input",e=>{term=e.target.value;paint()});paint();
}
function renderLookbook(){
 const grid=$("#lookbook-grid");if(!grid)return;
 const entries=[
  ["gallery01","Birthday"],
  ["gallery02","Bridal"],
  ["gallery03","Brows"],
  ["gallery04","Beauty looks"],
  ["gallery05","Beauty looks"],
  ["gallery06","Beauty looks"],
  ["gallery07","Beauty looks"],
  ["gallery08","Beauty looks"],
  ["gallery09","Beauty looks"],
  ["gallery10","Training"],
  ["gallery11","Training"],
  ["gallery12","Beauty looks"],
  ["gallery13","Beauty looks"],
  ["gallery14","Beauty looks"],
  ["gallery15","Beauty looks"],
  ["gallery16","Beauty looks"],
  ["gallery17","Beauty looks"],
  ["gallery18","Beauty looks"],
  ["gallery19","Beauty looks"],
  ["gallery20","Beauty looks"],
  ["gallery21","Beauty looks"],
  ["gallery22","Beauty looks"],
  ["gallery23","Beauty looks"],
  ["gallery24","Engagement"],
  ["gallery25","Graduation"],
  ["gallery26","Hair"],
  ["gallery27","Cisca"],
  ["gallery28","Lashes"],
  ["gallery30","Graduation"],
  ["gallery31","Beauty looks"],
  ["gallery32","Graduation"],
  ["gallery33","Graduation"],
  ["gallery34","Graduation"],
  ["gallery35","Graduation"],
  ["gallery36","Graduation"],
  ["gallery37","Graduation"],
  ["gallery38","Graduation"],
  ["gallery39","Beauty looks"],
  ["gallery40","Graduation"],
  ["gallery41","Graduation"],
  ["gallery42","Makeup"],
  ["gallery43","Graduation"],
  ["gallery44","Nails"],
  ["gallery45","Photoshoot"],
  ["gallery46","Studio"],
  ["gallery47","Wedding"]
 ];
 const cats=["All","Beauty looks","Cisca","Studio","Training","Bridal","Wedding","Birthday","Graduation","Engagement","Photoshoot","Hair","Brows","Lashes","Makeup","Nails"];
 const tabs=$("#lookbook-tabs"), modal=$("#lookbook-modal");tabs.innerHTML=cats.map((c,i)=>`<button class="category-tab ${i===0?"active":""}" data-look-category="${c}">${c}</button>`).join("");
 function show(k,c,i){$("#lookbook-modal-image").src=image(k);$("#lookbook-modal-image").alt=`${c} look from Cisca Makeovers`;$("#lookbook-modal-category").textContent=c;$("#lookbook-modal-title").textContent=["A look to remember","A little Cisca magic","One of our favourite looks"][i%3];modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.classList.add("modal-open");}
 function close(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.classList.remove("modal-open");}
 function paint(cat="All"){grid.innerHTML=entries.filter(([k,c])=>cat==="All"||c===cat).map(([k,c],i)=>`<button class="lookbook-tile" type="button" data-look-key="${k}" data-look-cat="${c}" data-look-index="${i}"><img src="${image(k)}" alt="${c} beauty work" loading="lazy"><span>${c}<b>View look</b></span></button>`).join("")||`<p>More looks coming soon.</p>`;}
 tabs.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$$("button",tabs).forEach(x=>x.classList.remove("active"));b.classList.add("active");paint(b.dataset.lookCategory)});
 grid.addEventListener("click",e=>{const tile=e.target.closest(".lookbook-tile");if(tile)show(tile.dataset.lookKey,tile.dataset.lookCat,Number(tile.dataset.lookIndex));});
 modal?.querySelector(".modal-close")?.addEventListener("click",close);modal?.addEventListener("click",e=>{if(e.target===modal)close()});document.addEventListener("keydown",e=>{if(e.key==="Escape")close()});paint();
}
function productSpotlight(){
 const track=$("#product-spotlight"), dots=$("#spotlight-dots");
 if(!track||!dots)return;
 const cards=$$(".spotlight-card",track), buttons=$$("button",dots);let active=0;
 const setActive=(index,scroll=true)=>{active=(index+cards.length)%cards.length;buttons.forEach((b,i)=>b.classList.toggle("active",i===active));cards.forEach((c,i)=>c.classList.toggle("active",i===active));if(scroll&&window.matchMedia("(max-width:760px)").matches)cards[active].scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});};
 $("#spotlight-prev")?.addEventListener("click",()=>setActive(active-1));
 $("#spotlight-next")?.addEventListener("click",()=>setActive(active+1));
 buttons.forEach((b,i)=>b.addEventListener("click",()=>setActive(i)));
 let scrollTimer;track.addEventListener("scroll",()=>{if(!window.matchMedia("(max-width:760px)").matches)return;clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{const center=track.getBoundingClientRect().left+track.clientWidth/2;let nearest=0,dist=Infinity;cards.forEach((card,i)=>{const r=card.getBoundingClientRect(),d=Math.abs(r.left+r.width/2-center);if(d<dist){dist=d;nearest=i}});setActive(nearest,false)},70)},{passive:true});
 setActive(0,false);
}

function renderProductDetail(){
 const root=$("#product-detail");if(!root)return;
 const name=new URLSearchParams(location.search).get("name")||"Beauty essential";
 const entry=productNames.find(([,n])=>n.toLowerCase()===name.toLowerCase());
 const category=entry?.[0]||"Beauty";
 const imageSrc=categoryImages[category]||images.productFoundation;
 root.innerHTML=`<div class="product-detail-image"><img src="${imageSrc}" alt="${name}"><span class="sold-label">Sold out</span></div><div class="product-detail-copy"><p class="eyebrow">${category}</p><h1>${name}</h1><p>This item is part of the Cisca Makeovers beauty collection. It is currently sold out and cannot be purchased.</p><p class="product-detail-status">Currently sold out</p><a class="button button-dark" href="shop.html">Back to the shop</a></div>`;
 document.title=`${name} | Cisca Makeovers`;
}
function booking(){
 const form=$("#booking-form");if(!form)return;
 const services=[
 ["Natural Glam","Makeup",180,75,"A fresh, polished makeup look that keeps your features feeling like you.","homeMakeup"], ["Soft Glam","Makeup",220,90,"Soft definition, beautiful skin and a little extra polish.","lookbook05"], ["Bold Glam","Makeup",250,105,"A more defined, statement-making finish for your big entrance.","lookbook01"], ["Bridal Makeup","Makeup",600,120,"A considered bridal look for your special day.","lookbook06"],
 ["Classic Lash Set","Lashes",100,90,"A natural lash enhancement with individual extensions.","homeLashes"],["Hybrid Lash Set","Lashes",140,105,"A blend of classic and volume for added texture.","lookbook07"],["Volume Lash Set","Lashes",180,120,"A fuller, fluffy lash look with more density.","lookbook08"],
 ["Brow Shaping","Brows",50,30,"A tidy shape that works with your natural brow line.","homeBrows"],["Brow Tint","Brows",100,45,"Add definition and depth to your brows with tint.","lookbook09"],["Microshading / Ombré","Brows",350,150,"A semi-permanent brow finish with a soft shaded effect.","lookbook10"],
 ["Closure Install","Hair",100,90,"A neat closure installation and finishing.","homeHair"],["Frontal Install","Hair",150,120,"A frontal installation with careful blending and styling.","gallery27"],["Hair Curling","Hair",80,60,"Beautiful curls to finish your look.","gallery45"],
 ["Gel Polish","Nails",50,45,"A glossy gel polish finish.","homeNails"],["Short Acrylic Set","Nails",150,105,"A short acrylic set shaped and finished to your preference.","gallery44"],["Medium Acrylic Set","Nails",170,120,"A medium-length acrylic set with a polished finish.","gallery24"]
 ];
 const box=$("#booking-services"), selected=$("#selected-services"), modal=$("#service-modal");let activeStep=1, chosenService=null, chosenDate="", chosenTime="", month=new Date();month.setDate(1);
 const fmt=n=>`GH₵${Number(n).toFixed(2)}`, duration=m=>m>=60?`${Math.floor(m/60)} hr${m%60?` ${m%60} min`:""}`:`${m} min`;
 const chosen=()=>services.filter((x)=>form.querySelector(`[data-service="${CSS.escape(x[0])}"]`)?.checked);
 box.innerHTML=services.map(([name,cat,price,dur,desc,key])=>`<article class="booking-service-card"><button type="button" class="service-open" data-open-service="${name}"><img src="${image(key)}" alt=""><span class="service-card-copy"><small>${cat}</small><strong>${name}</strong><em>${duration(dur)} · ${fmt(price)}</em></span><span class="service-plus">+</span></button><label class="service-add"><input type="checkbox" data-service="${name}" value="${name}" data-price="${price}"><span>Add to my appointment</span></label></article>`).join("");
 function openService(name){const d=services.find(x=>x[0]===name);if(!d)return;chosenService=d;$("#service-modal-image").src=image(d[5]);$("#service-modal-category").textContent=d[1];$("#service-modal-name").textContent=d[0];$("#service-modal-description").textContent=d[4];$("#service-modal-price").textContent=fmt(d[2]);$("#service-modal-duration").textContent=duration(d[3]);$("#service-modal-add").textContent=form.querySelector(`[data-service="${CSS.escape(name)}"]`).checked?"Remove this service":"Add this service";modal.classList.add("open");modal.setAttribute("aria-hidden","false");}
 function closeService(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");}
 box.addEventListener("click",e=>{const b=e.target.closest("[data-open-service]");if(b)openService(b.dataset.openService)});
 $("#service-modal-close").addEventListener("click",closeService);modal.addEventListener("click",e=>{if(e.target===modal)closeService()});$("#service-modal-add").addEventListener("click",()=>{if(!chosenService)return;const cb=form.querySelector(`[data-service="${CSS.escape(chosenService[0])}"]`);cb.checked=!cb.checked;updateServices();closeService()});
 function updateServices(){const list=chosen();selected.innerHTML=list.length?`<p class="eyebrow">YOUR SELECTED SERVICES</p>${list.map(x=>`<div class="selected-service-line"><span>${x[0]}</span><strong>${fmt(x[2])}</strong></div>`).join("")}`:`<p class="selected-empty">Your selected services will appear here.</p>`;}
 box.addEventListener("change",updateServices);updateServices();
 // Preview availability only. A live calendar needs admin-managed opening dates and bookings.
 const availableWeekdays=[2,3,4,5,6], timeOptions=["09:00","10:00","11:30","13:00","14:00","15:30","16:30"];
 const dateInput=$("#appointment-date"),timeInput=$("#appointment-time"),cal=$("#calendar-grid"),monthLabel=$("#calendar-month");
 const pad=n=>String(n).padStart(2,"0"),keyFor=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
 function dayAvailable(d){const today=new Date();today.setHours(0,0,0,0);return d>=today&&availableWeekdays.includes(d.getDay());}
 function drawCalendar(){monthLabel.textContent=month.toLocaleDateString("en-GH",{month:"long",year:"numeric"});const offset=(month.getDay()+6)%7,days=new Date(month.getFullYear(),month.getMonth()+1,0).getDate();cal.innerHTML="";for(let i=0;i<offset;i++){const blank=document.createElement("span");blank.className="calendar-blank";cal.append(blank)}for(let d=1;d<=days;d++){const date=new Date(month.getFullYear(),month.getMonth(),d),key=keyFor(date),ok=dayAvailable(date),btn=document.createElement("button");btn.type="button";btn.textContent=d;btn.disabled=!ok;btn.className=ok?"date-available":"date-unavailable";const today=new Date();if(key===keyFor(today))btn.classList.add("date-today");if(key===chosenDate)btn.classList.add("date-selected");btn.addEventListener("click",()=>{chosenDate=key;chosenTime="";dateInput.value=key;timeInput.value="";drawCalendar();drawTimes()});cal.append(btn)}}
 function drawTimes(){const holder=$("#time-slots");$("#time-heading").textContent=chosenDate?new Date(`${chosenDate}T12:00:00`).toLocaleDateString("en-GH",{weekday:"long",day:"numeric",month:"long"}):"Choose a date first";if(!chosenDate){holder.innerHTML='<p class="time-empty">Your available times will appear here.</p>';return}holder.innerHTML=timeOptions.map(t=>`<button type="button" class="time-slot ${chosenTime===t?"selected":""}" data-time="${t}">${new Date(`2000-01-01T${t}`).toLocaleTimeString("en-GH",{hour:"numeric",minute:"2-digit"})}</button>`).join("");}
 $("#month-prev").addEventListener("click",()=>{const now=new Date();now.setDate(1);if(month<=now)return;month.setMonth(month.getMonth()-1);drawCalendar()});$("#month-next").addEventListener("click",()=>{month.setMonth(month.getMonth()+1);drawCalendar()});$("#time-slots").addEventListener("click",e=>{const b=e.target.closest("[data-time]");if(!b)return;chosenTime=b.dataset.time;timeInput.value=chosenTime;drawTimes()});drawCalendar();drawTimes();
 form.querySelectorAll('input[name="location"]').forEach(r=>r.addEventListener("change",()=>{$("#home-address-wrap").hidden=form.querySelector('input[name="location"]:checked').value!=="Home Service"}));
 function updateProgress(){ $$(".booking-step",form).forEach(x=>x.classList.toggle("active",Number(x.dataset.step)===activeStep));$("#progress-fill").style.width=`${activeStep/6*100}%`;$$(".progress-labels span").forEach((x,i)=>{x.classList.toggle("active",i+1===activeStep);x.classList.toggle("done",i+1<activeStep)});$("#booking-prev").hidden=activeStep===1;$("#booking-next").hidden=activeStep===6;window.scrollTo({top:0,behavior:"smooth"});}
 function summary(){const list=chosen(),total=list.reduce((a,x)=>a+x[2],0),payment=form.querySelector('input[name="payment"]:checked')?.value||"50% deposit";$("#final-summary").innerHTML=`<div class="summary-detail-row"><span>Getting ready for</span><strong>${form.querySelector('input[name="occasion"]:checked')?.value||"Not selected"}</strong></div><div class="summary-detail-row"><span>Services</span><strong>${list.map(x=>x[0]).join(", ")}</strong></div><div class="summary-detail-row"><span>Date & time</span><strong>${chosenDate} · ${chosenTime}</strong></div><div class="summary-detail-row"><span>Location</span><strong>${form.querySelector('input[name="location"]:checked')?.value||"Cisca Studio"}</strong></div><div class="summary-detail-row"><span>Name</span><strong>${form.elements.firstName.value} ${form.elements.lastName.value}</strong></div><div class="summary-detail-row"><span>Contact</span><strong>${form.elements.phone.value} · ${form.elements.email.value}</strong></div>${form.querySelector('input[name="location"]:checked').value==="Home Service"?`<div class="summary-detail-row"><span>Home address</span><strong>${form.elements.homeAddress.value}</strong></div>`:""}<div class="summary-detail-row"><span>Skin sensitivities</span><strong>${form.elements.sensitivity.value||"Not provided"}</strong></div><div class="summary-detail-row"><span>Notes</span><strong>${form.elements.notes.value||"None"}</strong></div><div class="summary-detail-row"><span>Payment preference</span><strong>${payment}</strong></div>`;$("#summary-total").textContent=fmt(total);$("#payment-label").textContent=payment;$("#summary-deposit").textContent=fmt(payment==="Full payment"?total:total/2);}
 function validateStep(){if(activeStep===1&&!form.querySelector('input[name="occasion"]:checked'))return "Please choose the occasion.";if(activeStep===2&&!chosen().length)return "Please add at least one service.";if(activeStep===3&&(!chosenDate||!chosenTime))return "Please choose an available date and time.";if(activeStep===4&&form.querySelector('input[name="location"]:checked').value==="Home Service"&&!$("#home-address").value.trim())return "Please enter your home address or area.";if(activeStep===5){for(const name of ["firstName","lastName","phone","email"]){if(!form.elements[name].value.trim()){form.elements[name].focus();return "Please complete your name and contact details."}}if(!form.elements.email.checkValidity())return "Please enter a valid email address.";if($("#inspiration-files").files.length>4)return "Please upload no more than four inspiration photos."}return "";}
 $("#booking-next").addEventListener("click",()=>{const err=validateStep();if(err){alert(err);return}activeStep=Math.min(6,activeStep+1);if(activeStep===6)summary();updateProgress()});$("#booking-prev").addEventListener("click",()=>{activeStep=Math.max(1,activeStep-1);updateProgress()});
 form.addEventListener("submit",e=>{e.preventDefault();if(activeStep!==6)return;const data=new FormData(form),ref="CM-"+Math.random().toString(36).slice(2,8).toUpperCase();$("#booking-ticket-name").textContent=`${data.get("firstName")} ${data.get("lastName")}`;$("#booking-ticket-details").textContent=`${chosen().map(x=>x[0]).join(", ")} · ${chosenDate} · ${chosenTime}`;$("#booking-reference").textContent=ref;$(".booking-workspace").hidden=true;$("#booking-success").classList.add("show");$("#booking-success").scrollIntoView({behavior:"smooth"});});
 updateProgress();
}

header();footer();applyImages();menuHover();renderProducts();renderProductDetail();renderLookbook();productSpotlight();booking();

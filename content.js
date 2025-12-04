// content.js - SnapScraper Color Picker (النسخة المحسنة)

const htmlContent = `
<div id="container" class="container234">
    <ws class="Wave-cloud" style="position: absolute;"></ws>
    <xxv>Color extraction</xxv>
    <vo>Esc</vo>
    <img id="sourceImage" crossorigin="anonymous" alt="صورة" />
    <div class="dde">
        الألوان المقترحة
        <div class="flex44455" style="width: max-content;">
          <button class="zssx Wave-cloud" title="EyeDropper" id="eyeDropperBtn">
              <svg xmlns="http://www.w3.org/2000/svg" class="ionicon" viewBox="0 0 512 512"><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M256 112v288M400 256H112"/></svg>
          </button>
          <button class="zssx Wave-cloud" title="Download image" id="downloadImage">
              <svg xmlns="http://www.w3.org/2000/svg" class="ionicon" viewBox="0 0 512 512"><path d="M336 176h40a40 40 0 0140 40v208a40 40 0 01-40 40H136a40 40 0 01-40-40V216a40 40 0 0140-40h40" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32"/><path fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="32" d="M176 272l80 80 80-80M256 48v288"/></svg>
          </button>
        </div>
    </div>
    <div id="colorCodes"><ss class="ss">Loading...</ss></div>
</div>

<div class="dde444a45f5">
        <label><input type="checkbox" id="enableRightClick"> تفعيل </label>
</div>
`;

// إنشاء عنصر للـ HTML
const containerDiv = document.createElement('div');
containerDiv.innerHTML = htmlContent;
document.body.appendChild(containerDiv);

// إنشاء عنصر <style> منفصل وحقنه في <head> لضمان التطبيق الصحيح
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  /* صندوق الألوان و الصورة */
body .container234 {
    font-family: system-ui;
    /* transition: ease 0.2s; */
    animation: container234 0.3s ease forwards;
    opacity: 1;
    user-select: none;
    overflow: hidden;
    position: fixed;
    width: 320px;
    font-size: 14px;
    color: #495261;
    background: #ffffffc7;
    border-radius: 16px;
    padding: 10px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3), 0 0 0 1px #fff inset;
    display: none;
    flex-direction: column;
    align-items: center;
    z-index: 100000;
    box-sizing: initial;
    backdrop-filter: blur(20px);
    transition: border-radius 0.2s ease !important;
}
@keyframes container234 {
  from {
    opacity: 0;
  }
  to {
    
  }
}
body .flex44455 {
  display: flex;
  align-items: center;
}
body .container234 hr {
    height: 1px;
    margin-right: 45px;
    margin-left: 0px;
    border-width: initial;
    border-style: none;
    border-color: initial;
    border-image: initial;
    background: rgba(60, 75, 89, 0.13);
}
body .dde {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: -webkit-fill-available;
    margin-bottom: 10px;
    padding: 0 10px;
    direction: rtl;
}
body .dde444a45f5 {
    position: fixed;
    cursor: pointer;
    direction: ltr;
    user-select: none;
    bottom: 0;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
    color: #004a77;
    background: #c2e7ff;
    box-shadow: 0px 1px 7px #444f5d73;
    z-index: 1000;
    margin: 20px;
    border-radius: 30px;
    font-family: system-ui;
}
body .dde444a45f5 label {
    cursor: pointer;
    padding: 6px 10px;
    padding-right: 14px;
}
body .dde444a45f5:active {
  box-shadow: 0px 1px 3px #444f5d73;
}
body .dde a {
    font-size: 13px;
    opacity: .7;
}
 /* Hide the default checkbox */
body .dde444a45f5 input[type="checkbox"] {
    -webkit-appearance: none;
    -moz-appearance: none;
    overflow: hidden;
    width: 18px;
    height: 18px;
    background-color: #fff;
    border: 2px solid #cccccc79;
    border-radius: 3px;
    outline: none;
    cursor: pointer;
    position: relative;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    vertical-align: middle;
    margin-right: 3px;
}

/* Checkbox checked state */
body .dde444a45f5 input[type="checkbox"]:checked {
  background-color: #fff;
  box-shadow: 0px 1px 3px #627a936b;
  border-color: #0000;
}
body .dde444a45f5 input[type="checkbox"]:checked:active {
    transition: all 0.0s ease;
    background-color: #a3d0ffff;
}
body .dde444a45f5 input[type="checkbox"]:checked:hover {
    border-color: #0000;
}

/* Checkmark (hidden when not checked) */
body .dde444a45f5 input[type="checkbox"]::after {
    transition: ease 0.3s;
    content: "";
    position: absolute;
    margin-top: 16px;
    left: 4.5px;
    top: 1px;
    width: 3px;
    height: 8px;
    opacity: 0;
    border: solid #1f93ff;
    box-sizing: initial;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
}

/* Show checkmark when checked */
body .dde444a45f5 input[type="checkbox"]:checked::after {
  margin-top: 0;
  transform: rotate(45deg);
  opacity: 1;
}

/* Hover state */
// body .dde444a45f5 input[type="checkbox"]:hover {
  border-color: #cccccc;
}

/* Focus state */
body .dde444a45f5 input[type="checkbox"]:focus {
  box-shadow: 0 0 0 2px rgba(255, 255, 255, 0.281);
}
body .dde444a45f5 input[type="checkbox"]:checked:focus {
  box-shadow: none;
}

/* Disabled state */
body .dde444a45f5 input[type="checkbox"]:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

body .dde444a45f5 input[type="checkbox"]::before {
    position: absolute;
    content: '';
    padding: 10px;
    display: block;
    border-radius: 60px;
    background: #0000;
    z-index: -1;
    transition: ease 0.3s;
}
body .dde444a45f5 input[type="checkbox"]:hover:before {
    padding: 18px;
    background-color: #49526110;
}
body .dde444a45f5 input[type="checkbox"]:active:before {
    padding: 18px;
    background-color: #4952611f;
}
body .dde444a45f5 input[type="checkbox"]:checked:hover:before {
    padding: 18px;
    background: #0095ff26;
}
body .dde444a45f5 input[type="checkbox"]:checked:active:before {
    padding: 18px;
    background: #0095ff4f;
}

body .dde444a45f5 input[type="checkbox"].Wave-cloud {
    position: relative;
    overflow: hidden;
    cursor: pointer;
}
body .container234 button {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    background: #0000;
}
body .container234 vo {
    position: absolute;
    z-index: 5;
    right: 0;
    top: 0;
    margin: 8px;
    height: 16px;
    display: inline-flex;
    align-items: center;
}
body .container234 xxv {
    margin-top: 3px;
    left: -110px;
    text-shadow: 110px 0px 0px;
    z-index: 20;
    opacity: .7;
}
body xxv {
    position: absolute;
    z-index: 5;
    top: 0;
    margin: 8px;
}
body .container234 img {
    max-width: 100%;
    max-height: 200px;
    /* border-radius: 10px; */
    margin-bottom: 10px;
    user-select: none;
    pointer-events: none;
    filter: drop-shadow(rgba(0, 0, 0, 0.192) 0px 1px 3px);
}
body #colorCodes {
    font-family: monospace;
    direction: ltr;
    display: flex;
    gap: 10.1px;
    flex-wrap: wrap;
    justify-content: left;
    padding-bottom: 8px;
    margin: 0px 8.4px;
    width: -webkit-fill-available;
    min-height: 26px;
}
body #colorCodes .ss {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
}
body #colorCodes hr {
    width: 100%;
    margin: 0 6px;
    height: 1px;
}
body .color-duplicate-flash {
    transform: scale(1.2);
}
body .color-duplicate-flash button {
    display: none;
}
body .color-box {
    position: relative;
    padding: 0 10px;
    border-radius: 25px;
    cursor: pointer;
    background-color: #eee;
    border: 1px solid #5f687d00;
    user-select: none;
    position: relative;
    font-size: 12px;
    display: flex;
    align-items: center;
    height: 26px;
    color: #000;
    transition: transform 0.2s ease-in-out;
}
body .color-box::before {
    position: absolute;
    content: '';
    transition: ease 0.4s;
    width: 100%;
    height: 100%;
    top: 0;
    left: 0;
    /* z-index: 1; */
    border-radius: 25px;
    outline: solid 1px #0000;
}
body .color-box:hover:before {
    transition: ease 0.2s;
    box-shadow: 0px 2px 5px #4451605e;
}
body .remove-btn {
    position: absolute;
    z-index: 10;
    right: 0;
    top: 0;
    width: 20px;
    height: 20px;
    border: none;
    border-radius: 20px;
    color: #ffffff;
    background-color: #cccccc3f;
    backdrop-filter: blur(10px);
    margin: -6px;
    box-shadow: 0px 1px 4px #00000030;
    text-shadow: 0px 1px 4px #00000069;
    font-size: 15px;
    line-height: 0;
    font-weight: 600;
}
body vo {
    backdrop-filter: blur(10px);
    user-select: none;
    padding: 2px 6px;
    font-size: 12px;
    box-shadow: 0 0 0 1px #ccc, 0px 1px 2px #8f8f8f82;
    background: #b1b1b112;
    border-radius: 3px;
}
body xxv {
    position: absolute;
    z-index: 5;
    top: 0;
    margin: 8px;
}
body .zssx {
    cursor: pointer;
    transition: ease 0.4s;
    position: relative;
    width: 31px;
    height: 31px;
    border-color: #0000;
    border-radius: 25px;
    padding: 0;
}
body .zssx:hover {
    transition: ease 0.2s;
    background: #3c4b5911;
}
body .zssx svg {
    height: 24px;
    color: #3c4b59;
    fill: #3c4b59;
    stroke: #3c4b59;
}
body .tooltip {
    position: absolute;
    bottom: 100%;
    left: 50%;
    transform: translateX(-50%);
    margin-bottom: 10px;
    background: #1a1a1a8e;
    box-shadow: 0px 1px 3px #00000069, 0px 0px 1px #000000;
    color: #fff;
    padding: 5px 14px;
    border-radius: 5px;
    font-size: 12px;
    display: none;
    white-space: nowrap;
    pointer-events: none;
    user-select: none;
}
body .color-box.show-tooltip .tooltip {
    display: block;
}
body ws {
    position: absolute;
    cursor: all-scroll;
    z-index: 10;
    top: 0;
    left: 0;
    /* width: 100%; */
    /* height: 37px; */
    opacity: 0;
    width: -webkit-fill-available;
    height: 33px;
    margin: 4px 4px;
    border-radius: 10px;
}
body ws:hover {
    outline: solid 1px #a8a8a879;
    opacity: 1;
    background: #bdbdbd2f;
}
body ws:active {
    opacity: 1;
    background: #adadad5b;
}
`;
document.head.appendChild(styleSheet);

// ===================== ColorThief مدمج بالكامل =====================
const ColorThief = (function () {
  function getPalette(src, count = 6) {
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        canvas.width = img.width;
        canvas.height = img.height;
        ctx.drawImage(img, 0, 0);
        const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
        const pixels = [];
        for (let i = 0; i < data.length; i += 16) { // تسريع بأخذ كل 16 بكسل
          if (data[i + 3] > 30) pixels.push([data[i], data[i + 1], data[i + 2]]);
        }
        const step = Math.max(1, Math.floor(pixels.length / (count * 60)));
        const sampled = [];
        for (let i = 0; i < pixels.length; i += step) {
          if (sampled.length >= count * 15) break;
          sampled.push(pixels[i]);
        }
        const unique = [...new Set(sampled.map(c => c.join(",")))].slice(0, count);
        resolve(unique.map(c => c.split(",").map(Number)));
      };
      img.onerror = () => resolve([]);
      img.src = src;
    });
  }
  return { getPalette };
})();

// ===================== المتغيرات =====================
const container = document.getElementById("container");
const img = document.getElementById("sourceImage");
const colorCodesDiv = document.getElementById("colorCodes");
const enableRightClickCheckbox = document.getElementById("enableRightClick");
const eyeDropperBtn = document.getElementById("eyeDropperBtn");
const downloadImageBtn = document.getElementById("downloadImage");

let dragging = false;
let offsetX = 0, offsetY = 0;

// استرجاع الحالة
const saved = localStorage.getItem('enableRightClick');
enableRightClickCheckbox.checked = saved !== 'false';
if (saved === null) localStorage.setItem('enableRightClick', 'true');

// ===================== دوال مساعدة =====================
const rgbToHex = (r, g, b) => "#" + [r, g, b].map(x => x.toString(16).padStart(2, "0")).join("");
const getTextColor = hex => (parseInt(hex.slice(1), 16) > 0x7fffff) ? "#000" : "#fff";

const copyToClipboard = text => {
  if (navigator.clipboard) navigator.clipboard.writeText(text);
  else {
    const ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = 0;
    document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove();
  }
};

// دالة لتحديث الفاصل بين الألوان
function updateSeparator() {
  const existingSeparator = colorCodesDiv.querySelector(".color-separator");
  const hasUserColors = colorCodesDiv.querySelectorAll("[data-user]").length > 0;
  const hasSuggestedColors = colorCodesDiv.querySelectorAll(":not([data-user])").length > 0;
  
  // إذا كان هناك فاصل ولكن لا حاجة له، قم بإزالته
  if (existingSeparator && (!hasUserColors || !hasSuggestedColors)) {
    existingSeparator.remove();
  }
  // إذا لم يكن هناك فاصل ولكن هناك حاجة له، قم بإضافته
  else if (!existingSeparator && hasUserColors && hasSuggestedColors) {
    const separator = document.createElement("hr");
    separator.className = "color-separator";
    
    // تحديد مكان إضافة الفاصل (بعد آخر لون مقترح وقبل أول لون من المستخدم)
    const suggestedColors = Array.from(colorCodesDiv.querySelectorAll(":not([data-user])"));
    const lastSuggestedColor = suggestedColors[suggestedColors.length - 1];
    
    if (lastSuggestedColor && lastSuggestedColor.nextSibling) {
      colorCodesDiv.insertBefore(separator, lastSuggestedColor.nextSibling);
    } else {
      colorCodesDiv.appendChild(separator);
    }
  }
}

// إضافة لون
function addColor(hex, userSelected = false) {
  if (colorCodesDiv.querySelector(`[data-hex="${hex}"]`)) {
    const el = colorCodesDiv.querySelector(`[data-hex="${hex}"]`);
    el.classList.add("color-duplicate-flash");
    setTimeout(() => el.classList.remove("color-duplicate-flash"), 300);
    return;
  }
  if (userSelected && colorCodesDiv.querySelectorAll("[data-user]").length >= 12) return;

  const box = document.createElement("span");
  box.className = "color-box";
  box.textContent = hex;
  box.style.backgroundColor = hex;
  box.style.color = getTextColor(hex);
  box.dataset.hex = hex;
  if (userSelected) box.dataset.user = "true";

  const tooltip = document.createElement("span");
  tooltip.className = "tooltip";
  tooltip.textContent = "تم النسخ";
  box.appendChild(tooltip);

  if (userSelected) {
    const btn = document.createElement("button");
    btn.className = "remove-btn";
    btn.textContent = "×";
    btn.onclick = e => { 
      e.stopPropagation(); 
      box.remove(); 
      updateSeparator(); // تحديث الفاصل بعد إزالة لون المستخدم
    };
    box.appendChild(btn);
  }

  box.onclick = e => {
    if (e.target.classList.contains("remove-btn")) return;
    copyToClipboard(hex);
    box.classList.add("show-tooltip");
    setTimeout(() => box.classList.remove("show-tooltip"), 1000);
  };

  // إذا كان لون من المستخدم وهناك بالفعل ألوان مقترحة، أضفه بعد الفاصل
  if (userSelected && colorCodesDiv.querySelectorAll(":not([data-user])").length > 0) {
    const separator = colorCodesDiv.querySelector(".color-separator");
    if (separator) {
      colorCodesDiv.insertBefore(box, separator.nextSibling);
    } else {
      // إذا لم يكن هناك فاصل، أضفه أولاً ثم أضف اللون
      const newSeparator = document.createElement("hr");
      newSeparator.className = "color-separator";
      colorCodesDiv.appendChild(newSeparator);
      colorCodesDiv.appendChild(box);
    }
  } else {
    // إذا كان لون مقترح أو لا توجد ألوان مقترحة بعد، أضفه في النهاية
    colorCodesDiv.appendChild(box);
  }
  
  // تحديث الفاصل بعد إضافة لون جديد
  updateSeparator();
}

// دالة لتحديث الزوايا بناءً على موقع المؤشر
function updateContainerCorners(cursorX, cursorY) {
  const rect = container.getBoundingClientRect();
  const containerX = rect.left;
  const containerY = rect.top;
  const containerWidth = rect.width;
  const containerHeight = rect.height;
  
  // تحديد أقرب زاوية للمؤشر
  const corners = [
    { corner: 'top-left', x: containerX, y: containerY },
    { corner: 'top-right', x: containerX + containerWidth, y: containerY },
    { corner: 'bottom-left', x: containerX, y: containerY + containerHeight },
    { corner: 'bottom-right', x: containerX + containerWidth, y: containerY + containerHeight }
  ];
  
  // حساب المسافة لكل زاوية من المؤشر
  let nearestCorner = corners[0];
  let minDistance = Infinity;
  
  for (const corner of corners) {
    const distance = Math.sqrt(
      Math.pow(cursorX - corner.x, 2) + 
      Math.pow(cursorY - corner.y, 2)
    );
    
    if (distance < minDistance) {
      minDistance = distance;
      nearestCorner = corner;
    }
  }
  
  // تطبيق border-radius: 5px على الزاوية الأقرب
  let borderRadius = '';
  
  switch (nearestCorner.corner) {
    case 'top-left':
      borderRadius = '5px 16px 16px 16px';
      break;
    case 'top-right':
      borderRadius = '16px 5px 16px 16px';
      break;
    case 'bottom-left':
      borderRadius = '16px 16px 16px 5px';
      break;
    case 'bottom-right':
      borderRadius = '16px 16px 5px 16px';
      break;
  }
  
  container.style.borderRadius = borderRadius;
}

// ===================== النقر الأيمن على الصور =====================
document.addEventListener("contextmenu", async e => {
  if (!enableRightClickCheckbox.checked) return;
  const target = e.target;
  if (target.tagName === "IMG" && target.src) {
    e.preventDefault();

    container.style.display = "flex";
    img.src = target.src;

    // تحديد الموقع الذكي
    const rect = container.getBoundingClientRect();
    let left = e.clientX + 15;
    let top = e.clientY + 15;
    if (left + rect.width > innerWidth) left = e.clientX - rect.width - 15;
    if (top + rect.height > innerHeight) top = e.clientY - rect.height - 15;
    left = Math.max(10, Math.min(left, innerWidth - rect.width - 10));
    top = Math.max(10, Math.min(top, innerHeight - rect.height - 10));
    container.style.left = left + "px";
    container.style.top = top + "px";
    
    // تحديث الزوايا بناءً على موقع المؤشر فقط عند النقر الأيمن
    updateContainerCorners(e.clientX, e.clientY);

    colorCodesDiv.innerHTML = '<ss class="ss">Loading...</ss>';

    img.onload = async () => {
      try {
        const palette = await ColorThief.getPalette(img.src, 4);
        colorCodesDiv.innerHTML = "";
        palette.forEach(([r, g, b]) => addColor(rgbToHex(r, g, b)));
        // تحديث الفاصل بعد إضافة الألوان المقترحة
        updateSeparator();
      } catch {
        colorCodesDiv.innerHTML = '<ss class="ss">فشل التحليل</ss>';
      }
    };
  }
});

// إغلاق بالنقر خارج أو Esc
document.addEventListener("mousedown", e => {
  if (!container.contains(e.target)) container.style.display = "none";
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") container.style.display = "none";
});

// حفظ حالة التشغيل
enableRightClickCheckbox.addEventListener("change", () => {
  localStorage.setItem("enableRightClick", enableRightClickCheckbox.checked);
});

// EyeDropper API مباشرة على الزر - تعديل لإظهار دائرة الامتصاص فقط
if ("EyeDropper" in window) {
  const eyeDropper = new EyeDropper();
  eyeDropperBtn.addEventListener("click", async (e) => {
    e.stopPropagation();
    try {
      // ستظهر فقط دائرة الامتصاص بدون مربع الألوان
      const { sRGBHex } = await eyeDropper.open();
      addColor(sRGBHex, true);
    } catch (error) {
      // تجاهل إلغاء المستخدم
      if (error.name !== 'AbortError') {
        console.error('EyeDropper error:', error);
      }
    }
  });
} else {
  // إذا لم يكن EyeDropper مدعومًا، إخفاء الزر
  eyeDropperBtn.style.display = 'none';
}

// ===================== وظيفة تنزيل الصورة =====================
// دالة لتنزيل الصورة مع التعامل مع مشاكل CORS
function downloadImage(url, filename) {
  // إنشاء صورة جديدة لتحميل الصورة
  const img = new Image();
  
  // تعيين crossOrigin للسماح بتحميل الصور من نطاقات مختلفة
  img.crossOrigin = 'Anonymous';
  
  img.onload = function() {
    // إنشاء canvas
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // تعيين أبعاد الـ canvas بناءً على أبعاد الصورة
    canvas.width = img.width;
    canvas.height = img.height;
    
    // رسم الصورة على الـ canvas
    ctx.drawImage(img, 0, 0);
    
    // تحويل الـ canvas إلى blob
    canvas.toBlob(function(blob) {
      // إنشاء رابط مؤقت للـ blob
      const url = URL.createObjectURL(blob);
      
      // إنشاء رابط تنزيل
      const a = document.createElement('a');
      a.href = url;
      
      // استخدام اسم الملف المحدد أو إنشاء اسم افتراضي
      a.download = filename || 'image.png';
      
      // إضافة الرابط إلى الصفحة والنقر عليه لبدء التنزيل
      document.body.appendChild(a);
      a.click();
      
      // إزالة الرابط من الصفحة
      document.body.removeChild(a);
      
      // تحرير الـ URL
      URL.revokeObjectURL(url);
    }, 'image/png');
  };
  
  // التعامل مع خطأ تحميل الصورة
  img.onerror = function() {
    // محاولة تنزيل الصورة مباشرة إذا فشلت طريقة الـ canvas
    try {
      const a = document.createElement('a');
      a.href = url;
      a.download = filename || 'image.png';
      a.target = '_blank';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    } catch (error) {
      console.error('فشل تنزيل الصورة:', error);
      alert('فشل تنزيل الصورة. قد تكون الصورة محمية بواسطة سياسة CORS.');
    }
  };
  
  // بدء تحميل الصورة
  img.src = url;
}

// إضافة مستمع حدث لزر تنزيل الصورة
downloadImageBtn.addEventListener('click', function(e) {
  e.stopPropagation();
  
  // التحقق من وجود مصدر للصورة
  if (img && img.src) {
    // استخراج اسم الملف من رابط الصورة إذا أمكن
    let filename = '';
    try {
      const url = new URL(img.src);
      const pathname = url.pathname;
      const index = pathname.lastIndexOf('/');
      filename = index !== -1 ? pathname.substring(index + 1) : 'image.png';
      
      // التأكد من أن اسم الملف له امتداد صحيح
      if (!filename.includes('.')) {
        filename += '.png';
      }
    } catch (error) {
      filename = 'image.png';
    }
    
    // استدعاء دالة التنزيل
    downloadImage(img.src, filename);
  } else {
    alert('لا توجد صورة متاحة للتنزيل');
  }
});

// ===================== منع تحريك الـ container خارج الـ body =====================

// سحب النافذة مع تحديد الحدود
container.addEventListener("mousedown", e => {
  if (e.clientY - container.getBoundingClientRect().top < 40) {
    dragging = true;
    offsetX = e.clientX - container.offsetLeft;
    offsetY = e.clientY - container.offsetTop;
    e.preventDefault();
  }
});

document.addEventListener("mousemove", e => {
  if (!dragging) return;
  
  // حساب الحدود المسموح بها
  const containerRect = container.getBoundingClientRect();
  const bodyRect = document.body.getBoundingClientRect();
  
  let newLeft = e.clientX - offsetX;
  let newTop = e.clientY - offsetY;
  
  // منع الخروج من الحدود اليسرى
  if (newLeft < 0) {
    newLeft = 0;
  }
  
  // منع الخروج من الحدود العليا
  if (newTop < 0) {
    newTop = 0;
  }
  
  // منع الخروج من الحدود اليمنى
  if (newLeft + containerRect.width > bodyRect.width) {
    newLeft = bodyRect.width - containerRect.width;
  }
  
  // منع الخروج من الحدود السفلى
  if (newTop + containerRect.height > bodyRect.height) {
    newTop = bodyRect.height - containerRect.height;
  }
  
  container.style.left = newLeft + "px";
  container.style.top = newTop + "px";
});

document.addEventListener("mouseup", () => {
  dragging = false;
  // إعادة الزوايا إلى الوضع الطبيعي بعد التحرك
  container.style.borderRadius = '16px';
});

// ===================== التأكد من أن الـ container يبقى داخل الـ body عند التحميل =====================
window.addEventListener('load', () => {
  const containerRect = container.getBoundingClientRect();
  const bodyRect = document.body.getBoundingClientRect();
  
  if (parseInt(container.style.left) < 0) {
    container.style.left = '0px';
  }
  
  if (parseInt(container.style.top) < 0) {
    container.style.top = '0px';
  }
  
  if (parseInt(container.style.left) + containerRect.width > bodyRect.width) {
    container.style.left = (bodyRect.width - containerRect.width) + 'px';
  }
  
  if (parseInt(container.style.top) + containerRect.height > bodyRect.height) {
    container.style.top = (bodyRect.height - containerRect.height) + 'px';
  }
});

// التأكد من البقاء داخل الحدود عند تغيير حجم النافذة
window.addEventListener('resize', () => {
  if (container.style.display === 'flex') {
    const containerRect = container.getBoundingClientRect();
    const bodyRect = document.body.getBoundingClientRect();
    
    let newLeft = parseInt(container.style.left);
    let newTop = parseInt(container.style.top);
    
    if (newLeft + containerRect.width > bodyRect.width) {
      container.style.left = (bodyRect.width - containerRect.width) + 'px';
    }
    
    if (newTop + containerRect.height > bodyRect.height) {
      container.style.top = (bodyRect.height - containerRect.height) + 'px';
    }
  }
});

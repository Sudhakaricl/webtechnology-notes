// Default code values are kept in memory only (no localStorage).
// Refreshing the browser (F5) automatically restores every demo to its original state.
const initialDefaults = {};

document.addEventListener("DOMContentLoaded", () => {
  // Capture default values and execute initial previews
  document.querySelectorAll("textarea").forEach((ta) => {
    initialDefaults[ta.id] = ta.value;
  });

  runHTML("demo-mod1", "out-mod1");
  runJS("demo-mod2", "out-mod2");
  runAJAX("demo-mod3", "out-mod3");
  runJSP("demo-mod4", "out-mod4");
  runXML("demo-mod5", "out-mod5");

  // Sidebar / Mobile Pill Module Switcher
  const navItems = document.querySelectorAll("#nav-list li");
  const sections = document.querySelectorAll(".module-section");

  navItems.forEach((item) => {
    item.addEventListener("click", () => {
      navItems.forEach((li) => li.classList.remove("active"));
      sections.forEach((sec) => sec.classList.remove("active"));

      item.classList.add("active");
      document.getElementById(item.getAttribute("data-target")).classList.add("active");

      // Center selected module pill smoothly on tablet/mobile horizontal nav
      item.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });
  });

  // IAE Filter Buttons (All / IAE-I / IAE-II / IAE-III)
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      const filter = btn.getAttribute("data-filter");
      let firstMatch = null;

      navItems.forEach((li) => {
        const exams = li.getAttribute("data-exams");
        if (filter === "all" || exams.includes(filter)) {
          li.style.display = "block";
          if (!firstMatch) firstMatch = li;
        } else {
          li.style.display = "none";
        }
      });

      if (firstMatch) firstMatch.click();
    });
  });
});

// Reset individual exercise immediately
function resetDemo(inputId, outputId) {
  document.getElementById(inputId).value = initialDefaults[inputId];
  if (inputId === "demo-mod1") runHTML(inputId, outputId);
  if (inputId === "demo-mod2") runJS(inputId, outputId);
  if (inputId === "demo-mod3") runAJAX(inputId, outputId);
  if (inputId === "demo-mod4") runJSP(inputId, outputId);
  if (inputId === "demo-mod5") runXML(inputId, outputId);
}

// Module 1: Live HTML & CSS Renderer
function runHTML(inputId, outputId) {
  document.getElementById(outputId).innerHTML = document.getElementById(inputId).value;
}

// Module 2: JavaScript Playground
function runJS(inputId, outputId) {
  const code = document.getElementById(inputId).value;
  const out = document.getElementById(outputId);
  try {
    const result = new Function(code)();
    out.style.color = "#0f172a";
    out.textContent = result !== undefined ? result : "Executed successfully (use 'return' to print a value).";
  } catch (err) {
    out.style.color = "#dc2626";
    out.textContent = "Syntax/Runtime Error: " + err.message;
  }
}

// Module 3: AJAX Asynchronous Request Simulator
function runAJAX(inputId, outputId) {
  const out = document.getElementById(outputId);
  try {
    const req = JSON.parse(document.getElementById(inputId).value);
    const isFahrenheit = (req.unit || "").toLowerCase().startsWith("f");
    out.style.color = "#0f172a";
    out.textContent =
      `XHR Status: 200 OK (Asynchronous Partial Update)\n` +
      `Request: ${req.method || "GET"} ${req.url || "weather_api.php"}?city=${encodeURIComponent(req.city || "Chennai")}\n` +
      `JSON Payload: { "city": "${req.city || "Chennai"}", "temperature": "${isFahrenheit ? "86°F" : "30°C"}", "humidity": "62%" }`;
  } catch (err) {
    out.style.color = "#dc2626";
    out.textContent = "Invalid JSON Request Format: " + err.message;
  }
}

// Module 4: JSP JavaBean Evaluator
function runJSP(inputId, outputId) {
  const jsp = document.getElementById(inputId).value;
  const name = (jsp.match(/property="studentName"\s+value="([^"]*)"/i) || [])[1] || "N/A";
  const subject = (jsp.match(/property="subject"\s+value="([^"]*)"/i) || [])[1] || "N/A";
  const score = (jsp.match(/property="score"\s+value="([^"]*)"/i) || [])[1] || "0";

  document.getElementById(outputId).innerHTML =
    `<strong>Translated JSP Servlet Output:</strong><br>` +
    `Student: <b>${name}</b> | Course: <b>${subject}</b> | Quiz Score: <b>${score} / 10</b>`;
}

// Module 5: XML DOMParser Validator
function runXML(inputId, outputId) {
  const xmlStr = document.getElementById(inputId).value;
  const out = document.getElementById(outputId);
  const doc = new DOMParser().parseFromString(xmlStr, "application/xml");
  const errNode = doc.querySelector("parsererror");

  if (errNode) {
    out.style.color = "#dc2626";
    out.textContent = "❌ Malformed XML Syntax Error:\n" + errNode.textContent.split("\n")[0];
  } else {
    out.style.color = "#15803d";
    out.textContent = `✅ Well-Formed SOAP XML Verified!\nRoot Element: <${doc.documentElement.nodeName}> | Total Nested Elements: ${doc.getElementsByTagName("*").length}`;
  }
}
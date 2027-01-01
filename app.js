const notes = document.getElementById("notes");
const button = document.getElementById("generate");
const message = document.getElementById("message");
const result = document.getElementById("result");
let copyText = "";
function updateCount() {
  document.getElementById("count").textContent = notes.value.length.toLocaleString() + " characters";
  message.textContent = "";
}
notes.addEventListener("input", updateCount);
document.getElementById("sample").addEventListener("click", () => {
  notes.value = "College club meeting, Friday\nDiscussed welcome event for new members. Agreed to hold it on 18 September in the main hall.\nAisha will book the hall by Tuesday. Daniel will prepare a poster by Thursday.\nNext meeting to review registrations.";
  updateCount();
  notes.focus();
});
function add(tag, text, parent) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.appendChild(element);
  return element;
}
function render(data) {
  const m = data.minutes;
  result.replaceChildren();
  add("h3", "Summary", result);
  add("p", m.summary, result);
  add("h3", "Decisions", result);
  const decisions = add("ul", "", result);
  (m.decisions.length ? m.decisions : ["No decisions recorded."]).forEach(d => add("li", d, decisions));
  add("h3", "Action items", result);
  const actions = add("ul", "", result);
  if (!m.actions.length) add("li", "No action items recorded.", actions);
  m.actions.forEach(a => add("li", a.task + " · " + a.owner + " · " + a.deadline, actions));
  copyText = "Summary\n" + m.summary + "\n\nDecisions\n" +
    (m.decisions.join("\n") || "None recorded.") + "\n\nAction items\n" +
    (m.actions.map(a => a.task + " · " + a.owner + " · " + a.deadline).join("\n") || "None recorded.");
  document.getElementById("empty").hidden = true;
  result.hidden = false;
  document.getElementById("result-tools").hidden = false;
  const u = data.usage || {};
  document.getElementById("usage").textContent =
    "Tokens: " + (u.input_tokens ?? 0) + " in / " + (u.output_tokens ?? 0) + " out" +
    (data.cost == null ? " · Cost unavailable" : " · Est. $" + data.cost.toFixed(6));
}
button.addEventListener("click", async () => {
  if (!notes.value.trim()) {
    message.textContent = "Please enter some meeting notes first.";
    notes.focus();
    return;
  }
  button.disabled = true;
  message.textContent = "Generating your minutes…";
  try {
    const response = await fetch("/generate", {
      method: "POST", headers: {"Content-Type": "application/json"},
      body: JSON.stringify({notes: notes.value})
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Please try again.");
    render(data);
    message.textContent = "";
  } catch (error) {
    message.textContent = error.message || "Could not connect. Please try again.";
  } finally {
    button.disabled = false;
  }
});
document.getElementById("copy").addEventListener("click", async () => {
  const copy = document.getElementById("copy");
  try {
    await navigator.clipboard.writeText(copyText);
    copy.textContent = "Copied!";
    setTimeout(() => { copy.textContent = "Copy minutes"; }, 1800);
  } catch {
    message.textContent = "Copy is unavailable in this browser. Select the minutes to copy them.";
  }
});

const dialog = document.querySelector("#project-dialog");
const newProjectButton = document.querySelector("#new-project");
const projectForm = document.querySelector("#project-form");
const projectList = document.querySelector(".project-list");
const menuButton = document.querySelector(".menu-button");
const sidebar = document.querySelector(".sidebar");

newProjectButton.addEventListener("click", () => dialog.showModal());

projectForm.addEventListener("submit", (event) => {
  const submitter = event.submitter;
  if (submitter?.value !== "default") return;

  const data = new FormData(projectForm);
  const name = data.get("name")?.toString().trim();
  if (!name) return;

  const category = data.get("category")?.toString() || "Projeto";
  const row = document.createElement("button");
  row.className = "project-row";
  row.type = "button";
  row.innerHTML = `
    <span class="project-icon violet">${name.slice(0, 2).toUpperCase()}</span>
    <span class="project-info">
      <strong></strong>
      <small>${category} · criado agora</small>
    </span>
    <span class="progress-wrap">
      <span class="progress-label"><b>0%</b></span>
      <span class="progress"><i style="width:0%"></i></span>
    </span>`;
  row.querySelector("strong").textContent = name;
  projectList.prepend(row);
  projectForm.reset();
});

menuButton?.addEventListener("click", () => {
  sidebar.style.display = sidebar.style.display === "flex" ? "none" : "flex";
});

const agents = [
  {
    id: "architecture",
    shirt: "민수",
    face: "조",
    name: "조민수 전문원",
    field: "건축",
    role: "건축 / 사무공간 배치 검토",
    task: "L3 사무공간 배치 검토 지원",
    status: "협의",
    sent: 0,
    color: "#3b73d9",
    desk: "도면 검토",
    motion: "typing",
    look: "neat",
    prop: "blueprint",
  },
  {
    id: "equipment",
    shirt: "진광",
    face: "김",
    name: "김진광 전문원",
    field: "설비",
    role: "설비 / 전체 일정 총괄",
    task: "전체 일정 총괄 및 사전 협의",
    status: "진행",
    sent: 0,
    color: "#137b73",
    desk: "일정 조율",
    motion: "walking",
    look: "parted",
    prop: "schedule",
  },
  {
    id: "electric",
    shirt: "병철",
    face: "유",
    name: "유병철 전문원",
    field: "전기",
    role: "전기 / 전원 및 전기설비 검토",
    task: "전원 위치 및 전기설비 요청 접수",
    status: "접수",
    sent: 0,
    color: "#b16a22",
    desk: "전기 확인",
    motion: "checking",
    look: "round",
    prop: "plug",
  },
];

const agentMap = document.querySelector("#agentMap");
const detailInitials = document.querySelector("#detailInitials");
const detailName = document.querySelector("#detailName");
const detailRole = document.querySelector("#detailRole");
const detailField = document.querySelector("#detailField");
const detailTask = document.querySelector("#detailTask");
const detailOpen = document.querySelector("#detailOpen");
const requestForm = document.querySelector("#requestForm");
const requestText = document.querySelector("#requestText");
const requestType = document.querySelector("#requestType");
const requestPhase = document.querySelector("#requestPhase");
const requestList = document.querySelector("#requestList");
const myRequestCount = document.querySelector("#myRequestCount");
const deliveryNotice = document.querySelector("#deliveryNotice");

let selectedAgent = agents[1];
let questions = [
  {
    agent: "조민수 전문원",
    field: "건축",
    type: "요청",
    phase: "2단계",
    text: "김우중 선임 L3 이전 관련 사무공간 배치 검토 요청",
    status: "전달됨",
  },
];

function createCharacter(agent) {
  const character = document.createElement("span");
  character.className = `mini-character ${agent.motion} look-${agent.look}`;
  character.setAttribute("aria-hidden", "true");

  character.innerHTML = `
    <span class="mini-shadow"></span>
    <span class="mini-head">
      <span class="mini-hair"></span>
      <span class="mini-face-mark">${agent.face}</span>
      <span class="mini-eye left"></span>
      <span class="mini-eye right"></span>
      <span class="mini-cheek left"></span>
      <span class="mini-cheek right"></span>
      <span class="mini-mouth"></span>
    </span>
    <span class="mini-arm left"></span>
    <span class="mini-arm right"></span>
    <span class="mini-body" style="background: ${agent.color}">
      <span class="mini-collar"></span>
      <strong>${agent.shirt}</strong>
    </span>
    <span class="mini-prop ${agent.prop}"></span>
    <span class="mini-legs"><i></i><i></i></span>
  `;

  return character;
}

function renderAgents() {
  agentMap.innerHTML = "";

  agents.forEach((agent) => {
    const card = document.createElement("button");
    const name = document.createElement("strong");
    const role = document.createElement("span");
    const desk = document.createElement("em");
    const status = document.createElement("small");

    card.className = `manager-agent ${agent.id === selectedAgent.id ? "selected" : ""}`;
    card.type = "button";
    card.dataset.agentId = agent.id;
    card.setAttribute("aria-label", `${agent.name} 선택`);

    name.className = "manager-name";
    name.textContent = agent.name;
    role.className = "manager-role";
    role.textContent = agent.role;
    desk.textContent = agent.desk;
    status.textContent = agent.status;

    card.append(createCharacter(agent), status, name, role, desk);
    card.addEventListener("click", () => {
      selectedAgent = agent;
      deliveryNotice.textContent = "";
      renderAgents();
      renderDetail();
      requestText.focus();
    });

    agentMap.appendChild(card);
  });
}

function renderDetail() {
  detailInitials.textContent = selectedAgent.shirt;
  detailInitials.style.background = selectedAgent.color;
  detailName.textContent = selectedAgent.name;
  detailRole.textContent = selectedAgent.role;
  detailField.textContent = selectedAgent.field;
  detailTask.textContent = selectedAgent.task;
  detailOpen.textContent = `${selectedAgent.sent}건`;
}

function renderQuestions() {
  requestList.innerHTML = "";
  myRequestCount.textContent = questions.length;

  questions.forEach((question) => {
    const item = document.createElement("li");
    const body = document.createElement("div");
    const meta = document.createElement("span");
    const text = document.createElement("p");
    const owner = document.createElement("strong");

    meta.textContent = `${question.phase} / ${question.type} / ${question.agent}`;
    text.textContent = question.text;
    owner.textContent = question.field;

    body.append(meta, text);
    item.append(body, owner);
    requestList.appendChild(item);
  });
}

requestForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = requestText.value.trim();
  if (!text) {
    requestText.focus();
    return;
  }

  questions = [
    {
      agent: selectedAgent.name,
      field: selectedAgent.field,
      type: requestType.value,
      phase: requestPhase.value,
      text,
      status: "전달됨",
    },
    ...questions,
  ];

  selectedAgent.sent += 1;
  requestText.value = "";
  deliveryNotice.textContent = `${selectedAgent.name}에게 ${requestType.value}이 전달되었습니다.`;

  renderDetail();
  renderQuestions();
});

renderAgents();
renderDetail();
renderQuestions();

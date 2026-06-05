const agents = [
  {
    id: "architecture",
    shirt: "민수",
    initials: "조",
    name: "조민수 전문원",
    field: "건축",
    role: "건축 / 사무공간 배치 검토",
    status: "협의 중",
    statusType: "review",
    task: "L3 사무공간 배치 검토 지원",
    sent: 0,
    color: "#3875d7",
  },
  {
    id: "equipment",
    shirt: "진광",
    initials: "김",
    name: "김진광 전문원",
    field: "설비",
    role: "설비 / 전체 일정 총괄",
    status: "진행 중",
    statusType: "working",
    task: "전체 일정 총괄 및 사전 협의",
    sent: 0,
    color: "#1d7f76",
  },
  {
    id: "electric",
    shirt: "병철",
    initials: "유",
    name: "유병철 전문원",
    field: "전기",
    role: "전기 / 전원 및 전기설비 검토",
    status: "접수 가능",
    statusType: "available",
    task: "부서별 전기 관련 요청 접수",
    sent: 0,
    color: "#b7791f",
  },
];

const moveStages = [
  {
    title: "1단계",
    detail: "청정수소연구단 L5 이동",
    state: "active",
  },
  {
    title: "2단계",
    detail: "융합정책팀 L3 3521 이동",
    state: "",
  },
  {
    title: "3단계",
    detail: "AIX전략실 / 국제사업기획팀",
    state: "",
  },
];

const statusLabels = {
  available: "접수",
  working: "진행",
  review: "협의",
};

const statusColors = {
  available: "#2f8f62",
  working: "#3875d7",
  review: "#b7791f",
};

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
const requestList = document.querySelector("#requestList");
const stageTrack = document.querySelector("#stageTrack");
const myRequestCount = document.querySelector("#myRequestCount");
const deliveryNotice = document.querySelector("#deliveryNotice");

let selectedAgent = agents[1];
let questions = [
  {
    agent: "조민수 전문원",
    field: "건축",
    type: "요청",
    text: "김우중 선임 L3 이전 관련 사무공간 배치 검토 요청",
    status: "전달됨",
  },
];

function renderStages() {
  stageTrack.innerHTML = "";

  moveStages.forEach((stage) => {
    const item = document.createElement("li");
    const title = document.createElement("span");
    const detail = document.createElement("small");

    item.className = stage.state;
    title.textContent = stage.title;
    detail.textContent = stage.detail;

    item.append(title, detail);
    stageTrack.appendChild(item);
  });
}

function renderAgents() {
  agentMap.innerHTML = "";

  agents.forEach((agent) => {
    const card = document.createElement("button");
    card.className = `agent-card ${agent.id === selectedAgent.id ? "selected" : ""}`;
    card.type = "button";
    card.dataset.agentId = agent.id;
    card.setAttribute("aria-label", `${agent.name} 선택`);

    card.innerHTML = `
      <div class="character" aria-hidden="true">
        <div class="character-head">
          <span>${agent.initials}</span>
        </div>
        <div class="character-body" style="background: ${agent.color}">
          <span>${agent.shirt}</span>
        </div>
        <div class="character-legs">
          <i></i>
          <i></i>
        </div>
      </div>
      <div class="agent-copy">
        <span class="status-pill" style="background: ${statusColors[agent.statusType]}">${statusLabels[agent.statusType]}</span>
        <h4>${agent.name}</h4>
        <p>${agent.role}</p>
      </div>
    `;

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
    const content = document.createElement("span");
    const owner = document.createElement("strong");

    content.textContent = `[${question.type}] ${question.text}`;
    owner.textContent = question.field;

    item.append(content, owner);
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

renderStages();
renderAgents();
renderDetail();
renderQuestions();

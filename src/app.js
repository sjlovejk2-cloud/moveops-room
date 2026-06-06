const agents = [
  {
    id: "architecture",
    shirt: "민수",
    face: "조",
    name: "조민수 전문원",
    field: "건축",
    mention: "@조민수",
    role: "건축 / 사무공간 배치 검토",
    task: "L3 사무공간 배치 검토 지원",
    status: "협의",
    sent: 0,
    color: "#3b73d9",
    desk: "도면 검토",
    motion: "typing",
    look: "neat",
    prop: "blueprint",
    seat: "lower-left",
    route: "route-architecture",
    sceneTask: "L3 3521 배치 도면 검토",
    scenePlace: "건축 데스크",
  },
  {
    id: "equipment",
    shirt: "진광",
    face: "김",
    name: "김진광 전문원",
    field: "설비",
    mention: "@김진광",
    role: "설비 / 전체 일정 총괄",
    task: "전체 일정 총괄 및 사전 협의",
    status: "진행",
    sent: 0,
    color: "#137b73",
    desk: "일정 조율",
    motion: "walking",
    look: "parted",
    prop: "schedule",
    seat: "pm-seat",
    route: "route-pm",
    sceneTask: "일정 조율 · Dooray 알림 확인",
    scenePlace: "PM 허브",
  },
  {
    id: "electric",
    shirt: "병철",
    face: "유",
    name: "유병철 전문원",
    field: "전기",
    mention: "@유병철",
    role: "전기 / 전원 및 전기설비 검토",
    task: "전원 위치 및 전기설비 요청 접수",
    status: "접수",
    sent: 0,
    color: "#b16a22",
    desk: "전기 확인",
    motion: "checking",
    look: "round",
    prop: "plug",
    seat: "lower-right",
    route: "route-electric",
    sceneTask: "전원 위치 및 설비 체크",
    scenePlace: "전기 QA",
  },
];

const desks = [
  {
    className: "pm-desk",
    title: "PM 자리",
    detail: "전체 일정 총괄",
  },
  {
    className: "desk-left",
    title: "건축 검토석",
    detail: "도면 / 배치",
  },
  {
    className: "desk-right",
    title: "전기 확인석",
    detail: "전원 / 설비",
  },
  {
    className: "meeting-table",
    title: "마주보는 협의 테이블",
    detail: "부서 협의",
  },
];

const officeZones = [
  {
    className: "zone-pm",
    title: "PM Hub",
    detail: "일정 · 승인 · Dooray",
  },
  {
    className: "zone-architecture",
    title: "Architecture",
    detail: "도면 · 좌석 배치",
  },
  {
    className: "zone-electric",
    title: "Electric QA",
    detail: "전원 · 설비 확인",
  },
  {
    className: "zone-meeting",
    title: "Standup",
    detail: "부서 협의",
  },
];

const agentMap = document.querySelector("#agentMap");
const detailInitials = document.querySelector("#detailInitials");
const detailName = document.querySelector("#detailName");
const detailRole = document.querySelector("#detailRole");
const detailField = document.querySelector("#detailField");
const detailMention = document.querySelector("#detailMention");
const detailTask = document.querySelector("#detailTask");
const detailOpen = document.querySelector("#detailOpen");
const requestForm = document.querySelector("#requestForm");
const requestText = document.querySelector("#requestText");
const requestType = document.querySelector("#requestType");
const requestPhase = document.querySelector("#requestPhase");
const requestList = document.querySelector("#requestList");
const myRequestCount = document.querySelector("#myRequestCount");
const deliveryNotice = document.querySelector("#deliveryNotice");
const doorayPreview = document.querySelector("#doorayPreview");

let selectedAgent = agents[1];
let questions = [
  {
    agent: "조민수 전문원",
    field: "건축",
    mention: "@조민수",
    type: "요청",
    phase: "2단계",
    text: "김우중 선임 L3 이전 관련 사무공간 배치 검토 요청",
    status: "전달됨",
  },
];

function createCharacter(agent) {
  const character = document.createElement("span");
  character.className = `office-agent-model ${agent.motion} model-${agent.look}`;
  character.style.setProperty("--agent-color", agent.color);
  character.setAttribute("aria-hidden", "true");

  character.innerHTML = `
    <span class="agent-scale-shell">
      <span class="agent-ground-shadow"></span>
      <span class="agent-status-ring"></span>
      <span class="agent-name-flag">${agent.shirt}</span>
      <span class="agent-model-body">
        <span class="agent-backpack"></span>
        <span class="agent-ear left"></span>
        <span class="agent-ear right"></span>
        <span class="agent-head">
          <span class="agent-hair"></span>
          <span class="agent-face-screen">
            <span class="agent-eye left"></span>
            <span class="agent-eye right"></span>
            <span class="agent-mouth"></span>
          </span>
        </span>
        <span class="agent-neck"></span>
        <span class="agent-arm left"></span>
        <span class="agent-arm right"></span>
        <span class="agent-torso">
          <span class="agent-collar"></span>
          <strong>${agent.shirt}</strong>
          <span class="agent-initial">${agent.face}</span>
        </span>
        <span class="agent-tool ${agent.prop}"></span>
        <span class="agent-leg left"></span>
        <span class="agent-leg right"></span>
      </span>
    </span>
  `;

  return character;
}

function getAgentQuestionCount(agent) {
  return questions.filter((question) => question.agent === agent.name).length + agent.sent;
}

function createDeskLayer() {
  const layer = document.createElement("div");
  layer.className = "desk-layer";
  layer.setAttribute("aria-hidden", "true");

  const backWall = document.createElement("span");
  backWall.className = "office-back-wall";
  layer.appendChild(backWall);

  officeZones.forEach((zone) => {
    const item = document.createElement("span");
    const title = document.createElement("strong");
    const detail = document.createElement("small");

    item.className = `office-zone ${zone.className}`;
    title.textContent = zone.title;
    detail.textContent = zone.detail;
    item.append(title, detail);
    layer.appendChild(item);
  });

  desks.forEach((desk) => {
    const item = document.createElement("span");
    const title = document.createElement("strong");
    const detail = document.createElement("small");

    item.className = `office-desk ${desk.className}`;
    title.textContent = desk.title;
    detail.textContent = desk.detail;
    item.append(title, detail);
    layer.appendChild(item);
  });

  const aura = document.createElement("span");
  aura.className = "discussion-aura";
  aura.innerHTML = "<i></i><i></i><i></i>";
  layer.appendChild(aura);

  const routeLayer = document.createElement("span");
  routeLayer.className = "office-route-layer";
  routeLayer.innerHTML = `
    <i class="office-route route-line-pm"></i>
    <i class="office-route route-line-architecture"></i>
    <i class="office-route route-line-electric"></i>
  `;
  layer.appendChild(routeLayer);

  const activityFeed = document.createElement("aside");
  activityFeed.className = "office-activity-feed";
  activityFeed.innerHTML = `
    <strong>Live agent feed</strong>
    ${agents
      .map(
        (agent) => `
          <span>
            <b style="background: ${agent.color}"></b>
            ${agent.shirt} · ${agent.sceneTask}
          </span>
        `,
      )
      .join("")}
  `;
  layer.appendChild(activityFeed);

  return layer;
}

function renderAgents() {
  agentMap.innerHTML = "";
  agentMap.appendChild(createDeskLayer());

  agents.forEach((agent) => {
    const card = document.createElement("button");
    const name = document.createElement("strong");
    const role = document.createElement("span");
    const desk = document.createElement("em");
    const status = document.createElement("small");
    const bubble = document.createElement("b");
    const pendingCount = getAgentQuestionCount(agent);
    const isPm = agent.id === "equipment";
    const isBusy = pendingCount > 0;

    card.className = [
      "manager-agent",
      agent.seat,
      agent.route,
      isPm ? "is-pm" : "",
      isBusy ? "busy" : "roaming",
      agent.id === selectedAgent.id ? "selected" : "",
    ].filter(Boolean).join(" ");
    card.type = "button";
    card.dataset.agentId = agent.id;
    card.setAttribute("aria-label", `${agent.name} 선택 · ${agent.scenePlace} · ${agent.sceneTask}`);

    name.className = "manager-name";
    name.textContent = agent.name;
    role.className = "manager-role";
    role.textContent = agent.role;
    desk.textContent = `${agent.scenePlace} · ${agent.desk}`;
    status.textContent = isBusy ? `${pendingCount}건 처리중` : agent.status;
    bubble.className = "work-bubble";
    bubble.textContent = "Working";

    card.append(bubble, createCharacter(agent), status, name, role, desk);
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
  const pendingCount = getAgentQuestionCount(selectedAgent);

  detailInitials.textContent = selectedAgent.shirt;
  detailInitials.style.background = selectedAgent.color;
  detailName.textContent = selectedAgent.name;
  detailRole.textContent = selectedAgent.role;
  detailField.textContent = selectedAgent.field;
  detailMention.textContent = selectedAgent.mention;
  detailTask.textContent = pendingCount > 0 ? `${selectedAgent.task} / Working` : selectedAgent.task;
  detailOpen.textContent = `${pendingCount}건`;
  renderDoorayPreview();
}

function getDoorayText(agent, text) {
  return `${agent.mention} (${text || "요청사항"})`;
}

function renderDoorayPreview() {
  doorayPreview.textContent = getDoorayText(selectedAgent, requestText.value.trim());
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

    meta.textContent = `${question.phase} / ${question.type} / ${question.agent} / ${question.status}`;
    text.textContent = question.text;
    owner.textContent = question.field;

    body.append(meta, text);
    item.append(body, owner);
    requestList.appendChild(item);
  });
}

async function sendDoorayNotification(question) {
  if (window.location.protocol === "file:") {
    return { ok: true, delivered: false, reason: "static-file" };
  }

  const response = await fetch("/api/requests", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(question),
  });

  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || "Dooray notification failed");
  }

  return result;
}

requestText.addEventListener("input", renderDoorayPreview);

requestForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = requestText.value.trim();
  if (!text) {
    requestText.focus();
    return;
  }

  const question = {
    agent: selectedAgent.name,
    field: selectedAgent.field,
    mention: selectedAgent.mention,
    type: requestType.value,
    phase: requestPhase.value,
    text,
    status: "알림 전송중",
  };

  questions = [
    question,
    ...questions,
  ];

  requestText.value = "";
  deliveryNotice.textContent = `${selectedAgent.name}에게 접수되었습니다. Dooray 알림 전송 중입니다.`;

  renderAgents();
  renderDetail();
  renderQuestions();

  try {
    const result = await sendDoorayNotification(question);
    question.status = result.delivered ? "Dooray 알림" : "화면 저장";
    deliveryNotice.textContent = result.delivered
      ? `${question.mention} 알림이 전송되었습니다.`
      : "요청은 접수되었습니다. Dooray webhook 설정 후 알림이 전송됩니다.";
  } catch (error) {
    question.status = "알림 실패";
    deliveryNotice.textContent = "요청은 접수되었지만 Dooray 알림 전송에 실패했습니다.";
  }

  renderAgents();
  renderDetail();
  renderQuestions();
});

renderAgents();
renderDetail();
renderQuestions();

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
    title: "PM 허브",
    detail: "일정 · 승인 · Dooray",
  },
  {
    className: "zone-architecture",
    title: "건축 검토",
    detail: "도면 · 좌석 배치",
  },
  {
    className: "zone-electric",
    title: "전기 확인",
    detail: "전원 · 설비 확인",
  },
  {
    className: "zone-meeting",
    title: "협의 테이블",
    detail: "부서 협의",
  },
];

const phases = [
  {
    id: "1단계",
    label: "1단계",
    title: "L5 이동",
    detail: "청정수소연구단 이관영 박사님 이동",
    status: "진행 준비",
  },
  {
    id: "2단계",
    label: "2단계",
    title: "L3 3521",
    detail: "융합정책팀 이동 및 사무공간 배치 검토",
    status: "결정 필요",
  },
  {
    id: "3단계",
    label: "3단계",
    title: "AIX / 국제사업",
    detail: "AIX전략실 및 국제사업기획팀 이동",
    status: "대기",
  },
];

const requestTemplates = [
  {
    label: "좌석배치 확인",
    text: "L3 3521 좌석배치 확정 전 검토가 필요합니다.",
  },
  {
    label: "전원 위치 확인",
    text: "이전 좌석 기준 전원 위치와 추가 멀티탭 필요 여부 확인 부탁드립니다.",
  },
  {
    label: "이사업체 일정 등록",
    text: "부서 이사업체 선정 일정과 실제 이동 가능 일자를 반영해 주세요.",
  },
  {
    label: "결정 필요",
    text: "다음 단계 진행을 위해 확정이 필요한 항목이 있습니다.",
  },
];

const agentMap = document.querySelector("#agentMap");
const statusStrip = document.querySelector("#statusStrip");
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
const templateRow = document.querySelector("#templateRow");
const smartRoute = document.querySelector("#smartRoute");
const requestList = document.querySelector("#requestList");
const myRequestCount = document.querySelector("#myRequestCount");
const deliveryNotice = document.querySelector("#deliveryNotice");
const doorayPreview = document.querySelector("#doorayPreview");
const riskBoard = document.querySelector("#riskBoard");

let selectedAgent = agents[1];
const defaultQuestions = [
  {
    id: "seed-architecture-layout",
    ownerId: "architecture",
    agent: "조민수 전문원",
    field: "건축",
    mention: "@조민수",
    type: "요청",
    phase: "2단계",
    text: "김우중 선임 L3 이전 관련 사무공간 배치 검토 요청",
    status: "전달됨",
    createdAt: "06.06 09:30",
    decisionNeeded: true,
    blocked: false,
    risk: "주의",
    impact: "좌석배치 확정이 늦어지면 2단계 L3 이동 일정과 3단계 시작 조건이 같이 밀릴 수 있습니다.",
  },
];

let questions = loadQuestions();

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

function loadQuestions() {
  try {
    const saved = window.localStorage.getItem("moveops.questions.v1");
    if (!saved) {
      return defaultQuestions.map((question) => ({ ...question }));
    }

    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) {
      return defaultQuestions.map((question) => ({ ...question }));
    }

    return parsed.map((question) => getQuestionMeta({
      ...question,
      status: question.status === "알림 전송중" ? "화면 저장" : question.status,
    }));
  } catch (error) {
    return defaultQuestions.map((question) => ({ ...question }));
  }
}

function persistQuestions() {
  try {
    window.localStorage.setItem("moveops.questions.v1", JSON.stringify(questions));
  } catch (error) {
    return;
  }
}

function getNowLabel() {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  const hour = String(now.getHours()).padStart(2, "0");
  const minute = String(now.getMinutes()).padStart(2, "0");
  return `${month}.${day} ${hour}:${minute}`;
}

function includesAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function classifyRequest(text, options = {}) {
  const normalized = text.replace(/\s+/g, " ").trim();
  const fallbackAgent = options.agent || selectedAgent;
  const fallbackPhase = options.phase || requestPhase.value;
  const fallbackType = options.type || requestType.value;
  let ownerId = fallbackAgent.id;

  if (includesAny(normalized, ["전기", "전원", "콘센트", "멀티탭", "랜", "통신", "배선"])) {
    ownerId = "electric";
  } else if (includesAny(normalized, ["좌석", "자리", "배치", "도면", "공간", "L3", "3521", "김우중"])) {
    ownerId = "architecture";
  } else if (includesAny(normalized, ["일정", "이사업체", "협의", "설비", "L5", "총괄", "이동일"])) {
    ownerId = "equipment";
  }

  let phase = fallbackPhase;
  if (includesAny(normalized, ["L5", "청정수소", "1단계"])) {
    phase = "1단계";
  } else if (includesAny(normalized, ["L3", "3521", "김우중", "융합정책", "2단계"])) {
    phase = "2단계";
  } else if (includesAny(normalized, ["AIX", "국제사업", "3단계"])) {
    phase = "3단계";
  }

  let type = fallbackType;
  if (normalized.endsWith("?") || includesAny(normalized, ["문의", "궁금", "가능한가", "확인"])) {
    type = "질문";
  }
  if (includesAny(normalized, ["요청", "필요", "부탁"])) {
    type = "요청";
  }
  if (includesAny(normalized, ["협조", "이사업체", "일정 반영"])) {
    type = "협조사항";
  }

  const decisionNeeded = includesAny(normalized, ["결정", "확정", "승인", "선정", "검토", "배치"]);
  const blocked = includesAny(normalized, ["막힘", "지연", "불가", "미정", "대기", "없음", "부족"]);
  const risk = blocked ? "높음" : decisionNeeded ? "주의" : "보통";
  const agent = agents.find((item) => item.id === ownerId) || fallbackAgent;
  const impact = getImpactMessage({ phase, ownerId, blocked, decisionNeeded });
  const reason = `${agent.field} 키워드와 ${phase} 단서를 기준으로 분류`;

  return {
    agent,
    ownerId,
    phase,
    type,
    decisionNeeded,
    blocked,
    risk,
    impact,
    reason,
  };
}

function getImpactMessage({ phase, ownerId, blocked, decisionNeeded }) {
  if (blocked) {
    return `${phase} 항목이 막히면 이후 부서 협의와 실제 이동 일정이 같이 지연될 수 있습니다.`;
  }
  if (ownerId === "electric") {
    return "전원 위치 확인이 늦어지면 좌석 확정 후 추가 공사가 발생할 수 있습니다.";
  }
  if (ownerId === "architecture") {
    return "좌석배치 확정이 늦어지면 이전 순서와 부서별 협의 일정이 같이 흔들릴 수 있습니다.";
  }
  if (decisionNeeded) {
    return "결정 항목이 닫히지 않으면 Dooray 안내 이후에도 담당자 확인이 반복될 수 있습니다.";
  }
  return "담당자 확인 후 다음 단계 일정에 반영하면 됩니다.";
}

function getQuestionMeta(question) {
  const fallbackAgent = agents.find((agent) => agent.id === question.ownerId)
    || agents.find((agent) => agent.name === question.agent)
    || selectedAgent;
  const classification = classifyRequest(question.text || "", {
    agent: fallbackAgent,
    phase: question.phase,
    type: question.type,
  });

  return {
    ...question,
    id: question.id || `request-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    ownerId: question.ownerId || classification.ownerId,
    agent: question.agent || classification.agent.name,
    field: question.field || classification.agent.field,
    mention: question.mention || classification.agent.mention,
    type: question.type || classification.type,
    phase: question.phase || classification.phase,
    status: question.status || "전달됨",
    createdAt: question.createdAt || getNowLabel(),
    decisionNeeded: question.decisionNeeded ?? classification.decisionNeeded,
    blocked: question.blocked ?? classification.blocked,
    risk: question.risk || classification.risk,
    impact: question.impact || classification.impact,
  };
}

function getAgentQuestionCount(agent) {
  return questions
    .map(getQuestionMeta)
    .filter((question) => question.ownerId === agent.id && question.status !== "결정 완료").length + agent.sent;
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

  return layer;
}

function getActiveQuestions() {
  return questions
    .map(getQuestionMeta)
    .filter((question) => question.status !== "결정 완료");
}

function getDashboardStats() {
  const activeQuestions = getActiveQuestions();
  return {
    active: activeQuestions.length,
    decision: activeQuestions.filter((question) => question.decisionNeeded).length,
    blocked: activeQuestions.filter((question) => question.blocked || question.status === "막힘").length,
    dooray: questions.filter((question) => question.status === "Dooray 알림").length,
  };
}

function renderStatusStrip() {
  const stats = getDashboardStats();
  const activeQuestions = getActiveQuestions();
  statusStrip.innerHTML = "";

  const summary = document.createElement("article");
  summary.className = `phase-card command-card ${stats.blocked > 0 ? "urgent" : "active"}`;
  summary.innerHTML = `
    <span>PM 레이더</span>
    <strong>${stats.decision} 결정 · ${stats.blocked} 막힘</strong>
    <p>${stats.active}건 처리중 / Dooray 알림 ${stats.dooray}건</p>
  `;
  statusStrip.appendChild(summary);

  phases.forEach((phase) => {
    const phaseQuestions = activeQuestions.filter((question) => question.phase === phase.id);
    const blockedCount = phaseQuestions.filter((question) => question.blocked || question.status === "막힘").length;
    const decisionCount = phaseQuestions.filter((question) => question.decisionNeeded).length;
    const card = document.createElement("article");
    card.className = [
      "phase-card",
      phase.id === "2단계" ? "active" : "",
      blockedCount > 0 ? "urgent" : "",
    ].filter(Boolean).join(" ");
    card.innerHTML = `
      <span>${phase.label} · ${phase.status}</span>
      <strong>${phase.title}</strong>
      <p>${phase.detail}</p>
      <div class="phase-metrics">
        <b>${phaseQuestions.length} 처리중</b>
        <b>${decisionCount} 결정</b>
        <b>${blockedCount} 막힘</b>
      </div>
    `;
    statusStrip.appendChild(card);
  });
}

function renderTemplates() {
  templateRow.innerHTML = "";
  requestTemplates.forEach((template) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = template.label;
    button.addEventListener("click", () => {
      requestText.value = template.text;
      renderDoorayPreview();
      renderSmartRoute();
      requestText.focus();
    });
    templateRow.appendChild(button);
  });
}

function renderSmartRoute() {
  smartRoute.innerHTML = "";
  const text = requestText.value.trim();
  if (!text) {
    const empty = document.createElement("p");
    empty.textContent = "문장을 입력하면 담당자, 단계, 위험도를 자동으로 제안합니다.";
    smartRoute.appendChild(empty);
    return;
  }

  const classification = classifyRequest(text);
  const summary = document.createElement("div");
  const copy = document.createElement("p");
  const applyButton = document.createElement("button");

  summary.className = `smart-route-card risk-${classification.risk}`;
  copy.innerHTML = `
    <strong>${classification.agent.shirt} · ${classification.phase} · ${classification.type}</strong>
    <span>${classification.risk} / ${classification.reason}</span>
  `;
  applyButton.type = "button";
  applyButton.textContent = "분류 적용";
  applyButton.addEventListener("click", () => {
    selectedAgent = classification.agent;
    requestPhase.value = classification.phase;
    requestType.value = classification.type;
    renderAll();
    renderDoorayPreview();
    renderSmartRoute();
  });

  summary.append(copy, applyButton);
  smartRoute.appendChild(summary);
}

function renderRiskBoard() {
  const rankedQuestions = getActiveQuestions()
    .filter((question) => question.decisionNeeded || question.blocked || question.status === "막힘")
    .sort((a, b) => getRiskRank(b) - getRiskRank(a))
    .slice(0, 5);

  riskBoard.innerHTML = "";
  if (rankedQuestions.length === 0) {
    const empty = document.createElement("p");
    empty.className = "empty-state";
    empty.textContent = "현재 결정 대기나 막힌 항목이 없습니다.";
    riskBoard.appendChild(empty);
    return;
  }

  rankedQuestions.forEach((question) => {
    const item = document.createElement("article");
    const body = document.createElement("div");
    const meta = document.createElement("span");
    const title = document.createElement("strong");
    const impact = document.createElement("p");
    const risk = document.createElement("b");

    item.className = `risk-item risk-${question.risk}`;
    meta.textContent = `${question.phase} / ${question.field} / ${question.status}`;
    title.textContent = question.text;
    impact.textContent = question.impact;
    risk.textContent = question.risk;
    body.append(meta, title, impact);
    item.append(body, risk);
    riskBoard.appendChild(item);
  });
}

function getRiskRank(question) {
  if (question.blocked || question.status === "막힘" || question.risk === "높음") {
    return 3;
  }
  if (question.decisionNeeded || question.risk === "주의") {
    return 2;
  }
  return 1;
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
      renderAll();
      renderSmartRoute();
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
  const text = requestText.value.trim();
  const previewAgent = text ? classifyRequest(text).agent : selectedAgent;
  doorayPreview.textContent = getDoorayText(previewAgent, text);
}

function renderAll() {
  renderStatusStrip();
  renderAgents();
  renderDetail();
  renderRiskBoard();
  renderQuestions();
}

function renderQuestions() {
  requestList.innerHTML = "";
  myRequestCount.textContent = questions.length;

  questions = questions.map(getQuestionMeta);

  questions.forEach((question) => {
    const item = document.createElement("li");
    const body = document.createElement("div");
    const meta = document.createElement("span");
    const text = document.createElement("p");
    const owner = document.createElement("strong");
    const actions = document.createElement("div");

    meta.textContent = `${question.createdAt} / ${question.phase} / ${question.type} / ${question.agent} / ${question.status}`;
    text.textContent = question.text;
    owner.textContent = question.risk;
    actions.className = "queue-actions";

    [
      ["담당자 확인", "담당자 확인"],
      ["막힘", "막힘"],
      ["결정 완료", "결정 완료"],
    ].forEach(([label, status]) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = label;
      button.disabled = question.status === status;
      button.addEventListener("click", () => updateQuestionStatus(question.id, status));
      actions.appendChild(button);
    });

    body.append(meta, text);
    item.append(body, owner, actions);
    requestList.appendChild(item);
  });
}

function updateQuestionStatus(id, status) {
  questions = questions.map((question) => {
    if (question.id !== id) {
      return question;
    }

    return {
      ...question,
      status,
      blocked: status === "막힘" ? true : question.blocked,
      risk: status === "막힘" ? "높음" : question.risk,
    };
  });
  persistQuestions();
  renderAll();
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

requestText.addEventListener("input", () => {
  renderDoorayPreview();
  renderSmartRoute();
});

requestForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const text = requestText.value.trim();
  if (!text) {
    requestText.focus();
    return;
  }

  const classification = classifyRequest(text);
  selectedAgent = classification.agent;

  const question = {
    id: `request-${Date.now()}`,
    ownerId: classification.ownerId,
    agent: classification.agent.name,
    field: classification.agent.field,
    mention: classification.agent.mention,
    type: classification.type,
    phase: classification.phase,
    text,
    status: "알림 전송중",
    createdAt: getNowLabel(),
    decisionNeeded: classification.decisionNeeded,
    blocked: classification.blocked,
    risk: classification.risk,
    impact: classification.impact,
  };

  questions = [
    question,
    ...questions,
  ];

  requestText.value = "";
  requestPhase.value = classification.phase;
  requestType.value = classification.type;
  deliveryNotice.textContent = `${classification.agent.name}에게 접수되었습니다. Dooray 알림 전송 중입니다.`;
  persistQuestions();

  renderAll();
  renderSmartRoute();

  try {
    const result = await sendDoorayNotification(question);
    const nextStatus = result.delivered ? "Dooray 알림" : "화면 저장";
    questions = questions.map((item) => (
      item.id === question.id ? { ...item, status: nextStatus } : item
    ));
    deliveryNotice.textContent = result.delivered
      ? `${question.mention} 알림이 전송되었습니다.`
      : "요청은 접수되었습니다. Dooray webhook 설정 후 알림이 전송됩니다.";
  } catch (error) {
    questions = questions.map((item) => (
      item.id === question.id ? { ...item, status: "알림 실패" } : item
    ));
    deliveryNotice.textContent = "요청은 접수되었지만 Dooray 알림 전송에 실패했습니다.";
  }

  persistQuestions();
  renderAll();
  renderSmartRoute();
});

renderTemplates();
renderAll();
renderSmartRoute();

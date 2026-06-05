const agents = [
  {
    id: "pm",
    initials: "PM",
    name: "총괄 PM",
    role: "전체 일정, 병목, 승인 관리",
    status: "확인 필요",
    statusType: "review",
    task: "이번 주 결정 항목 정리",
    open: 6,
    color: "#1d7f76",
  },
  {
    id: "space",
    initials: "SP",
    name: "공간기획",
    role: "좌석 배치, 회의실, 공용공간",
    status: "진행 중",
    statusType: "working",
    task: "팀별 좌석 요구사항 병합",
    open: 14,
    color: "#3875d7",
  },
  {
    id: "interior",
    initials: "IN",
    name: "인테리어",
    role: "시공, 가구, 조명, 마감",
    status: "진행 중",
    statusType: "working",
    task: "라운지 가구 견적 비교",
    open: 9,
    color: "#7657bd",
  },
  {
    id: "it",
    initials: "IT",
    name: "IT 네트워크",
    role: "인터넷, 보안, 회의실 장비",
    status: "막힘",
    statusType: "blocked",
    task: "회의실 장비 스펙 확정 대기",
    open: 11,
    color: "#c74444",
  },
  {
    id: "purchase",
    initials: "PO",
    name: "구매/계약",
    role: "예산, 업체, 계약, 발주",
    status: "확인 필요",
    statusType: "review",
    task: "의자 예산 초과분 검토",
    open: 8,
    color: "#b7791f",
  },
  {
    id: "people",
    initials: "HR",
    name: "HR 커뮤니케이션",
    role: "임직원 안내, FAQ, 입주 공지",
    status: "여유 있음",
    statusType: "available",
    task: "입주 안내 초안 작성",
    open: 4,
    color: "#2f8f62",
  },
];

const statusLabels = {
  available: "여유",
  working: "진행",
  review: "확인",
  blocked: "막힘",
};

const statusColors = {
  available: "#2f8f62",
  working: "#3875d7",
  review: "#b7791f",
  blocked: "#c74444",
};

const requestStages = ["접수", "담당자 확인", "조율/검토", "결정/완료"];

const agentMap = document.querySelector("#agentMap");
const detailInitials = document.querySelector("#detailInitials");
const detailName = document.querySelector("#detailName");
const detailRole = document.querySelector("#detailRole");
const detailStatus = document.querySelector("#detailStatus");
const detailTask = document.querySelector("#detailTask");
const detailOpen = document.querySelector("#detailOpen");
const requestForm = document.querySelector("#requestForm");
const requestText = document.querySelector("#requestText");
const priority = document.querySelector("#priority");
const requestList = document.querySelector("#requestList");
const requesterHeadline = document.querySelector("#requesterHeadline");
const requesterSubline = document.querySelector("#requesterSubline");
const stageTrack = document.querySelector("#stageTrack");
const myRequestCount = document.querySelector("#myRequestCount");
const inReviewCount = document.querySelector("#inReviewCount");
const waitingCount = document.querySelector("#waitingCount");

let selectedAgent = agents[0];
let requests = [
  {
    agent: "공간기획",
    text: "마케팅팀 근처에 6인 회의실 필요",
    priority: "높음",
    stage: 2,
    status: "공간기획 담당자가 좌석 배치안을 조율 중입니다.",
    updatedAt: "오늘 10:40",
  },
  {
    agent: "IT 네트워크",
    text: "화상회의 장비 표준안 확인 요청",
    priority: "보통",
    stage: 1,
    status: "IT 담당자 확인을 기다리고 있습니다.",
    updatedAt: "어제 16:20",
  },
];

function renderAgents() {
  agentMap.innerHTML = "";

  agents.forEach((agent) => {
    const card = document.createElement("button");
    card.className = `agent-card ${agent.id === selectedAgent.id ? "selected" : ""}`;
    card.type = "button";
    card.dataset.agentId = agent.id;
    card.setAttribute("aria-label", `${agent.name} 선택`);

    card.innerHTML = `
      <div class="agent-top">
        <div class="avatar" style="background: ${agent.color}">${agent.initials}</div>
        <span class="status-pill" style="background: ${statusColors[agent.statusType]}">${statusLabels[agent.statusType]}</span>
      </div>
      <div>
        <h4>${agent.name}</h4>
        <p>${agent.role}</p>
      </div>
      <span class="pulse" aria-hidden="true"><span></span><span></span><span></span></span>
    `;

    card.addEventListener("click", () => {
      selectedAgent = agent;
      renderAgents();
      renderDetail();
    });

    agentMap.appendChild(card);
  });
}

function renderDetail() {
  detailInitials.textContent = selectedAgent.initials;
  detailInitials.style.background = selectedAgent.color;
  detailName.textContent = selectedAgent.name;
  detailRole.textContent = selectedAgent.role;
  detailStatus.textContent = selectedAgent.status;
  detailTask.textContent = selectedAgent.task;
  detailOpen.textContent = `${selectedAgent.open}건`;
}

function renderRequests() {
  requestList.innerHTML = "";

  requests.slice(0, 5).forEach((request) => {
    const item = document.createElement("li");
    const text = document.createElement("span");
    const owner = document.createElement("strong");

    text.textContent = request.text;
    owner.textContent = request.agent;

    item.append(text, owner);
    requestList.appendChild(item);
  });
}

function renderRequesterProgress() {
  const latestRequest = requests[0];

  requesterHeadline.textContent = `최근 요청: ${latestRequest.text}`;
  requesterSubline.textContent = `${latestRequest.status} 업데이트 ${latestRequest.updatedAt}`;
  myRequestCount.textContent = requests.length;
  inReviewCount.textContent = requests.filter((request) => request.stage >= 1 && request.stage < 3).length;
  waitingCount.textContent = requests.filter((request) => request.stage === 0 || request.stage === 1).length;

  stageTrack.innerHTML = "";
  requestStages.forEach((stage, index) => {
    const item = document.createElement("li");
    const label = document.createElement("span");

    item.className = index < latestRequest.stage ? "done" : "";
    if (index === latestRequest.stage) {
      item.className = "active";
    }

    label.textContent = stage;
    item.appendChild(label);
    stageTrack.appendChild(item);
  });
}

requestForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = requestText.value.trim();
  if (!text) {
    requestText.focus();
    return;
  }

  requests = [
    {
      agent: selectedAgent.name,
      text,
      priority: priority.value,
      stage: 0,
      status: `${selectedAgent.name}에게 요청이 전달되었습니다.`,
      updatedAt: "방금",
    },
    ...requests,
  ];

  selectedAgent.open += 1;
  requestText.value = "";
  renderDetail();
  renderRequests();
  renderRequesterProgress();
});

renderAgents();
renderDetail();
renderRequests();
renderRequesterProgress();

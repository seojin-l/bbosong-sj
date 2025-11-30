import React, { useState } from "react";
import "./App.css";
import HomeIcon from "./assets/icons/home.png";
import MapIcon from "./assets/icons/map.png";
import CameraIcon from "./assets/icons/camera.png";
import ChatIcon from "./assets/icons/chat.png";
import MyPageIcon from "./assets/icons/myPage.png";
import CharacterIcon from "./assets/icons/character.PNG";
import SendIcon from "./assets/icons/send.png";
import CameraSmallIcon from "./assets/icons/camera.png";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="app-root">
      <div className="phone-frame">
        {activeTab === "home" && <HomeScreen />}
        {activeTab === "camera" && <CameraScreen />}
        {activeTab === "map" && <PlaceholderScreen title="지도 준비 중" />}
        {activeTab === "chat" && <ChatScreen />}
        {activeTab === "mypage" && <PlaceholderScreen title="마이페이지 준비 중" />}

        <BottomTabBar activeTab={activeTab} onChange={setActiveTab} />
      </div>
    </div>
  );
}

// ───────────────── 홈 화면 ─────────────────

function HomeScreen() {
  //  API 연동
  const user = { name: "홍길동" };

  const weatherInfo = {
    dateLabel: "2025.05.16.Fri",
    laundryMessage: "오늘은 실외건조 하기 좋은 날!",
    lastWashDate: "2025.05.10",
  };

  const recentClothes = [
    {
      id: 1,
      name: "블랙 코튼 케어 니트",
      date: "2025.05.12",
      color: "#222",
    },
    {
      id: 2,
      name: "브루스웨트반다나 세미루즈 니트",
      date: "2025.05.12",
      color: "#d9d9d9",
    },
    {
      id: 3,
      name: "하늘색 셔츠",
      date: "2025.05.11",
      color: "#8ec5ff",
    },
  ];

  const todayRecommendations = [
    {
      id: 1,
      type: "실외건조",
      description: "미세먼지 적고 맑은 오늘,\n날씨에는 실외건조를 추천해요.",
      icon: "☀️", // 나중에 햇님 아이콘으로 교체
    },
    {
      id: 2,
      type: "실내건조",
      description: "비가 오거나 습한 날에는\n실내건조를 추천해요.",
      icon: "🏠", // 나중에 실내 아이콘으로 교체
    },
  ];

  return (
    <div className="home-screen">
      {/* 상단 파란 영역 */}
      <div className="home-header">
        <div className="header-top-row">
          <span className="header-date">{weatherInfo.dateLabel}</span>
        </div>

        <div className="header-row">
          <p className="header-greeting">
            {user.name}님 반가워요.
            <br />
            {weatherInfo.laundryMessage}
          </p>

          <img src={CharacterIcon} className="header-character" alt="" />
        </div>

        <div className="member-card">
          <div className="member-left">
            <img src={CharacterIcon} className="member-profile" alt="회원 캐릭터" />
            <div className="member-info">
              <div className="member-name">{user.name}</div>
              <div className="member-sub">뽀송이 멤버십 구독중</div>
            </div>
          </div>

          <div className="member-right">
            <div className="last-label">지난 빨래 기록</div>
            <div className="last-date">{weatherInfo.lastWashDate}</div>
          </div>
        </div>
    </div>

      {/* 하단 회색 영역 */}
      <div className="home-content">
        {/* 최근 분석한 옷 */}
        <section className="section">
          <div className="section-title">최근 분석한 옷</div>
          <div className="card-list horizontal-scroll">
            {recentClothes.map((item) => (
              <div key={item.id} className="cloth-card">
                <div
                  className="cloth-image"
                  style={{ backgroundColor: item.color }}
                />
                <div className="cloth-name">{item.name}</div>
                <div className="cloth-date">{item.date}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 오늘의 추천 세탁 */}
        <section className="section">
          <div className="section-title">오늘의 추천 세탁</div>
          <div className="card-list horizontal-scroll">
            {todayRecommendations.map((rec) => (
              <div key={rec.id} className="recommend-card">
                <div className="recommend-icon">{rec.icon}</div>
                <div className="recommend-texts">
                  <div className="recommend-type">{rec.type}</div>
                  <div className="recommend-desc">
                    {rec.description.split("\n").map((line, idx) => (
                      <span key={idx}>
                        {line}
                        <br />
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}

// ───────────────── 카메라 화면 (임시) ─────────────────

function CameraScreen() {
  return (
    <div className="placeholder-screen">
      <div className="camera-icon">📷</div>
      <div className="placeholder-title">카메라 화면</div>
      <p className="placeholder-text">
        카메라
      </p>
    </div>
  );
}
//----챗봇---
function ChatScreen() {
  const [userMessage, setUserMessage] = useState("");
  const [messages, setMessages] = useState([
    { from: "ai", type: "text", text: "홍길동님 안녕하세요! 무엇을 도와드릴까요? 😊" }
  ]);

  const sendMessage = () => {
    if (!userMessage.trim()) return;

    // 사용자 메시지 추가
    setMessages((prev) => [...prev, { from: "user", type: "text", text: userMessage }]);

    //const userMessage = input;
    setUserMessage("");

    // 테스트용 AI 응답
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "ai", type: "text", text: "ai의 답변 준비중" }
      ]);
    }, 600);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      sendMessage();
    }
  };
 
  return (
    <div className="chat-screen">
      <div className="chat-messages">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={
              "chat-bubble " + (msg.from === "user" ? "user-bubble" : "ai-bubble")
            }
          >
            {/* 이미지 메시지도 처리 */
            msg.type === "image" ? (
              <img src={msg.url} className="chat-image" alt="" />
            ) : (
              msg.text
            )}
          </div>
        ))}
      </div>

      {/* 채팅 입력창 */}
      <div className="chat-input-bar">
        <button className="chat-camera-btn">
          <img src={CameraSmallIcon} className="chat-camera-icon" alt="" />
        </button>

        <input
          className="chat-input"
          placeholder="메시지를 입력하세요..."
          value={userMessage}
          onChange={(e) => setUserMessage(e.target.value)}
          onKeyDown={handleKeyDown}
        />

        <button className="chat-send-btn" onClick={sendMessage}>
          <img src={SendIcon} className="send-icon" alt="" />
        </button>
      </div>
       
    </div>
  );
}

// ───────────────── 나머지 탭들 임시 화면 ─────────────────

function PlaceholderScreen({ title }) {
  return (
    <div className="placeholder-screen">
      <div className="placeholder-title">{title}</div>
      <p className="placeholder-text">상세기능추가</p>
    </div>
  );
}

// ───────────────── 하단 탭바 ─────────────────

function BottomTabBar({ activeTab, onChange }) {
  const tabs = [
  { id: "home", label: "홈화면", icon: HomeIcon },
  { id: "map", label: "지도", icon: MapIcon },
  { id: "camera", label: "카메라", icon: CameraIcon, isCenter: true },
  { id: "chat", label: "챗봇", icon: ChatIcon },
  { id: "mypage", label: "마이페이지", icon: MyPageIcon },
];

  return (
    <nav className="bottom-tabbar">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={
            "tab-item" +
            (tab.id === activeTab ? " active" : "") +
            (tab.isCenter ? " center" : "")
          }
          onClick={() => onChange(tab.id)}
        >
          <div className="tab-icon">
            <img
              src={tab.icon}
              alt={tab.id}
              className={
                "tab-icon-img" +
                (tab.id === activeTab ? " active" : "") +
                (tab.isCenter ? " center" : "")
              }
              />
          </div>
          <div className="tab-label">{tab.label}</div>
        </button>
      ))}
    </nav>
  );
}

export default App;
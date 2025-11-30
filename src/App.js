import React, { useState } from "react";
import "./App.css";
import HomeIcon from "./assets/icons/home.png";
import MapIcon from "./assets/icons/map.png";
import CameraIcon from "./assets/icons/camera.png";
import ChatIcon from "./assets/icons/chat.png";
import MyPageIcon from "./assets/icons/myPage.png";

function App() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="app-root">
      <div className="phone-frame">
        {activeTab === "home" && <HomeScreen />}
        {activeTab === "camera" && <CameraScreen />}
        {activeTab === "map" && <PlaceholderScreen title="지도 준비 중" />}
        {activeTab === "chat" && <PlaceholderScreen title="챗봇 준비 중" />}
        {activeTab === "mypage" && <PlaceholderScreen title="마이페이지 준비 중" />}

        <BottomTabBar activeTab={activeTab} onChange={setActiveTab} />
      </div>
    </div>
  );
}

// ───────────────── 홈 화면 ─────────────────

function HomeScreen() {
  // 🔹 나중에 API 연동할 자리 (지금은 더미 데이터)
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

        <div className="welcome-card">
          <div className="welcome-texts">
            <p className="welcome-main">
              {user.name}님 반가워요.
              <br />
              {weatherInfo.laundryMessage}
            </p>
          </div>

          <div className="welcome-character">
            {/* 뽀송이 캐릭터 아이콘 자리 - 나중에 이미지로 교체 */}
            <div className="character-circle">🧺</div>
          </div>
        </div>

        <div className="member-card">
          <div className="member-left">
            <div className="member-avatar">😊</div>
            <div>
              <div className="member-name">{user.name}</div>
              <div className="member-desc">뽀송이 멤버십 구독중</div>
            </div>
          </div>
          <div className="member-right">
            <div className="member-label">지난 빨래 기록</div>
            <div className="member-date">{weatherInfo.lastWashDate}</div>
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
        여기서 옷 사진을 촬영하고
        <br />
        AI 분석 결과를 보여주면 돼.
      </p>
    </div>
  );
}

// ───────────────── 나머지 탭들 임시 화면 ─────────────────

function PlaceholderScreen({ title }) {
  return (
    <div className="placeholder-screen">
      <div className="placeholder-title">{title}</div>
      <p className="placeholder-text">이 영역은 나중에 상세 기능을 넣으면 돼.</p>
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
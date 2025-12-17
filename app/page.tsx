import React from "react";

const Page = () => {
  const schedule = [
    "2024년 6월 3일 개강",
    "주 5일 09:00 - 18:00",
    "부트캠프 지원금: 9,000,000원",
  ];

  const guarantee = [
    "정규직 채용연계",
    "수료 후 100% 취업 지원",
    "학습비 전액 지원(선발 인원)",
  ];

  const steps = [
    "지원서 작성 및 서류전형",
    "온라인 코딩/리서치 테스트",
    "과제 전형 및 포트폴리오 평가",
    "결과 발표 및 오리엔테이션",
    "3개월 몰입형 부트캠프 진행",
    "수료 후 취업 지원 및 인턴 연계",
  ];

  const benefits = [
    "최신 언리얼 엔진 5 실시간 렌더링 기반 교육",
    "실사 품질의 에셋 제작 노하우 집중 학습",
    "VR/AR, 게임, 영상 산업을 아우르는 커리어 멘토링",
    "현업 아티스트와 1:1 피드백 및 포트폴리오 튜닝",
  ];

  const curriculum = [
    {
      title: "프리프로덕션",
      details: ["기획, 콘셉트 도출", "프리비즈 및 스토리보드", "언리얼 엔진 기본기"],
    },
    {
      title: "프러덕션",
      details: ["캐릭터·배경 모델링", "텍스처링 & 라이팅", "시퀀서 애니메이션", "머티리얼 인스턴싱"],
    },
    {
      title: "포스트프로덕션",
      details: ["시네마틱 연출", "사운드 & VFX", "렌더링 및 최적화"],
    },
  ];

  const price = [
    { title: "입문 3개월 과정", hours: "총 400시간", cost: "1,520,000원", note: "선발 인원 무료" },
    { title: "중급 3개월 과정", hours: "총 400시간", cost: "1,320,000원", note: "선발 인원 무료" },
    { title: "전과정", hours: "총 800시간", cost: "2,850,000원", note: "선발 인원 무료" },
  ];

  const instructors = [
    "전현직 AAA 게임사 출신 아티스트",
    "언리얼 엔진 공인 트레이너",
    "실사 영화/애니메이션 전문 아트 디렉터",
  ];

  const portfolioThemes = [
    "AAA 게임 수준의 캐릭터와 배경",
    "실사풍 시네마틱 숏필름",
    "VR/AR 실시간 인터랙티브 씬",
    "모바일 게임용 최적화 에셋",
  ];

  return (
    <main className="page">
      <section className="hero">
        <div className="overlay" />
        <div className="hero-content">
          <p className="badge">부트캠프 · 언리얼 엔진 5</p>
          <h1>
            ATEANS UnReal Engine 5 <span>Bootcamp</span>
          </h1>
          <p className="subtitle">실사형 3D를 실시간으로 구현하는 언리얼 엔진 5 집중 과정</p>
          <div className="chips">
            {schedule.map((item) => (
              <span key={item} className="chip">
                {item}
              </span>
            ))}
          </div>
          <div className="cta-row">
            <button className="cta">지금 신청하기</button>
            <span className="note">정규직 채용연계 · 수료 후 100% 취업 지원</span>
          </div>
          <div className="guarantee">
            {guarantee.map((item) => (
              <div key={item} className="pill">
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="hero-image" />
      </section>

      <section className="section cards">
        <h2>실무형 포트폴리오 아티스트 선발 과정</h2>
        <div className="steps">
          {steps.map((step, index) => (
            <div key={step} className="step">
              <div className="step-number">{index + 1}</div>
              <p>{step}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section dark">
        <div className="two-col">
          <div>
            <h3>왜 언리얼 엔진 5인가?</h3>
            <p>
              영화, 게임, 메타버스, 건축 시각화까지 모두 실시간으로 구현할 수 있는 차세대 엔진입니다.
              나나이트와 루멘을 활용해 실사급 디테일과 글로벌 일루미네이션을 경험하세요.
            </p>
            <ul>
              {benefits.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h4>운영 시간</h4>
            <p>월요일 - 금요일 · 오전 9시 ~ 오후 6시</p>
            <h4>기수</h4>
            <p>5기 모집 · 정원 25명</p>
            <h4>장소</h4>
            <p>서울 송파구 몬스터유니온 스튜디오</p>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>커리큘럼 로드맵</h2>
        <div className="curriculum">
          {curriculum.map((block) => (
            <div key={block.title} className="curriculum-card">
              <h4>{block.title}</h4>
              <ul>
                {block.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="section highlight">
        <div>
          <h3>포트폴리오 주제</h3>
          <div className="chips">
            {portfolioThemes.map((item) => (
              <span key={item} className="chip soft">
                {item}
              </span>
            ))}
          </div>
        </div>
        <div className="instructors">
          <h3>멘토 라인업</h3>
          <ul>
            {instructors.map((mentor) => (
              <li key={mentor}>{mentor}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section pricing">
        <h2>교육비 및 지원</h2>
        <p className="subtitle">
          테스트를 통과한 선발 인원은 교육비 전액 지원 및 정규직 채용연계 혜택을 받습니다.
        </p>
        <div className="price-grid">
          {price.map((item) => (
            <div key={item.title} className="price-card">
              <p className="label">{item.title}</p>
              <p className="hours">{item.hours}</p>
              <p className="cost">{item.cost}</p>
              <p className="note">{item.note}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section footer">
        <h2>지금 바로 지원하고 언리얼 아티스트로 성장하세요</h2>
        <button className="cta large">지원서 작성하기</button>
        <p className="contact">문의: recruit@ateans.com · 02-1234-5678</p>
      </section>

      <style jsx>{`
        :global(body) {
          margin: 0;
          font-family: "Pretendard", "Noto Sans KR", system-ui, -apple-system, sans-serif;
          background: #0b1226;
          color: #f8fbff;
        }

        .page {
          display: flex;
          flex-direction: column;
          gap: 48px;
          padding-bottom: 80px;
        }

        .hero {
          position: relative;
          overflow: hidden;
          padding: 72px 7%;
          background: radial-gradient(circle at 10% 20%, rgba(79, 70, 229, 0.25), transparent 40%),
            radial-gradient(circle at 90% 10%, rgba(16, 212, 237, 0.25), transparent 35%),
            #0d1530;
          min-height: 520px;
        }

        .hero-image {
          position: absolute;
          inset: 0;
          background-image: url("https://storage.googleapis.com/a1aa/image/qp09_SeNtCt4F0oOPD3hDl2bAHFC-vNvOKyTDmNQv4E.jpg");
          background-size: cover;
          background-position: center;
          opacity: 0.18;
        }

        .overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(120deg, rgba(9, 12, 25, 0.9), rgba(9, 12, 25, 0.6));
          z-index: 1;
        }

        .hero-content {
          position: relative;
          z-index: 2;
          max-width: 960px;
        }

        .badge {
          display: inline-block;
          padding: 8px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.14);
          letter-spacing: 1px;
          font-size: 13px;
        }

        h1 {
          margin: 18px 0 10px;
          font-size: 48px;
          line-height: 1.15;
          font-weight: 800;
        }

        h1 span {
          color: #61e7ff;
        }

        .subtitle {
          margin: 0 0 18px;
          color: #cdd6f6;
          font-size: 18px;
        }

        .chips {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 12px 0 24px;
        }

        .chip {
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(255, 255, 255, 0.12);
          padding: 10px 14px;
          border-radius: 12px;
          color: #e6edff;
          font-weight: 600;
        }

        .chip.soft {
          background: rgba(97, 231, 255, 0.12);
          border-color: rgba(97, 231, 255, 0.35);
          color: #d8f8ff;
        }

        .cta-row {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 20px;
        }

        .cta {
          background: linear-gradient(120deg, #6d6bff, #3bc9ff);
          color: #0c1229;
          border: none;
          border-radius: 14px;
          padding: 14px 22px;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          box-shadow: 0 10px 30px rgba(59, 201, 255, 0.35);
        }

        .cta.large {
          padding: 16px 26px;
          font-size: 18px;
          margin-top: 12px;
        }

        .cta:hover {
          transform: translateY(-1px);
          transition: 0.2s ease;
        }

        .note {
          color: #a8b5d9;
          font-size: 14px;
        }

        .guarantee {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 12px;
          max-width: 720px;
        }

        .pill {
          background: rgba(26, 33, 61, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 12px 14px;
          border-radius: 12px;
          text-align: center;
          font-weight: 700;
        }

        .section {
          padding: 0 7%;
        }

        .section h2 {
          margin: 0 0 16px;
          font-size: 32px;
        }

        .section h3 {
          margin-top: 0;
          font-size: 24px;
        }

        .cards {
          margin-top: -24px;
        }

        .steps {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
          gap: 14px;
        }

        .step {
          background: linear-gradient(160deg, rgba(76, 81, 191, 0.18), rgba(16, 209, 237, 0.12));
          padding: 16px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.06);
          min-height: 120px;
        }

        .step-number {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          background: #61e7ff;
          color: #0c1229;
          display: grid;
          place-items: center;
          font-weight: 800;
          margin-bottom: 8px;
        }

        .dark {
          background: #0f172e;
          padding-top: 40px;
          padding-bottom: 40px;
        }

        .two-col {
          display: grid;
          grid-template-columns: 2fr 1fr;
          gap: 28px;
          align-items: start;
        }

        .two-col p {
          color: #c5d0ef;
          line-height: 1.6;
        }

        .two-col ul {
          padding-left: 18px;
          color: #e6edff;
          line-height: 1.6;
        }

        .card {
          background: rgba(255, 255, 255, 0.04);
          padding: 18px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.24);
        }

        .curriculum {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
        }

        .curriculum-card {
          background: radial-gradient(circle at 10% 20%, rgba(61, 140, 255, 0.25), transparent 40%),
            rgba(255, 255, 255, 0.04);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 14px;
          padding: 16px;
          box-shadow: 0 12px 26px rgba(0, 0, 0, 0.2);
        }

        .curriculum-card ul {
          padding-left: 18px;
          color: #d5e2ff;
          line-height: 1.6;
        }

        .highlight {
          display: grid;
          grid-template-columns: 1.3fr 1fr;
          gap: 24px;
          align-items: start;
        }

        .instructors ul {
          padding-left: 18px;
          color: #d8e3ff;
          line-height: 1.6;
        }

        .pricing {
          text-align: center;
        }

        .price-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 16px;
          margin-top: 18px;
        }

        .price-card {
          background: rgba(255, 255, 255, 0.05);
          padding: 18px;
          border-radius: 14px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .price-card .label {
          font-weight: 800;
          font-size: 18px;
          margin: 0 0 6px;
        }

        .hours {
          color: #c0ccef;
          margin: 6px 0;
        }

        .cost {
          font-size: 28px;
          font-weight: 800;
          margin: 8px 0;
          color: #61e7ff;
        }

        .note {
          color: #9db0d8;
        }

        .footer {
          text-align: center;
          padding-bottom: 60px;
        }

        .contact {
          color: #9fb4de;
          margin-top: 10px;
        }

        @media (max-width: 900px) {
          h1 {
            font-size: 38px;
          }

          .two-col,
          .highlight {
            grid-template-columns: 1fr;
          }

          .hero {
            padding: 60px 6%;
          }
        }
      `}</style>
    </main>
  );
};

export default Page;

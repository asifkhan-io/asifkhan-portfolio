export function SocialCard() {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        padding: "58px 64px",
        color: "#e8e6df",
        background: "#10110f",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: "-80px",
          top: "-130px",
          width: "560px",
          height: "560px",
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(210,237,131,.14), rgba(16,17,15,0) 68%)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: "85px",
          top: "95px",
          width: "350px",
          height: "190px",
          border: "1px solid rgba(210,237,131,.48)",
          borderRadius: "50%",
          transform: "rotate(-24deg)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: "100px",
          top: "90px",
          width: "300px",
          height: "300px",
          border: "1px solid rgba(232,230,223,.16)",
          borderRadius: "50%",
          transform: "rotate(56deg) scaleX(.48)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: "188px",
          top: "148px",
          width: "170px",
          height: "170px",
          borderRadius: "50%",
          background: "radial-gradient(circle at 32% 27%, #eff5c9, #c7d98f 12%, #657747 42%, #191d17 78%)",
          boxShadow: "0 24px 90px rgba(0,0,0,.55)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          right: "128px",
          top: "230px",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: "#d7a876",
          boxShadow: "0 0 28px rgba(231,180,123,.42)",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", position: "relative", width: "720px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div
            style={{
              display: "flex",
              width: "42px",
              height: "42px",
              alignItems: "center",
              justifyContent: "center",
              border: "1px solid rgba(210,237,131,.48)",
              borderRadius: "12px",
              color: "#d2ed83",
              fontSize: "18px",
              fontWeight: 700,
            }}
          >
            AK
          </div>
          <div style={{ display: "flex", color: "#b9b7ae", fontSize: "16px", letterSpacing: "3px" }}>
            ASIF KHAN · ISLAMABAD, PAKISTAN
          </div>
        </div>
        <div style={{ display: "flex", marginTop: "54px", color: "#d2ed83", fontSize: "17px", letterSpacing: "3px" }}>
          BS SOFTWARE ENGINEERING STUDENT
        </div>
        <div style={{ display: "flex", marginTop: "16px", fontSize: "60px", lineHeight: 1.05, fontWeight: 700, letterSpacing: "-3px" }}>
          Full-stack developer.
        </div>
        <div style={{ display: "flex", marginTop: "14px", color: "#b9b7ae", fontSize: "25px", lineHeight: 1.35 }}>
          Building web products and practical AI automations.
        </div>
        <div style={{ display: "flex", gap: "12px", marginTop: "38px" }}>
          {[
            "NEXT.JS",
            "REACT + TYPESCRIPT",
            "AI AUTOMATION",
          ].map((label) => (
            <div
              key={label}
              style={{
                display: "flex",
                padding: "10px 14px",
                border: "1px solid rgba(232,230,223,.18)",
                borderRadius: "2px",
                color: "#e8e6df",
                fontSize: "12px",
                letterSpacing: "1.5px",
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: "64px",
          right: "64px",
          bottom: "62px",
          justifyContent: "space-between",
          paddingTop: "17px",
          borderTop: "1px solid rgba(232,230,223,.18)",
          color: "#91918a",
          fontSize: "12px",
          letterSpacing: "1.5px",
        }}
      >
        <div style={{ display: "flex" }}>SELECTED WORK · WEB PRODUCTS · AUTOMATION</div>
        <div style={{ display: "flex" }}>ASIFKHAN-PORTFOLIO.VERCEL.APP</div>
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: "18px",
          right: "18px",
          bottom: "18px",
          left: "18px",
          border: "1px solid rgba(232,230,223,.1)",
        }}
      />
    </div>
  );
}

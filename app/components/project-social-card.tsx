type ProjectSocialCardProps = {
  number: string;
  category: string;
  name: string;
  summary: string;
  accent?: string;
};

export function ProjectSocialCard({
  number,
  category,
  name,
  summary,
  accent = "#d2ed83",
}: ProjectSocialCardProps) {
  return (
    <div
      style={{
        display: "flex",
        width: "100%",
        height: "100%",
        position: "relative",
        overflow: "hidden",
        padding: "58px 68px",
        color: "#e8e6df",
        background: "#10110f",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: "-130px",
          right: "-60px",
          width: "580px",
          height: "580px",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}27, rgba(16,17,15,0) 68%)`,
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: "144px",
          right: "90px",
          width: "360px",
          height: "190px",
          border: `1px solid ${accent}80`,
          borderRadius: "50%",
          transform: "rotate(-22deg)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: "116px",
          right: "135px",
          width: "280px",
          height: "280px",
          border: "1px solid rgba(232,230,223,.17)",
          borderRadius: "50%",
          transform: "rotate(52deg) scaleX(.5)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: "174px",
          right: "188px",
          width: "165px",
          height: "165px",
          borderRadius: "50%",
          background: `radial-gradient(circle at 32% 27%, #f4f1d7, ${accent} 16%, #45533b 55%, #191d17 82%)`,
          boxShadow: "0 24px 80px rgba(0,0,0,.52)",
        }}
      />
      <div
        style={{
          display: "flex",
          position: "absolute",
          top: "246px",
          right: "134px",
          width: "21px",
          height: "21px",
          borderRadius: "50%",
          background: "#d7a876",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column", position: "relative", width: "740px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
          <div
            style={{
              display: "flex",
              width: "42px",
              height: "42px",
              alignItems: "center",
              justifyContent: "center",
              border: `1px solid ${accent}80`,
              borderRadius: "12px",
              color: accent,
              fontSize: "16px",
              fontWeight: 700,
            }}
          >
            {number}
          </div>
          <div style={{ display: "flex", color: "#b9b7ae", fontSize: "14px", letterSpacing: "2.5px" }}>
            PROJECT CASE STUDY · {category.toUpperCase()}
          </div>
        </div>
        <div style={{ display: "flex", marginTop: "58px", color: accent, fontSize: "16px", letterSpacing: "3px" }}>
          ASIF KHAN · FULL-STACK DEVELOPER
        </div>
        <div style={{ display: "flex", marginTop: "14px", fontSize: "62px", lineHeight: 1.04, fontWeight: 700, letterSpacing: "-3px" }}>
          {name}
        </div>
        <div style={{ display: "flex", maxWidth: "675px", marginTop: "18px", color: "#b9b7ae", fontSize: "23px", lineHeight: 1.45 }}>
          {summary}
        </div>
      </div>
      <div
        style={{
          display: "flex",
          position: "absolute",
          left: "68px",
          right: "68px",
          bottom: "62px",
          justifyContent: "space-between",
          paddingTop: "17px",
          borderTop: "1px solid rgba(232,230,223,.18)",
          color: "#91918a",
          fontSize: "12px",
          letterSpacing: "1.5px",
        }}
      >
        <div style={{ display: "flex" }}>PROJECT · {name.toUpperCase()}</div>
        <div style={{ display: "flex" }}>ASIFKHAN-PORTFOLIO.VERCEL.APP</div>
      </div>
      <div style={{ display: "flex", position: "absolute", top: "18px", right: "18px", bottom: "18px", left: "18px", border: "1px solid rgba(232,230,223,.1)" }} />
    </div>
  );
}

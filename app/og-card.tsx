import { siteConfig } from "@/lib/site"

export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        background: "#f5f4ef",
        color: "#181b19",
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ width: 22, height: "100%", background: "#1d3b2e" }} />
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "58px 68px 54px 68px",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 999,
                border: "2px solid #1d3b2e",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 20,
                fontWeight: 700,
                color: "#1d3b2e",
                marginRight: 16,
              }}
            >
              M
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 38,
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              <span>Mia</span>
              <span style={{ fontWeight: 400, marginLeft: 12 }}>handmade</span>
            </div>
          </div>

          <div
            style={{
              marginTop: 46,
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: "#1d3b2e",
            }}
          >
            ATELJE ZA ŠIVENJE I KROJENJE PO MERI
          </div>

          <div
            style={{
              marginTop: 18,
              maxWidth: 900,
              fontSize: 78,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              fontWeight: 700,
            }}
          >
            Odeća koja pristaje vama.
          </div>

          <div
            style={{
              marginTop: 24,
              maxWidth: 860,
              fontSize: 24,
              lineHeight: 1.4,
              color: "#535852",
            }}
          >
            Venčanice i svečane haljine, muška odeća po meri, prepravke i kostimi.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #d5d2c7",
            paddingTop: 24,
            fontSize: 24,
            fontWeight: 600,
          }}
        >
          <span>{siteConfig.phoneDisplay}</span>
          <span style={{ color: "#535852", fontWeight: 400 }}>
            Ugrinovci · {siteConfig.hours}
          </span>
        </div>
      </div>
    </div>
  )
}

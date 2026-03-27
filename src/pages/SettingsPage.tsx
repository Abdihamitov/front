import { AppLayout } from "../components/AppLayout";
import { useSettingsStore } from "../store";

function Toggle({ on, onToggle }) {
  return (
    <div
      onClick={onToggle}
      style={{
        width: 52,
        height: 28,
        borderRadius: 14,
        background: on ? "#27AE60" : "#CBD5E0",
        cursor: "pointer",
        position: "relative",
        transition: "background 0.2s",
        flexShrink: 0,
      }}
    >
      <div
        style={{
          width: 22,
          height: 22,
          background: "#fff",
          borderRadius: "50%",
          position: "absolute",
          top: 3,
          left: on ? 27 : 3,
          transition: "left 0.2s",
          boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
        }}
      />
    </div>
  );
}

export default function SettingsPage() {
  const {
    language,
    sound_enabled,
    music_enabled,
    setLanguage,
    toggleSound,
    toggleMusic,
  } = useSettingsStore();

  const LANGS = [
    { id: "ru", label: "Русский" },
    { id: "ky", label: "Кыргызча" },
    { id: "en", label: "English" },
  ];

  return (
    <AppLayout activeId="settings">
      <h2 style={S.pageTitle}>НАСТРОЙКИЙКИ</h2>

      <div style={S.row}>
        {/* ── Язык ── */}
        <div style={S.card}>
          <div style={S.blueHeader}>ЯЗЫК</div>
          <div style={S.langList}>
            {LANGS.map((l) => (
              <div
                key={l.id}
                onClick={() => setLanguage(l.id)}
                style={{
                  ...S.langItem,
                  background: language === l.id ? "#EBF3FF" : "#fff",
                  border: `1.5px solid ${language === l.id ? "#2979FF" : "#E2E8F0"}`,
                }}
              >
                <div
                  style={{
                    width: 14,
                    height: 14,
                    borderRadius: "50%",
                    background: language === l.id ? "#27AE60" : "#E53E3E",
                    flexShrink: 0,
                  }}
                />
                <span style={S.langLabel}>{l.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ── Звук и музыка ── */}
        <div style={S.rightCol}>
          {[
            { label: "ЗВУК", val: sound_enabled, toggle: toggleSound },
            { label: "МУЗЫКА", val: music_enabled, toggle: toggleMusic },
          ].map(({ label, val, toggle }) => (
            <div key={label} style={S.toggleCard}>
              <div style={S.blueHeader}>{label}</div>
              <div style={S.toggleRow}>
                <Toggle on={val} onToggle={toggle} />
                <span
                  style={{
                    fontSize: 14,
                    color: val ? "#27AE60" : "#8A9BB0",
                    fontWeight: 600,
                  }}
                >
                  {val ? "Вкл" : "Выкл"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}

const S = {
  pageTitle: {
    margin: "0 0 28px",
    fontSize: 24,
    fontWeight: 800,
    color: "#1A2740",
  },
  row: { display: "flex", gap: 24, alignItems: "flex-start" },
  card: {
    background: "#fff",
    borderRadius: 18,
    padding: 24,
    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
    flex: 1,
  },
  blueHeader: {
    background: "#2979FF",
    color: "#fff",
    borderRadius: 10,
    padding: "12px 20px",
    fontWeight: 700,
    fontSize: 18,
    textAlign: "center",
    marginBottom: 16,
  },
  langList: { display: "flex", flexDirection: "column", gap: 10 },
  langItem: {
    display: "flex",
    alignItems: "center",
    gap: 12,
    padding: "12px 16px",
    borderRadius: 10,
    cursor: "pointer",
    transition: "background 0.15s, border 0.15s",
  },
  langLabel: { fontWeight: 600, fontSize: 16, color: "#1A2740" },
  rightCol: { display: "flex", flexDirection: "column", gap: 16, flex: 1 },
  toggleCard: {
    background: "#fff",
    borderRadius: 18,
    padding: 24,
    boxShadow: "0 2px 16px rgba(0,0,0,0.07)",
  },
  toggleRow: { display: "flex", alignItems: "center", gap: 14 },
};

import React from "react";

interface CircularProgressProps {
  percentage: number;
  color: string;
  label: string;
  size?: number;
}

export const CircularProgress: React.FC<CircularProgressProps> = ({
  percentage,
  color,
  label,
  size = 170,
}) => {
  const radius = (size - 16) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div style={styles.container}>
      <div style={{ width: size, height: size, position: "relative" }}>
        <svg width={size} height={size} style={styles.svg}>
          {/* Фоновая окружность */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="14"
          />
          {/* Прогресс */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="14"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            style={{
              transition: "stroke-dashoffset 0.8s ease-in-out",
            }}
          />
        </svg>

        {/* Текст в центре */}
        <div style={styles.centerText}>
          <span style={styles.percentage}>{percentage}</span>
          <span style={styles.percentSign}>%</span>
        </div>
      </div>

      {/* Подпись под кругом - увеличен отступ */}
      <p style={styles.label}>{label}</p>
    </div>
  );
};

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  },
  svg: {
    transform: "rotate(-90deg)",
  },
  centerText: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  percentage: {
    fontSize: 40,
    fontWeight: 700,
    color: "#1e2235",
    lineHeight: 1,
  },
  percentSign: {
    fontSize: 16,
    fontWeight: 500,
    color: "#7a8aaa",
    marginTop: 2,
  },
  label: {
    marginTop: 20,
    textAlign: "center",
    fontSize: 13,
    fontWeight: 500,
    color: "#4a5568",
    lineHeight: 1.4,
  },
};

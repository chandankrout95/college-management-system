import React from "react";
import { Typography } from "@mui/material";
import { Gauge } from "@mui/x-charts/Gauge";

const AttendanceProgress = ({ value = 75, max = 100, label = "Attendance", color = "#3b82f6", size = 100 }) => {
  const percentage = ((value / max) * 100).toFixed(1);

  return (
    <div className="flex items-center gap-4">
      {/* Gauge Circle */}
      <div className="relative" style={{ width: size, height: size }}>
        <Gauge
          value={percentage}
          startAngle={0}
          endAngle={360}
          innerRadius="70%"
          outerRadius="100%"
          width={size}
          height={size}
          sx={{
            circle: {
              stroke: "rgba(59,130,246,0.2)",
            },
            path: {
              strokeWidth: 6,
              filter: `drop-shadow(0 0 6px ${color})`,
            },
            text: {
                display: "none", 
            },
          }}
        />
        {/* Percentage Text */}
        <Typography
          variant="h6"
          fontWeight={700}
          className="absolute inset-0 flex items-center justify-center"
          style={{ color }}
        >
          {percentage}%
        </Typography>
      </div>

      {/* Label & Value */}
      <div className="flex flex-col gap-1">
        <Typography variant="subtitle1" fontWeight={600}>
          {label}
        </Typography>
        <Typography variant="subtitle2" fontWeight={500} color="textSecondary">
          {value} / {max}
        </Typography>
      </div>
    </div>
  );
};

export default AttendanceProgress;

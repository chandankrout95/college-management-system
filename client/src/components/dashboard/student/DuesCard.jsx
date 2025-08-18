import { Card, CardContent, Typography, LinearProgress } from "@mui/material";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

const formatCurrency = (value) => {
  return new Intl.NumberFormat("en-IN").format(value); // 3,00,000 format
};

const DuesCard = ({ total = 300000, paid = 208000 }) => {
  const remaining = total - paid;
  const progress = (paid / total) * 100;

  return (
    <Card
      sx={{
        p: 1,
        cursor: "pointer",
        borderRadius: 2,
        boxShadow: 2,
        background: "rgba(168,85,247,0.15)", // soft purple
        backdropFilter: "blur(6px)",
        transition: "transform 0.3s ease, boxShadow 0.3s ease",
        "&:hover": {
          transform: "scale(1.01)",
          boxShadow: 5,
        },
        // width: 350, // increased width
      }}
    >
      <CardContent className="flex flex-col gap-3">
        <Typography variant="subtitle1" fontWeight={600}>
          💰 Dues Overview
        </Typography>

        {/* Progress Bar */}
        <div className="flex items-center gap-2">
          <LinearProgress
            variant="determinate"
            value={progress}
            className="w-full rounded-lg h-3"
          />
          <Typography variant="body2" fontWeight={500}>
            {progress.toFixed(1)}%
          </Typography>
        </div>

        {/* Breakdown */}
        <div className="grid grid-cols-3 gap-2 text-center text-sm mt-2">
          <div>
            <p className="text-gray-500">Total</p>
            <p className="font-semibold flex items-center justify-center">
              <CurrencyRupeeIcon fontSize="inherit" className="mr-0.5" />
              {formatCurrency(total)}
            </p>
          </div>
          <div>
            <p className="text-green-600">Paid</p>
            <p className="font-semibold text-green-600 flex items-center justify-center">
              <CurrencyRupeeIcon fontSize="inherit" className="mr-0.5" />
              {formatCurrency(paid)}
            </p>
          </div>
          <div>
            <p className="text-red-600">Remaining</p>
            <p className="font-semibold text-red-600 flex items-center justify-center">
              <CurrencyRupeeIcon fontSize="inherit" className="mr-0.5" />
              {formatCurrency(remaining)}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default DuesCard;

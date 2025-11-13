import { useEffect, useState } from "react";
import { Box, Typography, Grid, Skeleton, Paper } from "@mui/material";
import VitalLineChart from "../components/VitalLineChart";
import { fetchHealthData } from "../firebase/firebase";
import { motion } from "framer-motion";

function getStats(arr, key) {
  const vals = arr.map(a => a[key]);
  if (!vals.length) return { avg: '-', min: '-', max: '-' };
  const avg = (vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(1);
  const min = Math.min(...vals);
  const max = Math.max(...vals);
  return { avg, min, max };
}

export default function Analysis() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetchHealthData().then(d => setData(d));
    const interval = setInterval(() => {
      fetchHealthData().then(setData);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (!data) return <Skeleton width="100%" height={320} />;

  const { past } = data || {};
  const last50 = past ? past.slice(-50) : [];

  const hrStats = getStats(last50, "heart_rate");
  const spo2Stats = getStats(last50, "spo2");
  const tempStats = getStats(last50, "temperature");

  return (
    <Box p={{ xs: 1, sm: 2, md: 4 }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
        <Typography variant="h4" mb={2} fontWeight={900} color="primary.main">Advanced Analysis</Typography>
      </motion.div>
      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }}>
            <Paper sx={{ p: 2.2, bgcolor: "#fff1f7", borderRadius: 3 }}>
              <Typography variant="h6" color="#ea4c6e" fontWeight={700}>Heart Rate</Typography>
              <Typography>Avg: <b>{hrStats.avg}</b> bpm</Typography>
              <Typography>Min: <b>{hrStats.min}</b></Typography>
              <Typography>Max: <b>{hrStats.max}</b></Typography>
            </Paper>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }}>
            <Paper sx={{ p: 2.2, bgcolor: "#e3fcec", borderRadius: 3 }}>
              <Typography variant="h6" color="#00c897" fontWeight={700}>SpO₂</Typography>
              <Typography>Avg: <b>{spo2Stats.avg}</b> %</Typography>
              <Typography>Min: <b>{spo2Stats.min}</b></Typography>
              <Typography>Max: <b>{spo2Stats.max}</b></Typography>
            </Paper>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ scale: 0.98 }} animate={{ scale: 1 }}>
            <Paper sx={{ p: 2.2, bgcolor: "#fffaec", borderRadius: 3 }}>
              <Typography variant="h6" color="#ff9800" fontWeight={700}>Temperature</Typography>
              <Typography>Avg: <b>{tempStats.avg}</b> °C</Typography>
              <Typography>Min: <b>{tempStats.min}</b></Typography>
              <Typography>Max: <b>{tempStats.max}</b></Typography>
            </Paper>
          </motion.div>
        </Grid>
      </Grid>
      <Box mt={4}>
        <Typography variant="h6" mb={1} fontWeight={700} color="primary.dark">Trends (Last 50)</Typography>
        <VitalLineChart data={last50} color="#ea4c6e" dataKey="heart_rate" title="Heart Rate" />
        <VitalLineChart data={last50} color="#00c897" dataKey="spo2" title="SpO₂" />
        <VitalLineChart data={last50} color="#ff9800" dataKey="temperature" title="Temperature" />
      </Box>
    </Box>
  );
}
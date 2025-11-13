import { useState, useEffect } from "react";
import { Grid, Skeleton, Box, Typography, Button } from "@mui/material";
import { useNavigate } from "react-router-dom";
import StatCard from "../components/StatCard";
import VitalLineChart from "../components/VitalLineChart";
import Gauge from "../components/Gauge";
import AnimatedHeart from "../components/AnimatedHeart";
import AnimatedLungs from "../components/AnimatedLungs";
import AnimatedFire from "../components/AnimatedFire";
import { fetchHealthData } from "../firebase/firebase";
import { motion } from "framer-motion";

const COLORS = {
  heart: "#ea4c6e",
  spo2: "#00c897",
  temp: "#ff9800",
  abnormal: "#2962ff",
}

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchHealthData().then(d => { setData(d); setLoading(false); });
    const interval = setInterval(() => {
      fetchHealthData().then(d => setData(d));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  if (loading)
    return <Skeleton width="100%" height={320} variant="rectangular" animation="wave" />;

  const { current, past, ml } = data || {};
  const graphData = (past || []);

  return (
    <Box sx={{ p: { xs: 0.5, sm: 2, md: 4 } }}>
      {/* Top Stats */}
      <Grid container spacing={3} alignItems="stretch" mb={1}>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Heart Rate"
            value={current.heart_rate}
            unit="bpm"
            color={COLORS.heart}
            Icon={<AnimatedHeart />}
            description="Pulse (beats per minute)"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            title="SpO₂"
            value={current.spo2}
            unit="%"
            color={COLORS.spo2}
            Icon={<AnimatedLungs />}
            description="Blood Oxygen Saturation"
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <StatCard
            title="Temperature"
            value={current.temperature}
            unit="°C"
            color={COLORS.temp}
            Icon={<AnimatedFire />}
            description="Skin/Body Temperature"
          />
        </Grid>
      </Grid>

      {/* Line Charts */}
      <Grid container spacing={3} mt={0.5}>
        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Box p={2} sx={{ bgcolor: "#fff", borderRadius: 3, boxShadow: 2 }}>
              <Typography variant="h6" gutterBottom fontWeight={700} color="primary.dark">Heart Rate (last 50)</Typography>
              <VitalLineChart data={graphData} color={COLORS.heart} dataKey="heart_rate" title="Heart Rate" />
            </Box>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={6}>
          <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            <Box p={2} sx={{ bgcolor: "#fff", borderRadius: 3, boxShadow: 2 }}>
              <Typography variant="h6" fontWeight={700} color="secondary.dark">Temperature & SpO₂</Typography>
              <VitalLineChart data={graphData} color={COLORS.temp} dataKey="temperature" title="Temperature" />
              <VitalLineChart data={graphData} color={COLORS.spo2} dataKey="spo2" title="SpO₂" />
            </Box>
          </motion.div>
        </Grid>
      </Grid>

      {/* ML and Actions */}
      <Grid container spacing={3} mt={1}>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Box p={2} sx={{ bgcolor: "#e7f0fb", borderRadius: 2, boxShadow: 2 }}>
              <Typography variant="subtitle1" color={COLORS.abnormal} mb={-1}>Abnormality Score</Typography>
              <Gauge value={ml.outputs.abnormal} color={COLORS.abnormal} />
              <Typography variant="caption">ML Last Update: {ml.last_update}</Typography>
            </Box>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={4}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}>
            <Box p={2} sx={{ bgcolor: "#e3fcec", borderRadius: 2, boxShadow: 2 }}>
              <Typography variant="subtitle1" color={COLORS.spo2}>Normal Pattern</Typography>
              <Gauge value={ml.outputs.normal} color={COLORS.spo2} />
            </Box>
          </motion.div>
        </Grid>
        <Grid item xs={12} md={4}>
          <Box display="flex" alignItems="center" height="100%" justifyContent="center">
            <Button
              onClick={() => navigate("/analysis")}
              size="large"
              variant="contained"
              color="secondary"
              sx={{
                borderRadius: 5, py: 2, px: 4, boxShadow: 2,
                textTransform: "none", fontWeight: 700, fontSize: "1.1rem"
              }}
              disableElevation
            >
              Advanced Analysis →
            </Button>
          </Box>
        </Grid>
      </Grid>
    </Box>
  );
}
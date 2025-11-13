import { Card, CardContent, Typography, Box } from "@mui/material";
import { motion } from "framer-motion";

export default function StatCard({ title, value, unit, color, Icon, description }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: "spring", duration: 0.9 }}
    >
      <Card
        sx={{
          minWidth: 200,
          boxShadow: 8,
          borderRadius: 4,
          px: 2,
          py: 2,
          bgcolor: "#fff",
          borderTop: `4px solid ${color}`,
          display: "flex",
          alignItems: "center"
        }}
      >
        <Box sx={{ mr: 2 }}>{Icon}</Box>
        <CardContent sx={{ flex: 1, py: 0.5, px: 0 }}>
          <Typography variant="subtitle2" color="#3c4858" fontWeight={700}>{title}</Typography>
          <Typography variant="h4" color={color} fontWeight={800}>
            {value}
            <Typography variant="subtitle1" component="span" sx={{ ml: 1, fontWeight: 600 }}>
              {unit}
            </Typography>
          </Typography>
          {description && <Typography variant="caption" color="text.secondary">{description}</Typography>}
        </CardContent>
      </Card>
    </motion.div>
  );
}
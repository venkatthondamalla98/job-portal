import { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  CircularProgress,
  Stack,
  Divider,
  Alert,
} from "@mui/material";
import { Work, LocationOn, People, AccessTime } from "@mui/icons-material";
import { request } from "../api/axios";

const JobListing = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchJobs = async () => {
    try {
      setLoading(true);
      setError("");
      const res = await request("/api/user/fetch-jobs", {}, "GET");
      setJobs(res.data || []);
    } catch (err) {
      setError("Failed to load jobs. Please try again.");
      console.error("Error fetching jobs:", err);
    } finally {
      setLoading(false);
    }
  };

  const applyJob = async (jobId) => {
    try {
      await request(`/api/user/apply/${jobId}`, {}, "POST");
      alert("Applied successfully!");
      fetchJobs();
    } catch (err) {
      alert(err.response?.data?.message || "You already applied or job is full!");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  const getAvailablePositions = (job) => {
    return job.positions - (job.filledPositions || 0);
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" mt={10}>
        <CircularProgress size={60} thickness={5} />
      </Box>
    );
  }

  if (error) {
    return (
      <Box maxWidth={800} mx="auto" mt={5}>
        <Alert severity="error">{error}</Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        maxWidth: 1000,
        mx: "auto",
        mt: 4,
        px: 2,
      }}
    >
      <Typography
        variant="h3"
        component="h1"
        fontWeight="bold"
        textAlign="center"
        mb={2}
        color="primary"
        gutterBottom
      >
        Available Job Openings
      </Typography>
      <Typography variant="h6" color="text.secondary" textAlign="center" mb={5}>
        Explore opportunities and grow your career
      </Typography>

      {jobs.length === 0 ? (
        <Card sx={{ textAlign: "center", py: 8, backgroundColor: "#f9f9f9" }}>
          <Work sx={{ fontSize: 80, color: "#ccc", mb: 2 }} />
          <Typography variant="h5" color="text.secondary">
            No jobs available at the moment
          </Typography>
          <Typography color="text.secondary" mt={1}>
            Please check back later!
          </Typography>
        </Card>
      ) : (
        <Stack spacing={3}>
          {jobs.map((job) => {
            const available = getAvailablePositions(job);
            const isClosed = job.isExpired || available <= 0;

            return (
              <Card
                key={job.id}
                elevation={6}
                sx={{
                  borderRadius: 3,
                  transition: "all 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                  },
                  border: isClosed ? "2px solid #ef4444" : "2px solid transparent",
                }}
              >
                <CardContent sx={{ p: 4 }}>
                  <Box display="flex" justifyContent="space-between" alignItems="flex-start">
                    <Box flex={1}>
                      <Typography variant="h5" fontWeight="bold" gutterBottom>
                        {job.title}
                      </Typography>
                      <Typography variant="body1" color="text.secondary" paragraph>
                        {job.description}
                      </Typography>

                      <Stack direction="row" spacing={2} flexWrap="wrap" mt={2} useFlexGap>
                        <Chip
                          icon={<People />}
                          label={`${available} of ${job.positions} positions open`}
                          color={available > 0 ? "primary" : "error"}
                          variant="outlined"
                        />
                        <Chip
                          icon={<AccessTime />}
                          label={new Date(job.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                          variant="outlined"
                        />
                        {isClosed && (
                          <Chip label="CLOSED" color="error" sx={{ fontWeight: "bold" }} />
                        )}
                      </Stack>
                    </Box>

                    <Box ml={4} textAlign="right">
                      <Button
                        variant="contained"
                        size="large"
                        disabled={isClosed}
                        onClick={() => applyJob(job.id)}
                        sx={{
                          px: 4,
                          py: 1.5,
                          borderRadius: 3,
                          fontSize: "1.1rem",
                          background: isClosed ? "#ccc" : "linear-gradient(45deg, #667eea, #764ba2)",
                          boxShadow: "0 8px 20px rgba(102, 126, 234, 0.4)",
                          "&:hover": {
                            transform: "translateY(-3px)",
                            boxShadow: "0 12px 28px rgba(102, 126, 234, 0.5)",
                          },
                          "&:disabled": {
                            background: "#e0e0e0",
                            color: "#999",
                          },
                        }}
                      >
                        {isClosed ? "Closed" : available > 0 ? "Apply Now" : "Full"}
                      </Button>
                    </Box>
                  </Box>

                  {job.filledPositions > 0 && (
                    <>
                      <Divider sx={{ my: 3 }} />
                      <Box textAlign="center">
                        <Typography variant="body2" color="success.main" fontWeight="bold">
                          {job.filledPositions} candidate(s) already hired
                        </Typography>
                      </Box>
                    </>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </Stack>
      )}
    </Box>
  );
};

export default JobListing;
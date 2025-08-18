import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Divider,
  Paper,
  Avatar,
  IconButton,
  Badge,
  Card,
  CardContent,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { Gauge } from "@mui/x-charts/Gauge";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import EmailIcon from "@mui/icons-material/Email";
import PhoneIcon from "@mui/icons-material/Phone";
import HomeIcon from "@mui/icons-material/Home";
import SchoolIcon from "@mui/icons-material/School";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import BloodtypeIcon from "@mui/icons-material/Bloodtype";
import FavoriteIcon from "@mui/icons-material/Favorite";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EventIcon from "@mui/icons-material/Event";
import CampaignIcon from "@mui/icons-material/Campaign";
import GradeIcon from "@mui/icons-material/Grade";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import { Facebook, Twitter, Instagram, LinkedIn } from "@mui/icons-material";

import { Calendar, momentLocalizer } from "react-big-calendar";
import moment from "moment";
import "react-big-calendar/lib/css/react-big-calendar.css";

import { getDashboardData } from "../../apis/dashboardApi";
import DuesCard from "../../components/dashboard/student/DuesCard";
import NoticeBoard from "../../components/dashboard/student/NoticeBoard";
import AttendanceProgress from "../../components/dashboard/student/AttendanceProgress";

const StudentDashBoard = () => {
  const [data, setData] = useState(null);
  useEffect(() => {
    (async () => {
      try {
        const res = await getDashboardData();
        if (res.success) {
          setData(res.data);
        }
      } catch (err) {
        console.error(err.message);
      }
    })();
  }, []);
  if (!data) return <h1>Loading...</h1>;

  const personalDetails = {
    fatherName: "Mr. Rajesh Rout",
    motherName: "Mrs. Sushma Rout",
    address: {
      street: "123 GEC Lane",
      city: "Bhubaneswar",
      state: "Odisha",
      postalCode: "751003",
      country: "India",
    },
    hobbies: ["Reading", "Coding", "Cricket"],
    bloodGroup: "B+",
    dob: "2003-05-15",
    academicHistory: [
      {
        level: "10th",
        institution: "XYZ High School",
        boardOrUniversity: "BSE Odisha",
        yearOfPassing: 2018,
        marksObtained: 85,
        subjects: ["Math", "Science", "English"],
      },
      {
        level: "12th",
        institution: "ABC Jr College",
        boardOrUniversity: "CHSE Odisha",
        yearOfPassing: 2020,
        marksObtained: 87,
        subjects: ["Physics", "Chemistry", "Math"],
      },
    ],
  };

  // ===== Calendar Data =====
  const localizer = momentLocalizer(moment);
  const holidays = [
    {
      title: "Republic Day",
      start: new Date(2025, 0, 26),
      end: new Date(2025, 0, 26),
    },
    { title: "Holi", start: new Date(2025, 2, 17), end: new Date(2025, 2, 17) },
    {
      title: "Independence Day",
      start: new Date(2025, 7, 15),
      end: new Date(2025, 7, 15),
    },
  ];

  return (
    <Box sx={{ px: 4, pb: 4 }}>
      {/* Header */}
      <div className="py-3 w-full flex items-center justify-between">
        <h3 className="text-[20px] font-semibold">
          As a Student {data?.student?.data}
        </h3>
        <div className="flex items-center gap-x-7 ">
          <IconButton aria-label="notifications">
            <Badge badgeContent={10} color="secondary">
              <NotificationsActiveIcon />
            </Badge>
          </IconButton>
          <Avatar src="chandan.jpg" alt="Profile photo" />
        </div>
      </div>

      <div className="my-2 text-sm text-gray-600">
        <p>Dashboard / Profile</p>
      </div>

      {/* Profile Section */}
      <Paper
        elevation={2}
        className="p-6 flex flex-col md:flex-row justify-between items-center gap-4"
      >
        <div className="flex flex-col w-full md:w-[65%] gap-4">
          <div className=" flex gap-x-3 items-center">
            <Avatar
              sx={{ width: 100, height: 100 }}
              src="chandan.jpg"
              alt="Profile Picture"
            />
            <div>
              <div className="flex items-center gap-x-2">
                <Typography variant="h5" fontWeight={600}>
                  Chandan Kumar Rout
                </Typography>
                <Typography
                  sx={{
                    backgroundColor: "green",
                    color: "white",
                    borderRadius: 2,
                    fontSize: 12,
                    px: 2,
                    py: 0.3,
                  }}
                  fontWeight={600}
                >
                  Active
                </Typography>
              </div>
              <Typography variant="body2" className="text-gray-500">
                Reg. No: 21012345678
              </Typography>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <p className="flex items-center gap-1">
                <SchoolIcon fontSize="small" /> B.Tech (CSE)
              </p>
              <p className="flex items-center gap-1">
                <CalendarMonthIcon fontSize="small" /> 3rd Year
              </p>
              <p className="flex items-center gap-1">
                <AccountCircleIcon fontSize="small" /> Section A
              </p>
            </div>
            <div className="space-y-1">
              <p className="flex items-center gap-1">
                <EmailIcon fontSize="small" /> chandan@gmail.com
              </p>
              <p className="flex items-center gap-1">
                <PhoneIcon fontSize="small" /> +91 9876543210
              </p>
              <p className="flex items-center gap-1">
                <HomeIcon fontSize="small" /> Bhubaneswar, Odisha
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-6 flex-wrap">
          <AttendanceProgress value={75} max={120} label="Attendance" color="#3b82f6" size={120} />
          <DuesCard />
        </div>
      </Paper>

      {/* Quick Stats */}
      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
        {/* CGPA */}
        <Card
          sx={{
            p: 3,
            cursor: "pointer",
            borderRadius: 2,
            boxShadow: 2,
            background: "rgba(59,130,246,0.15)",
            backdropFilter: "blur(6px)",
            transition: "transform 0.3s ease, boxShadow 0.3s ease",
            "&:hover": {
              transform: "scale(1.01)",
              boxShadow: 5,
            },
          }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-blue-200">
              <GradeIcon fontSize="medium" sx={{ color: "#3b82f6" }} />
            </div>
            <div>
              <Typography variant="subtitle2" fontWeight={700} color="#1e3a8a">
                CGPA
              </Typography>
              <Typography variant="h5" fontWeight={700} color="#1e3a8a">
                8.7 / 10
              </Typography>
            </div>
          </div>
        </Card>

        {/* Credits Earned */}
        <Card
          sx={{
            p: 3,
            cursor: "pointer",
            borderRadius: 2,
            boxShadow: 2,
            background: "rgba(16,185,129,0.15)",
            backdropFilter: "blur(6px)",
            transition: "transform 0.3s ease, boxShadow 0.3s ease",
            "&:hover": {
              transform: "scale(1.01)",
              boxShadow: 5,
            },
          }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-green-200">
              <SchoolIcon fontSize="medium" sx={{ color: "#10b981" }} />
            </div>
            <div>
              <Typography variant="subtitle2" fontWeight={700} color="#065f46">
                Credits Earned
              </Typography>
              <Typography variant="h5" fontWeight={700} color="#065f46">
                98 / 120
              </Typography>
            </div>
          </div>
        </Card>

        {/* Backlogs */}
        <Card
          sx={{
            p: 3,
            cursor: "pointer",
            borderRadius: 2,
            boxShadow: 2,
            background: "rgba(239,68,68,0.15)",
            backdropFilter: "blur(6px)",
            transition: "transform 0.3s ease, boxShadow 0.3s ease",
            "&:hover": {
              transform: "scale(1.01)",
              boxShadow: 5,
            },
          }}
        >
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-full bg-red-200">
              <CampaignIcon fontSize="medium" sx={{ color: "#ef4444" }} />
            </div>
            <div>
              <Typography variant="subtitle2" fontWeight={700} color="#b91c1c">
                Backlogs
              </Typography>
              <Typography variant="h5" fontWeight={700} color="#b91c1c">
                0
              </Typography>
            </div>
          </div>
        </Card>
      </div>

      {/* Upcoming Events */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>
          Upcoming Exams & Submission
        </Typography>
        <Divider className="my-2" />
        <div className="space-y-3">
          <Card className="p-4 shadow-md">
            <Typography className="flex items-center gap-2">
              <EventIcon color="primary" /> Mid-Sem Exam – DBMS
            </Typography>
            <Typography variant="body2" className="text-gray-600">
              Date: 20th Aug 2025 | Time: 10:00 AM
            </Typography>
          </Card>
          <Card className="p-4 shadow-md">
            <Typography className="flex items-center gap-2">
              <EventIcon color="secondary" /> Project Submission – Web Dev
            </Typography>
            <Typography variant="body2" className="text-gray-600">
              Date: 25th Aug 2025 | Time: 5:00 PM
            </Typography>
          </Card>
        </div>
      </div>

      {/* Personal Details Accordion */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>
          Personal Details
        </Typography>
        <Divider className="my-2" />
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Basic Info</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <p>
              <strong>Father:</strong> {personalDetails.fatherName}
            </p>
            <p>
              <strong>Mother:</strong> {personalDetails.motherName}
            </p>
            <p>
              <strong>DOB:</strong>{" "}
              {new Date(personalDetails.dob).toLocaleDateString()}
            </p>
            <p>
              <strong>Blood Group:</strong> {personalDetails.bloodGroup}
            </p>
            <p>
              <strong>Hobbies:</strong> {personalDetails.hobbies.join(", ")}
            </p>
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Address</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {Object.values(personalDetails.address).join(", ")}
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Academic History</Typography>
          </AccordionSummary>
          <AccordionDetails>
            {personalDetails.academicHistory.map((item, idx) => (
              <div key={idx} className="mb-2">
                <p>
                  <strong>{item.level}:</strong> {item.institution} (
                  {item.yearOfPassing})
                </p>
                <p>
                  Marks: {item.marksObtained}% | Subjects:{" "}
                  {item.subjects.join(", ")}
                </p>
              </div>
            ))}
          </AccordionDetails>
        </Accordion>
      </div>

      {/* Holiday Calendar + Social Media */}
      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
        <NoticeBoard />

        <Card className="shadow-md rounded-xl p-4">
          <Typography variant="h6" fontWeight={600}>
            Explore Us
          </Typography>
          <Divider className="my-2" />

          {/* Social Icons */}
          <div className="flex gap-4 justify-center mt-4">
            <IconButton
              color="primary"
              onClick={() => window.open("https://facebook.com", "_blank")}
            >
              <Facebook />
            </IconButton>
            <IconButton
              color="primary"
              onClick={() => window.open("https://twitter.com", "_blank")}
            >
              <Twitter />
            </IconButton>
            <IconButton
              color="primary"
              onClick={() => window.open("https://instagram.com", "_blank")}
            >
              <Instagram />
            </IconButton>
            <IconButton
              color="primary"
              onClick={() => window.open("https://linkedin.com", "_blank")}
            >
              <LinkedIn />
            </IconButton>
          </div>

          {/* Video Section */}
          <div className="mt-6 w-full">
            <iframe
              title="Institution Video"
              width="100%"
              height="220"
              src="https://www.youtube.com/embed/8XIM3aQ-gn0"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </Card>
      </div>
    </Box>
  );
};

export default StudentDashBoard;

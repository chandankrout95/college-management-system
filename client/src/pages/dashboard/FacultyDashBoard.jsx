import React, { useState } from "react";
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
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import EventIcon from "@mui/icons-material/Event";
import CampaignIcon from "@mui/icons-material/Campaign";
import GradeIcon from "@mui/icons-material/Grade";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import WarningIcon from "@mui/icons-material/Warning";
import { Facebook, Twitter, Instagram, LinkedIn } from "@mui/icons-material";
import EventSocial from "../../components/dashboard/EventSocial";

const FacultyDashBoard = () => {
  // Dummy data
  const data = {
    faculty: {
      notifications: Array(5).fill("Notification"),
      courses: 5,
      studentsMentored: 40,
      rating: 4.7,
      pendingTasks: 3,
      upcomingEvents: [
        { title: "Submit Grades – DBMS", date: "2025-08-20", time: "10:00 AM" },
        { title: "Prepare Lecture – AI", date: "2025-08-25", time: "2:00 PM" },
        { title: "Department Meeting", date: "2025-08-28", time: "11:00 AM" },
      ],
    },
    facultyDetails: {
      name: "Dr. Chandan Kumar Rout",
      fatherName: "Mr. Rajesh Rout",
      motherName: "Mrs. Sushma Rout",
      address: "123 GEC Lane, Bhubaneswar, Odisha, India",
      email: "chandan.faculty@gmail.com",
      phone: "+91 9876543210",
      department: "CSE",
      dob: "1980-01-01",
    },
  };

  const personalDetails = data.facultyDetails;

  return (
    <Box sx={{ px: 4, pb: 4 }}>
      {/* Header */}
      <div className="py-3 w-full flex items-center justify-between">
        <h3 className="text-[20px] font-semibold">Faculty Dashboard</h3>
        <div className="flex items-center gap-x-7">
          <IconButton aria-label="notifications">
            <Badge
              badgeContent={data.faculty.notifications.length}
              color="secondary"
            >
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
          <div className="flex gap-x-3 items-center">
            <Avatar
              sx={{ width: 100, height: 100 }}
              src="chandan.jpg"
              alt="Profile Picture"
            />
            <div>
              <div className="flex items-center gap-x-2">
                <Typography variant="h5" fontWeight={600}>
                  {personalDetails.name}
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
                Faculty ID: 12345
              </Typography>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <p className="flex items-center gap-1">
                <SchoolIcon fontSize="small" /> {personalDetails.department}{" "}
                Department
              </p>
              <p className="flex items-center gap-1">
                <CalendarMonthIcon fontSize="small" /> DOB:{" "}
                {new Date(personalDetails.dob).toLocaleDateString()}
              </p>
            </div>
            <div className="space-y-1">
              <p className="flex items-center gap-1">
                <EmailIcon fontSize="small" /> {personalDetails.email}
              </p>
              <p className="flex items-center gap-1">
                <PhoneIcon fontSize="small" /> {personalDetails.phone}
              </p>
              <p className="flex items-center gap-1">
                <HomeIcon fontSize="small" /> {personalDetails.address}
              </p>
            </div>
          </div>
        </div>

        {/* Faculty Metrics */}
        {/* Faculty Metrics */}
        {/* Faculty Metrics */}
        <div className="flex flex-wrap gap-6 mt-4">
  {/* Today's Classes */}
  <Card
    sx={{
      flex: 1,
      p: 6,
      cursor: "pointer",
      borderRadius: 2,
      boxShadow: 2,
      transform: "scale(1)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      "&:hover": {
        transform: "scale(1.01)",
        boxShadow: 3,
      },
      background: "rgba(59,130,246,0.05)", // blue
      backdropFilter: "blur(8px)",
    }}
  >
    <div className="flex items-center gap-4">
      <CalendarMonthIcon fontSize="large" sx={{ color: "#3b82f6" }} />
      <div>
        <Typography variant="h6" fontWeight={600} color="#1e3a8a">
          Today's Classes
        </Typography>
        <Typography variant="h3" fontWeight={700} color="#1e3a8a">
          {data.faculty.todaysClasses || 3}
        </Typography>
      </div>
    </div>
  </Card>

  {/* Pending Approvals */}
  <Card
    sx={{
      flex: 1,
      p: 6,
      cursor: "pointer",
      borderRadius: 2,
      boxShadow: 2,
      transform: "scale(1)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      "&:hover": {
        transform: "scale(1.01)",
        boxShadow: 3,
      },
      background: "rgba(245,158,11,0.05)", // orange
      backdropFilter: "blur(8px)",
    }}
  >
    <div className="flex items-center gap-4">
      <WarningIcon fontSize="large" sx={{ color: "#f59e0b" }} />
      <div>
        <Typography variant="h6" fontWeight={600} color="#b45309">
          Pending Approvals
        </Typography>
        <Typography variant="h3" fontWeight={700} color="#b45309">
          {data.faculty.pendingApprovals || 2}
        </Typography>
      </div>
    </div>
  </Card>
</div>

      </Paper>

      {/* Quick Stats */}
     <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
  {/* Feedback Rating */}
  <Card
    sx={{
      p: 3,
      cursor: "pointer",
      borderRadius: 2,
      boxShadow: 2,
      background: "rgba(59,130,246,0.15)",
      backdropFilter: "blur(6px)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      "&:hover": {
        transform: "scale(1.02)",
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
          Feedback Rating
        </Typography>
        <Typography variant="h5" fontWeight={700} color="#1e3a8a">
          {data.faculty.rating} / 5
        </Typography>
      </div>
    </div>
  </Card>

  {/* Total Courses */}
  <Card
    sx={{
      p: 3,
      cursor: "pointer",
      borderRadius: 2,
      boxShadow: 2,
      background: "rgba(16,185,129,0.15)",
      backdropFilter: "blur(6px)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      "&:hover": {
        transform: "scale(1.02)",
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
          Total Courses
        </Typography>
        <Typography variant="h5" fontWeight={700} color="#065f46">
          {data.faculty.courses}
        </Typography>
      </div>
    </div>
  </Card>

  {/* Assigned Students */}
  <Card
    sx={{
      p: 3,
      cursor: "pointer",
      borderRadius: 2,
      boxShadow: 2,
      background: "rgba(234,179,8,0.15)",
      backdropFilter: "blur(6px)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      "&:hover": {
        transform: "scale(1.02)",
        boxShadow: 5,
      },
    }}
  >
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-full bg-yellow-200">
        <AccountCircleIcon fontSize="medium" sx={{ color: "#f59e0b" }} />
      </div>
      <div>
        <Typography variant="subtitle2" fontWeight={700} color="#b45309">
          Assigned Students
        </Typography>
        <Typography variant="h5" fontWeight={700} color="#b45309">
          {data.faculty.studentsMentored}
        </Typography>
      </div>
    </div>
  </Card>

  {/* Pending Tasks */}
  <Card
    sx={{
      p: 3,
      cursor: "pointer",
      borderRadius: 2,
      boxShadow: 2,
      background: "rgba(239,68,68,0.15)",
      backdropFilter: "blur(6px)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      "&:hover": {
        transform: "scale(1.02)",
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
          Pending Tasks
        </Typography>
        <Typography variant="h5" fontWeight={700} color="#b91c1c">
          {data.faculty.pendingTasks}
        </Typography>
      </div>
    </div>
  </Card>
</div>


      {/* Upcoming Events */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>
          Upcoming Exams / Tasks
        </Typography>
        <Divider className="my-2" />
        <div className="space-y-3">
          {data.faculty.upcomingEvents.map((event, idx) => (
            <Card key={idx} className="p-4 shadow-md">
              <Typography className="flex items-center gap-2">
                <EventIcon color="primary" /> {event.title}
              </Typography>
              <Typography variant="body2" className="text-gray-600">
                Date: {new Date(event.date).toLocaleDateString()} | Time:{" "}
                {event.time}
              </Typography>
            </Card>
          ))}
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
              <strong>Department:</strong> {personalDetails.department}
            </p>
          </AccordionDetails>
        </Accordion>
        <Accordion>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography>Contact Info</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <p>
              <strong>Email:</strong> {personalDetails.email}
            </p>
            <p>
              <strong>Phone:</strong> {personalDetails.phone}
            </p>
            <p>
              <strong>Address:</strong> {personalDetails.address}
            </p>
          </AccordionDetails>
        </Accordion>
      </div>

      <EventSocial />
    </Box>
  );
};

export default FacultyDashBoard;

import React from "react";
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
  LinearProgress,
} from "@mui/material";
import {
  NotificationsActive as NotificationsActiveIcon,
  People as PeopleIcon,
  School as SchoolIcon,
  Event as EventIcon,
  Campaign as CampaignIcon,
  Grade as GradeIcon,
  CalendarMonth as CalendarMonthIcon,
  Home as HomeIcon,
  Email as EmailIcon,
  Phone as PhoneIcon,
} from "@mui/icons-material";
import WarningIcon from "@mui/icons-material/Warning";
import EventSocial from "../../components/dashboard/EventSocial";

const PrincipalDashBoard = () => {
  const data = {
    principal: {
      notifications: [
        "New faculty joined",
        "Exam schedule released",
        "Parent meeting scheduled",
        "Annual report submitted",
        "Library renovation completed",
      ],
      totalStudents: 450,
      totalFaculty: 35,
      totalCourses: 20,
      studentsPresentToday: 380,
      facultyPresentToday: 30,
      todaysClasses: 6,
      topStudents: [
        { name: "Amit Kumar", grade: "A+" },
        { name: "Neha Sinha", grade: "A+" },
        { name: "Rohit Das", grade: "A" },
      ],
      topFaculty: [
        { name: "Dr. Ramesh Gupta", rating: 4.9 },
        { name: "Prof. Sunita Sharma", rating: 4.8 },
      ],
      upcomingEvents: [
        { title: "Staff Meeting", date: "2025-08-22", time: "10:00 AM" },
        { title: "Parent-Teacher Meeting", date: "2025-08-25", time: "2:00 PM" },
        { title: "Semester Exams Begin", date: "2025-09-01", time: "9:00 AM" },
      ],
    },
    principalDetails: {
      name: "Dr. Chandan Kumar Rout",
      email: "principal@college.edu",
      phone: "+91 9876543210",
      address: "123 GEC Lane, Bhubaneswar, Odisha, India",
      dob: "1975-05-10",
      department: "Administration",
    },
  };

  const { principal, principalDetails } = data;

  return (
    <Box sx={{ px: 4, pb: 4 }}>
      {/* Header */}
      <div className="py-3 w-full flex items-center justify-between">
        <h3 className="text-[20px] font-semibold">Principal Dashboard</h3>
        <div className="flex items-center gap-x-7">
          <IconButton aria-label={`You have ${principal.notifications.length} notifications`}>
            <Badge badgeContent={principal.notifications.length} color="secondary">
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
                  {principalDetails.name}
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
                Principal ID: 1001
              </Typography>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
              <p className="flex items-center gap-1">
                <SchoolIcon fontSize="small" /> {principalDetails.department} Department
              </p>
              <p className="flex items-center gap-1">
                <CalendarMonthIcon fontSize="small" /> DOB:{" "}
                {new Date(principalDetails.dob).toLocaleDateString()}
              </p>
            </div>
            <div className="space-y-1">
              <p className="flex items-center gap-1">
                <EmailIcon fontSize="small" /> {principalDetails.email}
              </p>
              <p className="flex items-center gap-1">
                <PhoneIcon fontSize="small" /> {principalDetails.phone}
              </p>
              <p className="flex items-center gap-1">
                <HomeIcon fontSize="small" /> {principalDetails.address}
              </p>
            </div>
          </div>
        </div>
      </Paper>

      {/* Quick Stats Cards */}
  <div className="mt-6 grid grid-cols-1 md:grid-cols-4 gap-3">
  {/* Total Students */}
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
        transform: "scale(1.01)",
        boxShadow: 5,
      },
    }}
  >
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-full bg-blue-200">
        <PeopleIcon fontSize="medium" sx={{ color: "#3b82f6" }} />
      </div>
      <div>
        <Typography variant="subtitle2" fontWeight={700} color="#1e3a8a">
          Total Students
        </Typography>
        <Typography variant="h5" fontWeight={700} color="#1e3a8a">
          {principal.totalStudents}
        </Typography>
      </div>
    </div>
  </Card>

  {/* Total Faculty */}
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
          Total Faculty
        </Typography>
        <Typography variant="h5" fontWeight={700} color="#065f46">
          {principal.totalFaculty}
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
      background: "rgba(234,179,8,0.15)",
      backdropFilter: "blur(6px)",
      transition: "transform 0.3s ease, box-shadow 0.3s ease",
      "&:hover": {
        transform: "scale(1.01)",
        boxShadow: 5,
      },
    }}
  >
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-full bg-yellow-200">
        <GradeIcon fontSize="medium" sx={{ color: "#f59e0b" }} />
      </div>
      <div>
        <Typography variant="subtitle2" fontWeight={700} color="#b45309">
          Total Courses
        </Typography>
        <Typography variant="h5" fontWeight={700} color="#b45309">
          {principal.totalCourses}
        </Typography>
      </div>
    </div>
  </Card>

  {/* Pending Approvals */}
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
        transform: "scale(1.01)",
        boxShadow: 5,
      },
    }}
  >
    <div className="flex items-center gap-3">
      <div className="p-2 rounded-full bg-red-200">
        <WarningIcon fontSize="medium" sx={{ color: "#ef4444" }} />
      </div>
      <div>
        <Typography variant="subtitle2" fontWeight={700} color="#b91c1c">
          Pending Approvals
        </Typography>
        <Typography variant="h5" fontWeight={700} color="#b91c1c">
          {principal.pendingApprovals || 0}
        </Typography>
      </div>
    </div>
  </Card>
</div>




      {/* Today's Attendance */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>Today's Attendance</Typography>
        <Divider className="my-2" />
        <div className="space-y-4">
          <div>
            <Typography>Students Present: {principal.studentsPresentToday} / {principal.totalStudents}</Typography>
            <LinearProgress
              variant="determinate"
              value={(principal.studentsPresentToday / principal.totalStudents) * 100}
              sx={{ height: 15, borderRadius: 5 }}
            />
          </div>
          <div>
            <Typography>Faculty Present: {principal.facultyPresentToday} / {principal.totalFaculty}</Typography>
            <LinearProgress
              variant="determinate"
              value={(principal.facultyPresentToday / principal.totalFaculty) * 100}
              sx={{
                height: 15,
                borderRadius: 5,
                backgroundColor: "rgba(16,185,129,0.2)",
                "& .MuiLinearProgress-bar": { backgroundColor: "#10b981" }
              }}
            />
          </div>
        </div>
      </div>

      {/* Top Performing Students / Faculty */}
    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
  {/* Top Performing Students */}
  <Card
    className="p-6 shadow-lg rounded-2xl transform transition duration-300 hover:scale-105"
    sx={{
    p: 6,
    borderRadius: 4,
    boxShadow: 3,
    background: "linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)", color: "white",
    transform: "scale(1)",
    transition: "transform 0.3s",
    "&:hover": {
      transform: "scale(1.01)"
    },
  }}
    // sx={{ background: "linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)", color: "white" }}
  >
    <div className="flex items-center gap-3 mb-4">
      <SchoolIcon fontSize="large" sx={{ color: "yellow", fontSize: 32 }} />
      <Typography variant="h5" fontWeight={700}>
        Top Performing Students
      </Typography>
    </div>
    <Divider sx={{ borderColor: "rgba(255,255,255,0.5)", mb: 2 }} />
    <div className="space-y-2">
      {principal.topStudents.map((s, idx) => (
        <div key={idx} className="flex items-center justify-between">
          <Typography variant="subtitle1" fontWeight={600} sx={{ color: "white" }}>
            <span className="mr-2">⭐</span> {s.name}
          </Typography>
          <Typography variant="subtitle2" fontWeight={700} sx={{ color: "yellow" }}>
            {s.grade}
          </Typography>
        </div>
      ))}
    </div>
  </Card>

  {/* Top Rated Faculty */}
  <Card
    className="p-6 shadow-lg rounded-2xl transform transition duration-300 hover:scale-105"
    sx={{
    p: 6,
    borderRadius: 4,
    boxShadow: 3,
    background: "linear-gradient(135deg, #10b981 0%, #34d399 100%)", color: "white",
    transform: "scale(1)",
    transition: "transform 0.3s",
    "&:hover": {
      transform: "scale(1.01)"
    },
  }}
    // sx={{ background: "linear-gradient(135deg, #10b981 0%, #34d399 100%)", color: "white" }}
  >
    <div className="flex items-center gap-3 mb-4">
      <PeopleIcon fontSize="large" sx={{ color: "yellow", fontSize: 32 }} />
      <Typography variant="h5" fontWeight={700}>
        Top Rated Faculty
      </Typography>
    </div>
    <Divider sx={{ borderColor: "rgba(255,255,255,0.5)", mb: 2 }} />
    <div className="space-y-2">
      {principal.topFaculty.map((f, idx) => (
        <div key={idx} className="flex items-center justify-between">
          <Typography variant="subtitle1" fontWeight={600} sx={{ color: "white" }}>
            <PeopleIcon fontSize="small" className="mr-1" /> {f.name}
          </Typography>
          <Typography variant="subtitle2" fontWeight={700} sx={{ color: "yellow" }}>
            {f.rating}⭐
          </Typography>
        </div>
      ))}
    </div>
  </Card>
</div>


      {/* Upcoming Events */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>Upcoming Events</Typography>
        <Divider className="my-2" />
        <div className="space-y-3">
          {principal.upcomingEvents.map((event, idx) => (
            <Card key={idx} className="p-4 shadow-md rounded-xl">
              <Typography className="flex items-center gap-2"><EventIcon color="primary" /> {event.title}</Typography>
              <Typography variant="body2" className="text-gray-600">
                Date: {new Date(event.date).toLocaleDateString()} | Time: {event.time}
              </Typography>
            </Card>
          ))}
        </div>
      </div>

      {/* Social / Event */}
      <EventSocial />
    </Box>
  );
};

export default PrincipalDashBoard;

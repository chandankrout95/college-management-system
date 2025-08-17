import React,{useState, useEffect} from 'react';
import {
  Box,
  Typography,
  Divider,
  Paper,
  LinearProgress,
  Avatar,
  IconButton,
  Badge,
} from '@mui/material';
import { GaugeContainer, GaugeReferenceArc, GaugeValueArc, useGaugeState } from '@mui/x-charts/Gauge';
import { Gauge } from '@mui/x-charts/Gauge';
import { PieChart } from '@mui/x-charts/PieChart';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import HomeIcon from '@mui/icons-material/Home';
import SchoolIcon from '@mui/icons-material/School';
import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
import BloodtypeIcon from '@mui/icons-material/Bloodtype';
import FavoriteIcon from '@mui/icons-material/Favorite';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import { getDashboardData } from '../../apis/dashboardApi';


function GaugePointer() {
  const { valueAngle, outerRadius, cx, cy } = useGaugeState();

  if (valueAngle === null) {
    return null;
  }

  const target = {
    x: cx + outerRadius * Math.sin(valueAngle),
    y: cy - outerRadius * Math.cos(valueAngle),
  };
  return (
    <g>
      <circle cx={cx} cy={cy} r={5} fill="red" />
      <path
        d={`M ${cx} ${cy} L ${target.x} ${target.y}`}
        stroke="red"
        strokeWidth={3}
      />
    </g>
  );
}


const StudentDashboard = () => {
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
    if(!data) return <h1>Loading...</h1>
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

  function notificationsLabel(count) {
  if (count === 0) {
    return 'no notifications';
  }
  if (count > 99) {
    return 'more than 99 notifications';
  }
  return `${count} notifications`;
}

  return (
    <Box sx={{ px: 4, pb: 4 }}>
      {/* Header */}
      <div className='py-3 w-full flex items-center justify-between'>
        <h3 className='text-[20px] font-semibold'>As a Principal {data?.principal?.data}</h3>
        <div className='flex items-center gap-x-7 '>
            <IconButton aria-label={notificationsLabel(100)}>
                <Badge badgeContent={100} color="secondary">
                    <NotificationsActiveIcon />
                </Badge>
            </IconButton>
            <Avatar src='chandan.jpg' alt='Profile photo'/>
        </div>
      </div>

      <div className='my-2 text-sm text-gray-600'>
        <p>Dashboard / Profile</p>
      </div>

      {/* Profile Section */}
      <Paper elevation={2} className="p-6 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex flex-col w-full md:w-[65%] gap-4">
          <div className=' flex gap-x-3 items-center'>
            <Avatar sx={{ width: 100, height: 100 }} src='chandan.jpg' alt='Profile Picture' />
            <div>
                <div className='flex items-center gap-x-2'>
                    <Typography variant="h5" fontWeight={600}>
                        Chandan Kumar Rout
                    </Typography>
                    <Typography sx={{ backgroundColor:'green' , color: 'white' , borderRadius: 2, fontSize:12, px:2, py:.3}} fontWeight={600}>
                        Active
                    </Typography>
                </div>
                
                <Typography variant="body2" className="text-gray-500">Reg. No: 21012345678</Typography>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="space-y-1">
                <p className="flex items-center gap-1"><SchoolIcon fontSize="small" /> B.Tech (CSE)</p>
                <p className="flex items-center gap-1"><CalendarMonthIcon fontSize="small" /> 3rd Year</p>
                <p className="flex items-center gap-1"><AccountCircleIcon fontSize="small" /> Section A</p>
            </div>
            <div className="space-y-1">
                <p className="flex items-center gap-1"><EmailIcon fontSize="small" /> chandan@gmail.com</p>
                <p className="flex items-center gap-1"><PhoneIcon fontSize="small" /> +91 9876543210</p>
                <p className="flex items-center gap-1"><HomeIcon fontSize="small" /> Bhubaneswar, Odisha</p>
            </div>
          </div>


          <div className='flex gap-6 flex-wrap'>
            {/* Attendance Gauge */}
            <div className="flex flex-col items-center">
              <Gauge
                value={75}
                startAngle={0}
                endAngle={360}
                innerRadius="80%"
                outerRadius="100%"
                width={100}
                height={100}
              />
              <Typography variant="caption" className='mt-1'>Attendance</Typography>
            </div>

            {/* Dues Gauge */}
            <div className="flex flex-col items-center">
              <Gauge
                value={40}
                startAngle={0}
                endAngle={360}
                innerRadius="80%"
                outerRadius="100%"
                width={100}
                height={100}
              />
              <Typography variant="caption" className='mt-1'>Dues</Typography>
            </div>
          </div>
        </div>

        {/* Performance Gauge */}
            <div className="flex-1  flex justify-center items-center flex-col">
                <GaugeContainer
                    // width={120}
                    // height={120}
                    startAngle={-90}
                    endAngle={90}
                    value={88}
                    innerRadius="60%"
                    outerRadius="100%"
                >
                    <GaugeReferenceArc />
                    <GaugeValueArc />
                    <GaugePointer />
                </GaugeContainer>
                <Typography variant="caption" className='mt-1'>Performance</Typography>
            </div>
      </Paper>

      {/* Academic Progress */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>Academic Progress</Typography>
        <Divider className="my-2" />
        <div className="space-y-4 text-sm text-gray-800">
          <div>
            <p>Web Development</p>
            <LinearProgress variant="determinate" value={80} />
          </div>
          <div>
            <p>DSA (Data Structures & Algorithms)</p>
            <LinearProgress variant="determinate" value={65} />
          </div>
          <div>
            <p>DBMS</p>
            <LinearProgress variant="determinate" value={72} />
          </div>
        </div>
      </div>

      {/* Pie Chart Example */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>Subject Focus</Typography>
        <Divider className="my-2" />
        <PieChart
          series={[
            {
              data: [
                { id: 0, value: 40, label: 'Coding' },
                { id: 1, value: 30, label: 'Theory' },
                { id: 2, value: 30, label: 'Projects' },
              ],
            },
          ]}
          width={400}
          height={200}
        />
      </div>

      {/* Personal Details */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>Personal Details</Typography>
        <Divider className="my-2" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
            <p className="flex items-center gap-2"><AccountCircleIcon fontSize="small" /> <strong>Father:</strong> {personalDetails.fatherName}</p>
            <p className="flex items-center gap-2"><AccountCircleIcon fontSize="small" /> <strong>Mother:</strong> {personalDetails.motherName}</p>
            <p className="flex items-center gap-2"><CalendarMonthIcon fontSize="small" /> <strong>DOB:</strong> {new Date(personalDetails.dob).toLocaleDateString()}</p>
            <p className="flex items-center gap-2"><BloodtypeIcon fontSize="small" /> <strong>Blood Group:</strong> {personalDetails.bloodGroup}</p>
            <p className="flex items-center gap-2"><FavoriteIcon fontSize="small" /> <strong>Hobbies:</strong> {personalDetails.hobbies.join(", ")}</p>
            <p className="flex items-center gap-2"><HomeIcon fontSize="small" /> <strong>Address:</strong> {Object.values(personalDetails.address).join(", ")}</p>
        </div>

      </div>

      {/* Academic History Table */}
      <div className="mt-6">
        <Typography variant="h6" fontWeight={600}>Academic History</Typography>
        <Divider className="my-2" />
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border border-gray-300">
            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="px-4 py-2 border">Level</th>
                <th className="px-4 py-2 border">Institution</th>
                <th className="px-4 py-2 border">Board</th>
                <th className="px-4 py-2 border">Year</th>
                <th className="px-4 py-2 border">Marks</th>
                <th className="px-4 py-2 border">Subjects</th>
              </tr>
            </thead>
            <tbody>
              {personalDetails.academicHistory.map((record, index) => (
                <tr key={index} className="border-t">
                  <td className="px-4 py-2 border">{record.level}</td>
                  <td className="px-4 py-2 border">{record.institution}</td>
                  <td className="px-4 py-2 border">{record.boardOrUniversity}</td>
                  <td className="px-4 py-2 border">{record.yearOfPassing}</td>
                  <td className="px-4 py-2 border">{record.marksObtained}%</td>
                  <td className="px-4 py-2 border">{record.subjects.join(", ")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Box>
  );
};

export default StudentDashboard;

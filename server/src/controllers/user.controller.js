import User from "../models/user.model.js";


export const getSidebarOption = async (req, res) => {
  try {
    const role = req.role;
    let menu = [];

    if (role === "student") {
      menu = [
        { category: null, items: ["Dashboard"] },  // Single Dashboard at top
        {
          category: "General",
          items: [
            "View Attendance",
            "View Marks",
            "View Notices",
            "Exam Schedule",
          ],
        },
        {
          category: "Assignments",
          items: ["Download Assignments", "Submit Assignments"],
        },
        {
          category: "Courses",
          items: ["Course Materials", "Online Classes", "Discussion Forum"],
        },
        { category: null, items: ["Profile Settings"] },
      ];
    } else if (role === "faculty") {
      menu = [
        { category: null, items: ["Dashboard"] },
        {
          category: "General",
          items: ["View Students", "Approve Leave Requests", "Discussion Forum"],
        },
        {
          category: "Uploads",
          items: ["Upload Marks", "Upload Attendance", "Upload Assignments"],
        },
        {
          category: "Notices",
          items: ["Create Notices", "Exam Invigilation Duty", "Course Management"],
        },
        { category: null, items: ["Profile Settings"] },
      ];
    } else if (role === "principal") {
      menu = [
        { category: null, items: ["Dashboard"] },
        {
          category: "General",
          items: ["System Settings"],
        },
        {
          category: "Management",
          items: ["Manage Faculty", "Manage Students", "Send Announcements", "Approve Results"],
        },
        {
          category: "Reports & Analytics",
          items: ["View Reports", "Finance Dashboard", "Performance Analytics"],
        },
        {
          category: "Events",
          items: ["Event Management"],
        },
        { category: null, items: ["Profile Settings"] },
      ];
    } else if (role === "admin") {
      menu = [
        { category: null, items: ["Dashboard"] },
        {
          category: "User & Role Management",
          items: ["User Management", "Role Management"],
        },
        {
          category: "System",
          items: [
            "System Logs",
            "Database Backup",
            "Security Settings",
            "Payment Gateway Settings",
            "App Configuration",
            "API Monitoring",
            "Audit Reports",
          ],
        },
        { category: null, items: ["Profile Settings"] },
      ];
    }

    return res.json({ success: true, data: menu });
  } catch (error) {
    console.error("Can't get sidebar options:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

export const getDashboardData = async (req, res) => {
  try {
    const id = req.id;
    const role = req.role;

    let data = {
      common: {
        notifications: [], 
        profile: await User.findById(id).select("name email role"),
      },
    };

    if (role === "student") {
      data.student = {
        data: 'All student data.'
        // attendance: await Attendance.find({ student: id }),
        // personalDetails: await StudentDetails.findOne({ user: id }),
      };
    }

    if (role === "faculty") {
      data.faculty = {
        data: 'All faculty data.'
        // personalDetails: await FacultyDetails.findOne({ user: id }),
        // subjects: await Subject.find({ faculty: id }),
      };
    }

    if (role === "principal") {
      data.principal = {
        data: 'All principal data.'
        // totalStudents: await User.countDocuments({ role: "student" }),
        // totalFaculty: await User.countDocuments({ role: "faculty" }),
        // analytics: {
        //   attendanceStats: await Attendance.aggregate([
        //     { $group: { _id: "$status", count: { $sum: 1 } } },
        //   ]),
        // },
      };
    }

    res.status(200).json({ success: true, data });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


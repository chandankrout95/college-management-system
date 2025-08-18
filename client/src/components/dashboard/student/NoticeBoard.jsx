import { Card, CardContent, Typography, Divider, List, ListItem, ListItemText } from "@mui/material";
import { Event } from "@mui/icons-material";

const NoticeBoard = () => {
  const notices = [
    { date: "20 Aug 2025", title: "Independence Day Celebration", detail: "Flag hoisting at 9:00 AM, Main Ground." },
    { date: "25 Aug 2025", title: "Semester Exam Starts", detail: "Theory exams for all departments." },
    { date: "01 Sep 2025", title: "Cultural Fest", detail: "Join us for music, dance & drama events." },
  ];

  return (
    <Card className="shadow-lg rounded-xl p-4 bg-gradient-to-r from-blue-50 to-indigo-100">
      <Typography variant="h6" fontWeight={600} className="flex items-center gap-2">
        <Event /> Upcoming Events
      </Typography>
      <Divider className="my-2" />

      <CardContent className="max-h-[250px] overflow-y-auto">
        <List>
          {notices.map((n, idx) => (
            <ListItem key={idx} className="mb-2 rounded-lg hover:bg-white/60 transition">
              <ListItemText
                primary={<span className="font-semibold text-indigo-700">{n.title}</span>}
                secondary={
                  <>
                    <span className="text-gray-600">{n.date}</span>
                    <br />
                    <span className="text-gray-500 text-sm">{n.detail}</span>
                  </>
                }
              />
            </ListItem>
          ))}
        </List>
      </CardContent>
    </Card>
  );
};

export default NoticeBoard;

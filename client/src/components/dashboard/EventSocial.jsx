import React from "react";
import { Card, Typography, Divider, IconButton } from "@mui/material";
import { Facebook, Twitter, Instagram, LinkedIn } from "@mui/icons-material";
import NoticeBoard from "./student/NoticeBoard"; 


const EventSocial = () => {
  return (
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
  )
}

export default EventSocial
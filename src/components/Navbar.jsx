import React from "react";
import { Typography } from "@mui/material";

const Navbar = ({ count }) => {
  return (
    <>
      <Typography variant="h4" align="center" gutterBottom>
        Project Management
      </Typography>

      <Typography align="center" color="textSecondary">
        Currently {count} task(s) pending
      </Typography>
    </>
  );
};

export default Navbar;

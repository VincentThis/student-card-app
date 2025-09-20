import React from "react";
import { Card, CardContent, Typography, Avatar } from "@mui/material";

function App() 
{
  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <Card sx={{ maxWidth: 345, padding: 2, boxShadow: 3 }}>
        <Avatar
          alt="Student"
          src="https://via.placeholder.com/150"
          sx={{ width: 100, height: 100, margin: "0 auto" }}
        />
        <CardContent>
          <Typography gutterBottom variant="h5" component="div" align="center">
            Raven Vincent Pangilinan
          </Typography>
          <Typography variant="body2" color="text.secondary" align="center">
            📚 BSIT-III <br />
            ✉ ravenvincent@email.com <br />
            📞 0912-345-6789
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}

export default App;

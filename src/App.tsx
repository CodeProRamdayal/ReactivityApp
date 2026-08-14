import { List, ListItemText, Typography } from "@mui/material";
import axios from "axios";
import { useEffect, useState } from "react";

function App() {
  const [activities, setActivities] = useState<Activity[]>([]);

  useEffect(() => {
    axios
      .get<Activity[]>("https://localhost:4000/api/v1/activities")
      .then((response) => setActivities(response.data));
    // Clean up code
    return () => {};
  }, []);

  return (
    <>
      <Typography variant="h2"> Reactivities</Typography>
      <List>
        {activities.map((activity: Activity) => (
          <ListItemText key={activity.id}> {activity?.title} </ListItemText>
        ))}
      </List>
    </>
  );
}

export default App;

import {
  Box,
  Button,
  Card,
  CardActions,
  CardContent,
  Chip,
  Typography,
} from "@mui/material";
import { useActivities } from "../../../lib/hooks/useActivities";

type Props = {
  activity: Activity;
  selectActivity: (id: string) => void;
};

function ActivityCard(props: Props) {
  const { activity, selectActivity } = props;
  const { deleteActivity } = useActivities();
  const handleDelete = async (id: string) => {
    await deleteActivity.mutateAsync(id as string);
  };
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardContent>
        <Typography variant="h5">{activity.title}</Typography>
        <Typography sx={{ color: "text.secondary" }}>
          {activity.date}
        </Typography>
        <Typography variant="body2">{activity.description}</Typography>
        <Typography variant="subtitle1">
          {activity.city} / {activity.venue}
        </Typography>
      </CardContent>
      <CardActions
        sx={{ display: "flex", justifyContent: "space-between", pb: 2 }}
      >
        <Chip label={activity.category} variant="outlined" />
        <Box sx={{ display: "flex", gap: 3 }}>
          <Button
            size="medium"
            variant="contained"
            onClick={() => selectActivity(activity.id)}
          >
            View
          </Button>
          <Button
            size="medium"
            color="error"
            variant="contained"
            onClick={() => handleDelete(activity.id)}
            disabled={deleteActivity.isPending}
          >
            Delete
          </Button>
        </Box>
      </CardActions>
    </Card>
  );
}

export default ActivityCard;

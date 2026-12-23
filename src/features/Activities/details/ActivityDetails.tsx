import {
  Button,
  Card,
  CardActions,
  CardContent,
  CardMedia,
  Typography,
} from "@mui/material";
import { eventImages } from "../../../lib/type/eventImgaeURl";

type Props = {
  activity: Activity;
  cancelActivity: () => void;
  openForm: (id: string) => void;
};
function ActivityDetails(props: Props) {
  const { activity, cancelActivity, openForm } = props;
  return (
    <Card sx={{ borderRadius: 3 }}>
      <CardMedia
        component={"img"}
        image={eventImages[0].url}
        alt={eventImages[0].name}
      />
      <CardContent>
        <Typography variant="h5">{activity.title}</Typography>
        <Typography variant="subtitle1" sx={{ fontWeight: "light" }}>
          {activity.title}
        </Typography>
        <Typography variant="body1">{activity.description}</Typography>
      </CardContent>
      <CardActions>
        <Button color="primary" onClick={() => openForm(activity.id)}>
          Edit
        </Button>
        <Button color="inherit" onClick={cancelActivity}>
          Cancel
        </Button>
      </CardActions>
    </Card>
  );
}

export default ActivityDetails;

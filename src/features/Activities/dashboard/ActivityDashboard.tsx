import { Grid } from "@mui/material";
import ActivityList from "./ActivityList";
import ActivityDetails from "../details/ActivityDetails";
import ActivityFrom from "../form/ActivityFrom";

type Props = {
  activities: Activity[];
  selectActivity: (id: string) => void;
  cancelActivity: () => void;
  selectedActivity?: Activity;
  openForm: (id: string) => void;
  closeForm: () => void;
  editMode: boolean;
};
function ActivityDashboard(props: Props) {
  const {
    activities,
    selectActivity,
    selectedActivity,
    cancelActivity,
    closeForm,
    editMode,
    openForm,
  } = props;
  return (
    <Grid container spacing={3}>
      <Grid size={7}>
        <ActivityList activities={activities} selectActivity={selectActivity} />
      </Grid>
      <Grid size={5}>
        {selectedActivity && !editMode && (
          <ActivityDetails
            selectedActivity={selectedActivity}
            cancelActivity={cancelActivity}
            openForm={openForm}
          />
        )}
        {editMode && (
          <ActivityFrom closeFrom={closeForm} activity={selectedActivity} />
        )}
      </Grid>
    </Grid>
  );
}

export default ActivityDashboard;

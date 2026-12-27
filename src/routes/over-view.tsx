import { Box, Card, CardContent, Divider, Typography } from "@mui/material";

export default function OverView() {
  return (
    <>
      <Box className="overview__grid">
        <Card className="overview__card">
          <CardContent>
            <Typography className="overview__card-title" variant="h6">
              Beispielkarte
            </Typography>
            <Divider className="overview__card-divider" />
            <Typography className="overview__card-description">
              Hier stehen später die Details.
            </Typography>
          </CardContent>
        </Card>

        <Card className="overview__card">
          <CardContent>
            <Typography className="overview__card-title" variant="h6">
              Beispielkarte
            </Typography>
            <Typography className="overview__card-description">
              Hier stehen später die Details.
            </Typography>
          </CardContent>
        </Card>
      </Box>
    </>
  );
}

import {
  Box,
  Button,
  MenuItem,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import type { FormEvent } from "react";

export default function CreateView() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);
    console.log(Object.fromEntries(formData.entries()));
  }

  return (
    <Box component="form" className="create-user__form" onSubmit={handleSubmit}>
      <Stack spacing={2}>
        <Typography className="create-user__title" variant="h4" component="h1">
          Neuen Nutzer erstellen
        </Typography>
        <Typography
          className="create-user__description"
          variant="body2"
          color="text.secondary"
        >
          Bitte füllen Sie die Angaben aus, um einen neuen Nutzer anzulegen.
        </Typography>
        <TextField
          label="Vor- und Nachname"
          name="fullName"
          required
          fullWidth
          autoComplete="username"
        />
        <TextField label="Geschlecht" name="gender" select required fullWidth>
          <MenuItem value="female">Webilich</MenuItem>
          <MenuItem value="male">Männlich</MenuItem>
          <MenuItem value="diverse">Divers</MenuItem>
        </TextField>
        <TextField
          label="Geburstdatum"
          name="birthday"
          type="date"
          required
          fullWidth
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          label="Adresse"
          name="address"
          required
          fullWidth
          autoComplete="street-address"
        />
        <TextField
          label="E-Mail Adresse"
          name="email"
          type="email"
          required
          fullWidth
          autoComplete="email"
        />
        <TextField
          label="Telefonnummer"
          name="phoneNumber"
          type="tel"
          required
          fullWidth
          autoComplete="tel"
        />
        <TextField label="Webseite" name="website" type="url" fullWidth />

        <Button
          className="create-user__submit"
          type="submit"
          variant="contained"
        >
          Erstellen
        </Button>
      </Stack>
    </Box>
  );
}

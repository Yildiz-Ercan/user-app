import { Box, Typography } from "@mui/material";

export default function UserManagementLogo() {
  return (
    <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
      <svg
        width="42"
        height="42"
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle cx="23" cy="19" r="9" fill="#60A5FA" />
        <path d="M7 48c0-10 7-16 16-16s16 6 16 16v3H7z" fill="#60A5FA" />
        <circle cx="46" cy="23" r="7" fill="#34D399" />
        <path d="M40 37c3-3 7-4 11-3 5 2 7 6 7 12v3H42" fill="#34D399" />
        <circle cx="49" cy="49" r="9" stroke="#FBBF24" strokeWidth="2" />
        <path
          d="M49 44v10m-4-5h8"
          stroke="#FBBF24"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>

      <Box>
        <Typography variant="h6">Benutzerverwaltung</Typography>
        <Typography variant="caption" color="text.secondary">
          Version 1.0
        </Typography>
      </Box>
    </Box>
  );
}

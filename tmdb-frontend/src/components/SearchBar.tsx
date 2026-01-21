"use client";

import { TextField, Button, Box } from "@mui/material";
import { useState } from "react";

type Props = {
  onSearch: (query: string) => void;
};

export function SearchBar({ onSearch }: Props) {
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  function handleSearch() {
    if (!value.trim()) {
      setError(true);
      return;
    }

    setError(false);
    onSearch(value);
  }

  return (
    <Box sx={{ display: "flex", gap: 2, mb: 4 }}>
      <TextField
        fullWidth
        label="Buscar filme"
        value={value}
        error={error}
        helperText={error ? "Digite o nome de um filme" : ""}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button variant="contained" onClick={handleSearch}>
        Buscar
      </Button>
    </Box>
  );
}

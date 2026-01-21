"use client";

import { Card, CardContent, CardMedia, Typography } from "@mui/material";

type MovieCardProps = {
  title: string;
  imageUrl: string;
};

export function MovieCard({ title, imageUrl }: MovieCardProps) {
  return (
    <Card sx={{ maxWidth: 300 }}>
      <CardMedia
        component="img"
        height="450"
        image={imageUrl}
        alt={title}
      />

      <CardContent>
        <Typography variant="h6">{title}</Typography>
      </CardContent>
    </Card>
  );
}

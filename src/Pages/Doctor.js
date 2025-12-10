import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Grid,
  TextField,
} from "@mui/material";
import "./styles/Doctor.css";

const doctorsData = [
  {
    name: "Dr. John Smith",
    specialty: "Cardiologist",
    contact: "john@example.com",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
  },
  {
    name: "Dr. Jane Doe",
    specialty: "Neurologist",
    contact: "jane@example.com",
    image:
      "https://media.istockphoto.com/id/638647058/photo/we-offer-our-patients-premium-healthcare-here.jpg?s=612x612&w=0&k=20&c=pek5ehwgsZNPemeEh4bObQ1U5DRPEs0WHleosG-daa8=",
  },
  {
    name: "Dr. Robert Brown",
    specialty: "Dermatologist",
    contact: "robert@example.com",
    image:
      "https://www.shutterstock.com/image-photo/portrait-handsome-male-doctor-stethoscope-600nw-2480850611.jpg",
  },
  {
    name: "Dr. John Smith",
    specialty: "Pediatrician",
    contact: "john@example.com",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
  },
  {
    name: "Dr. Jane Doe",
    specialty: "Orthopedic Surgeon",
    contact: "jane@example.com",
    image:
      "https://media.istockphoto.com/id/638647058/photo/we-offer-our-patients-premium-healthcare-here.jpg?s=612x612&w=0&k=20&c=pek5ehwgsZNPemeEh4bObQ1U5DRPEs0WHleosG-daa8=",
  },
  {
    name: "Dr. Robert Brown",
    specialty: "General Practitioner",
    contact: "robert@example.com",
    image:
      "https://www.shutterstock.com/image-photo/portrait-handsome-male-doctor-stethoscope-600nw-2480850611.jpg",
  },
  {
    name: "Dr. John Smith",
    specialty: "Ophthalmologist",
    contact: "john@example.com",
    image:
      "https://static.vecteezy.com/system/resources/thumbnails/026/375/249/small/ai-generative-portrait-of-confident-male-doctor-in-white-coat-and-stethoscope-standing-with-arms-crossed-and-looking-at-camera-photo.jpg",
  },
  {
    name: "Dr. Jane Doe",
    specialty: "Neurologist",
    contact: "jane@example.com",
    image:
      "https://media.istockphoto.com/id/638647058/photo/we-offer-our-patients-premium-healthcare-here.jpg?s=612x612&w=0&k=20&c=pek5ehwgsZNPemeEh4bObQ1U5DRPEs0WHleosG-daa8=",
  },
  {
    name: "Dr. Robert Brown",
    specialty: "Dermatologist",
    contact: "robert@example.com",
    image:
      "https://www.shutterstock.com/image-photo/portrait-handsome-male-doctor-stethoscope-600nw-2480850611.jpg",
  },
];

export default function Doctor() {
  const [search, setSearch] = useState("");

  const filteredDoctors = doctorsData.filter(
    (doc) =>
      doc.name.toLowerCase().includes(search.toLowerCase()) ||
      doc.specialty.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="doctors-container">
      <Typography variant="h4" gutterBottom sx={{ mb: 3 }}>
        Our Doctors
      </Typography>

      <TextField
        label="Search by name or specialty"
        variant="outlined"
        fullWidth
        margin="normal"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Grid container spacing={3}>
        {filteredDoctors.map((doctor, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Card className="doctor-card">
              <CardMedia
                component="img"
                height="200"
                image={doctor.image}
                alt={doctor.name}
              />
              <CardContent>
                <Typography variant="h6">{doctor.name}</Typography>
                <Typography color="textSecondary">
                  {doctor.specialty}
                </Typography>
                <Typography color="textSecondary">{doctor.contact}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
}

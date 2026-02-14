import React, { useState } from "react";
import { TextField, Button, Stack } from "@mui/material";

const AddTask = ({ addTask }) => {
  const [task, setTask] = useState("");
  const [description, setDescription] = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
 console.log(task, description);
  };

  return (
    <form onSubmit={handleAdd}>
      <Stack spacing={2} mt={3}>
        <TextField
          value={task}
          onChange={(e) => setTask(e.target.value)}
          label="Enter Task Title"
          fullWidth
        />

        <TextField
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          label="Enter Task Description"
          fullWidth
        />

        <Button type="submit" variant="contained">
          Add Task
        </Button>
      </Stack>
    </form>
  );
};

export default AddTask;

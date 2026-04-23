import axios from "axios";

const API_URL = "http://localhost:5050/api/jerseys";

// READ
export const getJerseys = () => axios.get(API_URL);

// CREATE
export const createJersey = (data) => axios.post(API_URL, data);

// UPDATE
export const updateJersey = (id, data) =>
  axios.put(`${API_URL}/${id}`, data);

// DELETE
export const deleteJersey = (id) =>
  axios.delete(`${API_URL}/${id}`);
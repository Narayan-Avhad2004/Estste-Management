import axios from "axios";

const API_URL = "http://localhost:8085/api/enquiry";

const saveEnquiry = (enquiry) => {
  return axios.post(API_URL, enquiry);
};

export default {
  saveEnquiry
};

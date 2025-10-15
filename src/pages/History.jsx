import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import { deleteResumeAPI, getAllResumesAPI } from '../service/allAPI';

function History() {
  const [resumes, setResumes] = useState([]);

  // Fetch all resumes on component mount
  const getAllResume = async () => {
    try {
      const result = await getAllResumesAPI();
      if (result?.status === 200) {
        setResumes(result.data); // assuming result.data is the array of resumes
      } else {
        console.error("Failed to fetch resumes");
      }
    } catch (error) {
      console.error("Error fetching resumes:", error);
    }
  };

  const deleteResume = async (id)=>{
    const result = await deleteResumeAPI(id)
    console.log(result);
    getAllResume()
  }

  useEffect(() => {
    getAllResume();
  }, []);


  return (
    <div>
      <h1 className='text-center mt-5'>Download Resume History</h1>
      <Link to={"/"} style={{ marginTop: "-50px" }} className="float-end me-5">BACK</Link>

      <Box component="section" className='container-fluid'>
        <div className='row mt-5'>

          {resumes.length > 0 ? (
            resumes.map((item, index) => (
              <div className='col-md-4 mb-4' key={index}>
                <Paper elevation={3} sx={{ p: 2, textAlign: "center", padding: "30px" }}>
                  <div className='d-flex align-items-center justify-content-between'>
                    <h6>Resume Builder : {index + 1}</h6>
                    <button className='btn btn-danger' onClick={(id)=>deleteResume(item?.id)}>X</button>
                  </div>
                  <div className='mt-3 p-3'>
                    <Typography variant="h6">{item.professionalData?.name}</Typography>
                    <Typography variant="subtitle1">{item.professionalData?.jobTitle}</Typography>
                    <Typography variant="body2">{item.professionalData?.location}</Typography>
                  </div>

                </Paper>
              </div>
            ))
          ) : (
            <Typography className='text-center mt-5'>No resume history found.</Typography>
          )}

        </div>
      </Box>
    </div>
  );
}

export default History;
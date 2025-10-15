import React from 'react'
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import { FaFileDownload } from "react-icons/fa";
import { FaHistory } from "react-icons/fa";
import Paper from '@mui/material/Paper';
import Link from '@mui/material/Link';
import Divider from '@mui/material/Divider';
import Button from '@mui/material/Button';
import Edit from './Edit';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

function Preview({ userInput, isResumeAdded,resumeId,setUserInput}) {
  console.log(userInput);

  const downloadPDF = async ()=>{
    const input = document.getElementById("result")
    const canvas = await html2canvas(input,{scale : 2})
    const imgData = canvas.toDataURL("image/png")

    //pdf
    const pdf = new jsPDF("p","mm","a4")
    const pdfWidth = pdf.internal.pageSize.getWidth()
    const pdfHeight = (canvas.height*pdfWidth)/canvas.width 
    pdf.addImage(imgData,"png",0,0,pdfHeight,pdfWidth)
    pdf.save("resume.pdf")
  }

  return (
    <>
      <Box component="section">
        <Stack direction={"row"} sx={{ gap: "10px", display: "flex", justifyContent: "end" }}>
          {/* Edit */}
          {isResumeAdded &&
            <div className='d-flex'>
              <Edit resumeId={resumeId} setUserInput={setUserInput}/>
              {/* <button className='btn btn-primary'><FaRegEdit /></button> */}
              {/* Download */}
              <button type='button' onClick={downloadPDF} className='btn btn-primary align-items-center d-flex justify-content-center btn-lg'><FaFileDownload /></button>
            </div>
          }

          {/* History */}
          <p>
            <Link href={"/history"}><button className='btn btn-primary align-items-center d-flex justify-content-center btn-lg'><FaHistory /></button></Link>

          </p>
          <Link href={"/"}><p className='btn btn-primary'>BACK</p></Link>
        </Stack>
        <div className='mt-5 p-3' id='result'>
          <Paper elevation={3} sx={{ p: 2, textAlign: "center", padding: "50px" }}>
            <h2>{userInput.professionalData.name}</h2>
            <h4>{userInput.professionalData.jobTitle}</h4>
            <p><span>{userInput.professionalData.location}</span><span> | </span><span>{userInput.professionalData.email}</span><span> | </span><span>{userInput.professionalData.phone}</span></p>
            <div className='d-flex gap-3 justify-content-center'>
              <Link href={userInput.professionalData.github}>GITHUB</Link> |
              <Link href={userInput.professionalData.linkedin}>LINKEDIN</Link> |
              <Link href={userInput.professionalData.portfolio}>PORTFOLIO</Link>
            </div>
            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Summary</Divider>
            <p style={{ textAlign: "justify" }}>{userInput.summary}</p>
            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Education</Divider>
            <p>{userInput.educationData.course}</p>
            <p>{userInput.educationData.college} | {userInput.educationData.university} | {userInput.educationData.year}</p>
            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Professional Experience</Divider>
            <p>{userInput.experience.jobRole}</p>
            <p> {userInput.experience.company} | {userInput.experience.jobLocation} | {userInput.experience.duration}</p>
            <Divider sx={{ fontSize: "20px", marginBottom: "10px" }}>Skills</Divider>
            <Stack spacing={2} direction={"row"} sx={{ flexWrap: "wrap", gap: "10px" }}>
              {userInput.skill.map((item) => (
                <Button variant="contained">{item}</Button>

              ))}
            </Stack>





          </Paper>

        </div>
      </Box>
    </>
  )
}

export default Preview

import React, { useState } from 'react'
import { FaRegEdit } from "react-icons/fa";
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Modal from '@mui/material/Modal';
import TextField from '@mui/material/TextField';
import { CgOverflow } from 'react-icons/cg';
import { getResumeAPI, UpdateResumeAPI } from '../service/allAPI';
import Swal from 'sweetalert2'



const style = {
    position: 'absolute',
    top: '50%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 800,
    bgcolor: 'background.paper',
    border: '2px solid #000',
    boxShadow: 24,
    p: 4,
    overflowY: "auto",
    maxHeight: "90vh"
};

function Edit({ resumeId,setUserInput }) {
    const [editUserInput, setEditUserInput] = useState({
        id: "",
        professionalData: {
            name: "",
            jobTitle: "",
            location: "",
            email: "",
            phone: "",
            github: "",
            linkedin: "",
            portfolio: ""
        },
        educationData: {
            course: "",
            college: "",
            university: "",
            year: "",

        },
        experience: {
            jobRole: "",
            company: "",
            jobLocation: "",
            duration: ""
        },
        skill: [],
        summary: ""
    })

    const [inputSkill, setInputSkill] = useState("")

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => {
        setOpen(true);
        getEditResume(resumeId)
    }
    const handleClose = () => setOpen(false);
    const SkillsSuggestionArray = ["HTML", "CSS", "JAVASCRIPT", "REACT", "MONGODB", "NODEJS"]
    // console.log(resumeId);

    const getEditResume = async (resumeId) => {
        try {
            const result = await getResumeAPI(resumeId)
            console.log(result);
            setEditUserInput(result.data)
        }
        catch (error) {
            console.log(error);

        }
    }
    console.log(editUserInput);

    const addSkill = (inputSkill) => {
        console.log("user input skill :" + inputSkill);
        if (inputSkill) {
            if (editUserInput.skill.includes(inputSkill)) {
                alert("Give skill already exists.. Add another...")
            }
            else {
                setEditUserInput({ ...editUserInput, skill: [...editUserInput.skill, inputSkill] })
            }
        }
    }
    const removeSkill = (skill) => {
        console.log(null);
        setEditUserInput({ ...editUserInput, skill: editUserInput.skill.filter(item => item != skill) })

    }

    //update
    const updateResume = async () => {
        
        try {
            const result = await UpdateResumeAPI(resumeId, editUserInput)
            console.log(result);
            setUserInput(result.data)
            if (result.status === 200) {

                Swal.fire({
                    title: "Success!",
                    text: "Resume updated successfully",
                    icon: "success",
                    confirmButtonText: "Back"
                });
                handleClose()
            }
            else {
                Swal.fire({
                    icon: "Error",
                    title: "Error!",
                    text: "Error updating resume",
                    confirmButtonText: "Back"

                });
            }
        }
        catch (err) {
            console.error(err);
            Swal.fire({
                icon: "Error",
                title: "Error!",
                text: "An erroe occured while updating the resume",
                confirmButtonText: "Back"

            });

        }

    }
    return (
        <>
            <button onClick={handleOpen} className='btn btn-primary align-items-center d-flex justify-content-center btn-lg'><FaRegEdit /></button>
            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={style}>
                    <Typography id="modal-modal-title" variant="h6" component="h2">
                        Edit Your Resume
                    </Typography>
                    <div id="modal-modal-description" sx={{ mt: 2 }}>
                        <div>
                            <h1>Personel Information</h1>
                            <div className='d-flex row p-3'>
                                <TextField value={editUserInput.professionalData.name} onChange={(e) => setEditUserInput({ ...editUserInput, professionalData: { ...editUserInput.professionalData, name: e.target.value } })} id="name" label="Full Name" variant="standard" />
                                <TextField value={editUserInput.professionalData.jobTitle} onChange={(e) => setEditUserInput({ ...editUserInput, professionalData: { ...editUserInput.professionalData, jobTitle: e.target.value } })} id="jobTitle" label="Job Title" variant="standard" />
                                <TextField value={editUserInput.professionalData.location} onChange={(e) => setEditUserInput({ ...editUserInput, professionalData: { ...editUserInput.professionalData, location: e.target.value } })} id="location" label="Location" variant="standard" />

                            </div>
                        </div>
                        <div>
                            <h1>Contact Details</h1>
                            <div className='d-flex row p-3'>
                                <TextField value={editUserInput.professionalData.email} onChange={(e) => setEditUserInput({ ...editUserInput, professionalData: { ...editUserInput.professionalData, email: e.target.value } })} id="email" label="Email" variant="standard" />
                                <TextField value={editUserInput.professionalData.phone} onChange={(e) => setEditUserInput({ ...editUserInput, professionalData: { ...editUserInput.professionalData, phone: e.target.value } })} id="phoneNo" label="Phone Number" variant="standard" />
                                <TextField value={editUserInput.professionalData.github} onChange={(e) => setEditUserInput({ ...editUserInput, professionalData: { ...editUserInput.professionalData, github: e.target.value } })} id="github" label="Github Profile Link" variant="standard" />
                                <TextField value={editUserInput.professionalData.linkedin} onChange={(e) => setEditUserInput({ ...editUserInput, professionalData: { ...editUserInput.professionalData, linkedin: e.target.value } })} id="linkedIn" label="LinkedIn profile Link" variant="standard" />
                                <TextField value={editUserInput.professionalData.portfolio} onChange={(e) => setEditUserInput({ ...editUserInput, professionalData: { ...editUserInput.professionalData, portfolio: e.target.value } })} id="portfolio" label="Portfolio Profile Link" variant="standard" />
                            </div>
                        </div>
                        <div>
                            <h1>Education Details</h1>
                            <div className='d-flex row p-3'>
                                <TextField value={editUserInput.educationData.course} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, course: e.target.value } })} id="course" label="Course Name" variant="standard" />
                                <TextField value={editUserInput.educationData.college} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, college: e.target.value } })} id="college" label="College Name" variant="standard" />
                                <TextField value={editUserInput.educationData.university} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, university: e.target.value } })} id="university" label="University" variant="standard" />
                                <TextField value={editUserInput.educationData.year} onChange={(e) => setEditUserInput({ ...editUserInput, educationData: { ...editUserInput.educationData, year: e.target.value } })} id="year" label="Year of Passout" variant="standard" />
                            </div>
                        </div>
                        <div>
                            <h1>Professional Details</h1>
                            <div className='d-flex row p-3'>
                                <TextField value={editUserInput.experience.jobRole} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, jobRole: e.target.value } })} id="job-or-internship" label="Job or Internship" variant="standard" />
                                <TextField value={editUserInput.experience.company} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, company: e.target.value } })} id="comanypro" label="Company Namer" variant="standard" />
                                <TextField value={editUserInput.experience.jobLocation} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, jobLocation: e.target.value } })} id="company-location" label="Location" variant="standard" />
                                <TextField value={editUserInput.experience.duration} onChange={(e) => setEditUserInput({ ...editUserInput, experience: { ...editUserInput.experience, duration: e.target.value } })} id="duration" label="Duration" variant="standard" />
                            </div>
                        </div>
                        <div>
                            <h1>Skills</h1>
                            <div className='d-flex align-items-center justify-content-between'>
                                <TextField value={inputSkill} onChange={(e) => setInputSkill(e.target.value)} sx={{ width: "600px" }} id="Skill" label="Add Skill" variant="standard" />
                                <Button onClick={() => addSkill(inputSkill)} variant="outlined">Add</Button>
                            </div>
                            <div className='mt-3'>
                                <h4>Suggestions:</h4>
                                <div className='d-flex flex-wrap gap-4 mt-3'>
                                    {
                                        SkillsSuggestionArray.map((userSkill) => (
                                            <Button onClick={() => addSkill(userSkill)} key={userSkill} variant="outlined">{userSkill}</Button>

                                        ))
                                    }
                                </div>
                            </div>
                            <div className='mt-3'>
                                <h4>Added Skills:</h4>
                                {editUserInput?.skill.map((item) =>
                                    <span key={item} className='btn btn-primary me-3'>{item}<button onClick={() => removeSkill(item)} className='text-light btn'>X</button></span>

                                )}
                            </div>
                        </div>
                        <div>
                            <h1>Professional Summary</h1>
                            <div className='d-flex row p-3'>
                                <TextField value={editUserInput.summary} onChange={e => setEditUserInput({ ...editUserInput, summary: e.target.value })} multiline rows={4} id="standard-basic" label="Write a short summary of yourself" variant="standard" />

                            </div>
                        </div>
                        <div className='d-flex justify-content-end gap-4'>
                            <Button variant='outlined'>Clear</Button>
                            <Button type='button' onClick={updateResume} variant='outlined'>Update</Button>

                        </div>
                    </div>
                </Box>
            </Modal>
        </>
    )
}

export default Edit

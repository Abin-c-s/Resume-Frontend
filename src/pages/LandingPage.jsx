import React from 'react'
import { Link } from 'react-router-dom'

function LandingPage() {
  return (
    <>
      <section style={{ width: "100%", height: "450px", overflow: "hidden", backgroundImage: "url('https://img.freepik.com/free-photo/startup-hr-worker-identifying-right-candidates-job-opening-reviewing-resume_482257-125564.jpg?semt=ais_incoming&w=740&q=80')", backgroundAttachment: "fixed", backgroundSize: "cover" }}>
        <div className='row pt-5'>
          <div className='col-12 col-md-4'></div>
          <div className='col-12 col-md-4 border rounded my-5 text-center p-3' style={{ backgroundColor: "white" }}>
            <h2>Designed to get hired</h2>
            <h4>Your skills,your story,your next job - all in one.</h4>
            <Link to={"/resume"}><button className='btn btn-primary'>Make Your Resume</button></Link>
          </div>
          <div className='col-12 col-md-4'></div>
        </div>
      </section>
      {/* Tools */}
      <section>
        <h1 className='text-center p-5'>Tools</h1>
        <div className='row align-items-center'>
          <div className='col-12 col-md-6 p-5'>
            <h4>Resume</h4>
            <p>Create unlimited new resumes and easily edit them afterwards</p>
            <h4>Cover Letters</h4>
            <p>Easily write professional cover letters</p>
            <h4>Jobs</h4>
            <p>Automatically receive new and relevant job postings</p>
            <h4>Applications</h4>
            <p>Effortlessly manage and track your job applications in an organized manner</p>
          </div>
          <div className='col-12 col-md-6'>
            <img src='https://myoutspark.com/images/revamp_img/expert-resume-img.webp' alt='' className='w-75 ms-5' />
          </div>
        </div>
      </section>
      <section style={{ width: "100%", height: "450px", overflow: "hidden", backgroundImage: "url('https://www.myperfectresume.com/wp-content/uploads/2020/04/human-resources.jpg?w=768 ')", backgroundAttachment: "fixed", backgroundSize: "cover" }}>
      </section>
      <section>
        <h1 className='text-center p-5'>Testimony</h1>
        <div className='row align-items-center'>
          <div className='col-12 col-md-6 p-5'>
            <h4>Trusted by prodessionals worldwide.</h4>
            <p>At LiveCareer, we don't just help you create résumés — we help you land the job. Whether you're a seasoned professional or just starting out, our tools are designed to get results.
            </p>
            <p>In fact, users who used LiveCareer reported getting hired an average of 48 days faster.
            </p>
            <p>
              Join thousands of job-seekers who’ve fast-tracked their careers with a résumé that truly stands out.</p>

          </div>
          <div className='col-12 col-md-6'>
            <div className='row mb-2 mt-5'>
              <div className='col-3'>
                <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvryP5pGwUAF-4AgDi1BgqvRqxEmEAomen6w&s' alt='' className='w-100' />

              </div>


              <div className='col-3'>
                <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvryP5pGwUAF-4AgDi1BgqvRqxEmEAomen6w&s' alt='' className='w-100' />

              </div>


              <div className='col-3'>
                <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvryP5pGwUAF-4AgDi1BgqvRqxEmEAomen6w&s' alt='' className='w-100' />

              </div>
              <div className='col-3'>
                <img src='https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvryP5pGwUAF-4AgDi1BgqvRqxEmEAomen6w&s' alt='' className='w-100' />

              </div>
            </div>

            <div className='row mb-2 mt-5'>
              <div className='col-3'>
                <img src='https://img.freepik.com/premium-photo/passport-photo-man-caucasian-businessman-professional-attire-with-smile_817921-61353.jpg' alt='' className='w-100' />

              </div>


              <div className='col-3'>
                <img src='https://img.freepik.com/premium-photo/passport-photo-man-caucasian-businessman-professional-attire-with-smile_817921-61353.jpg' alt='' className='w-100' />

              </div>


              <div className='col-3'>
                <img src='https://img.freepik.com/premium-photo/passport-photo-man-caucasian-businessman-professional-attire-with-smile_817921-61353.jpg' alt='' className='w-100' />

              </div>
              <div className='col-3'>
                <img src='https://img.freepik.com/premium-photo/passport-photo-man-caucasian-businessman-professional-attire-with-smile_817921-61353.jpg' alt='' className='w-100' />

              </div>
            </div>


          </div>
        </div>
      </section>
    </>
  )
}

export default LandingPage

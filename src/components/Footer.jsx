import React from 'react'

function Footer() {
  return (
    <>
      <footer className='bg-primary text-light mt-5 pt-4'>
        <div className="container">
          <div className="row">

            <div className="col-md-4 mb-3">
              <h3 className="p-3 text-center">About RBuilder</h3>
              <p className="ms-2">
                RBuilder is your ultimate online resume builder, helping you craft professional resumes quickly and easily. Make your job applications stand out!
              </p>
            </div>

            <div className="col-md-4 mb-3 text-center">
              <h3 className="p-3">Quick Links</h3>
              <ul className="list-unstyled">
                <li><a className="text-light" href="#home">Home</a></li>
                <li><a className="text-light" href="#features">Tools</a></li>
                <li><a className="text-light" href="#templates">Testimony</a></li>
                <li><a className="text-light" href="#contact">Resumes</a></li>
              </ul>
            </div>

            <div className="col-md-4 mb-3">
              <h3 className="text-center p-3">Get In Touch</h3>
              <form>
                <ul className="list-unstyled text-center">
                  <li className="mb-2">
                    <input type="text" className="form-control" placeholder="Your Name" />
                  </li>
                  <li className="mb-2">
                    <input type="text" className="form-control" placeholder="Phone Number" />
                  </li>
                  <li className="mb-2">
                    <input type="email" className="form-control" placeholder="Email" />
                  </li>
                  <li>
                    <button type="submit" className="btn btn-secondary mt-2">Submit</button>
                  </li>
                </ul>
              </form>
            </div>

          </div>

          <div className="text-center">
            <h5>support@rbuilder.com</h5>
            <p>Phone: +91 1234567890</p>
            <p>&copy; 2025 RBuilder. All Rights Reserved.</p>
          </div>
        </div>

      </footer>
    </>
  )
}

export default Footer

import React, { useContext, useEffect, useState } from "react";
import { Context } from "../../main";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import ResumeModal from "./ResumeModal";

const MyApplications = () => {
  const { user } = useContext(Context);
  const [applications, setApplications] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [resumeImageUrl, setResumeImageUrl] = useState("");

  const { isAuthorized } = useContext(Context);
  const navigateTo = useNavigate();

  useEffect(() => {
    try {
      if (user && user.role === "Employer") {
        axios
          .get("http://localhost:4000/api/v1/application/employer/getall", {
            withCredentials: true,
          })
          .then((res) => {
            setApplications(res.data.applications);
          });
      } else {
        axios
          .get("http://localhost:4000/api/v1/application/jobseeker/getall", {
            withCredentials: true,
          })
          .then((res) => {
            setApplications(res.data.applications);
          });
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  }, [isAuthorized]);

  if (!isAuthorized) {
    navigateTo("/");
  }

  const deleteApplication = (id) => {
    try {
      axios
        .delete(`http://localhost:4000/api/v1/application/delete/${id}`, {
          withCredentials: true,
        })
        .then((res) => {
          toast.success(res.data.message);
          setApplications((prevApplication) =>
            prevApplication.filter((application) => application._id !== id)
          );
        });
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const openModal = (imageUrl) => {
    setResumeImageUrl(imageUrl);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
  };

  const handleStatusUpdate = (applicationId, newStatus) => {
    setApplications((prevApplications) =>
      prevApplications.map((app) =>
        app._id === applicationId ? { ...app, status: newStatus } : app
      )
    );
  };

  return (
    <section className="my_applications page">
      {user && user.role === "Job Seeker" ? (
        <div className="container">
          <h1>My Applications</h1>
          {applications.length <= 0 ? (
            <>
              {" "}
              <h4>No Applications Found</h4>{" "}
            </>
          ) : (
            applications.map((element) => {
              return (
                <JobSeekerCard
                  element={element}
                  key={element._id}
                  deleteApplication={deleteApplication}
                  openModal={openModal}
                />
              );
            })
          )}
        </div>
      ) : (
        <div className="container">
          <h1>Applications From Job Seekers</h1>
          {applications.length <= 0 ? (
            <>
              <h4>No Applications Found</h4>
            </>
          ) : (
            applications.map((element) => {
              return (
                <EmployerCard
                  element={element}
                  key={element._id}
                  openModal={openModal}
                  onStatusUpdate={handleStatusUpdate}
                />
              );
            })
          )}
        </div>
      )}
      {modalOpen && (
        <ResumeModal imageUrl={resumeImageUrl} onClose={closeModal} />
      )}
    </section>
  );
};

export default MyApplications;

const JobSeekerCard = ({ element, deleteApplication, openModal }) => {
  const getStatusBadge = (status) => {
    const statusColors = {
      Pending: "status-pending",
      Accepted: "status-accepted", 
      Rejected: "status-rejected"
    };
    
    return (
      <span className={`status-badge ${statusColors[status] || statusColors.Pending}`}>
        {status || "Pending"}
      </span>
    );
  };

  return (
    <>
      <div className="job_seeker_card">
        <div className="detail">
          <p>
            <span>Name:</span> {element.name}
          </p>
          <p>
            <span>Email:</span> {element.email}
          </p>
          <p>
            <span>Phone:</span> {element.phone}
          </p>
          <p>
            <span>Address:</span> {element.address}
          </p>
          <p>
            <span>CoverLetter:</span> {element.coverLetter}
          </p>
          <p>
            <span>Status:</span> {getStatusBadge(element.status)}
          </p>
        </div>
        <div className="resume">
          <img
            src={element.resume.url}
            alt="resume"
            onClick={() => openModal(element.resume.url)}
          />
        </div>
        <div className="btn_area">
          <button onClick={() => deleteApplication(element._id)}>
            Delete Application
          </button>
        </div>
      </div>
    </>
  );
};

const EmployerCard = ({ element, openModal, onStatusUpdate }) => {
  const handleAccept = async () => {
    try {
      const response = await axios.put(
        `http://localhost:4000/api/v1/application/accept/${element._id}`,
        {},
        {
          withCredentials: true,
        }
      );
      toast.success(response.data.message);
      onStatusUpdate(element._id, "Accepted");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to accept application");
    }
  };

  const handleReject = async () => {
    try {
      const response = await axios.put(
        `http://localhost:4000/api/v1/application/reject/${element._id}`,
        {},
        {
          withCredentials: true,
        }
      );
      toast.success(response.data.message);
      onStatusUpdate(element._id, "Rejected");
    } catch (error) {
      toast.error(error.response?.data?.message || "Failed to reject application");
    }
  };

  const getStatusBadge = (status) => {
    const statusColors = {
      Pending: "status-pending",
      Accepted: "status-accepted", 
      Rejected: "status-rejected"
    };
    
    return (
      <span className={`status-badge ${statusColors[status] || statusColors.Pending}`}>
        {status || "Pending"}
      </span>
    );
  };

  return (
    <>
      <div className="job_seeker_card">
        <div className="detail">
          <p>
            <span>Name:</span> {element.name}
          </p>
          <p>
            <span>Email:</span> {element.email}
          </p>
          <p>
            <span>Phone:</span> {element.phone}
          </p>
          <p>
            <span>Address:</span> {element.address}
          </p>
          <p>
            <span>CoverLetter:</span> {element.coverLetter}
          </p>
          <p>
            <span>Status:</span> {getStatusBadge(element.status)}
          </p>
        </div>
        <div className="resume">
          <img
            src={element.resume.url}
            alt="resume"
            onClick={() => openModal(element.resume.url)}
          />
        </div>
        <div className="btn_area">
          {element.status === "Pending" && (
            <>
              <button 
                className="accept-btn"
                onClick={handleAccept}
              >
                Accept
              </button>
              <button 
                className="reject-btn"
                onClick={handleReject}
              >
                Reject
              </button>
            </>
          )}
          {element.status === "Accepted" && (
            <button className="accepted-btn" disabled>
              Accepted
            </button>
          )}
          {element.status === "Rejected" && (
            <button className="rejected-btn" disabled>
              Rejected
            </button>
          )}
        </div>
      </div>
    </>
  );
};
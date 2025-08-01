import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaBuilding, FaSuitcase, FaUsers, FaUserPlus } from "react-icons/fa";

const HeroSection = () => {
  const [stats, setStats] = useState({
    liveJobs: 0,
    companies: [],
    jobSeekers: 0,
    employers: 0,
    employerNames: []
  });
  const [modal, setModal] = useState({ open: false, type: null, loading: false, data: [] });

  useEffect(() => {
    axios.get("http://localhost:4000/api/v1/user/stats")
      .then(res => {
        if (res.data && res.data.stats) {
          setStats(res.data.stats);
        }
      })
      .catch(() => {});
  }, []);

  const handleCardClick = async (type) => {
    setModal({ open: true, type, loading: true, data: [] });
    
    try {
      if (type === "Live Job") {
        const res = await axios.get("http://localhost:4000/api/v1/job/getall");
        setModal({ open: true, type, loading: false, data: res.data.jobs || [] });
      } else if (type === "Companies") {
        // Use the companies data from stats
        setModal({ open: true, type, loading: false, data: stats.companies || [] });
      } else if (type === "Employers") {
        // Use the employer names data from stats
        setModal({ open: true, type, loading: false, data: stats.employerNames || [] });
      } else if (type === "Job Seekers") {
        const res = await axios.get("http://localhost:4000/api/v1/user/all?role=Job%20Seeker");
        setModal({ open: true, type, loading: false, data: res.data.users || [] });
      }
    } catch {
      setModal({ open: true, type, loading: false, data: [] });
    }
  };

  const closeModal = () => setModal({ open: false, type: null, loading: false, data: [] });

  const details = [
    {
      id: 1,
      title: stats.liveJobs.toLocaleString(),
      subTitle: "Live Job",
      icon: <FaSuitcase />,
    },
    {
      id: 2,
      title: Array.isArray(stats.companies) ? stats.companies.length.toLocaleString() : "0",
      subTitle: "Companies",
      icon: <FaBuilding />,
    },
    {
      id: 3,
      title: stats.jobSeekers.toLocaleString(),
      subTitle: "Job Seekers",
      icon: <FaUsers />,
    },
    {
      id: 4,
      title: stats.employers.toLocaleString(),
      subTitle: "Employers",
      icon: <FaUserPlus />,
    },
  ];

  return (
    <>
      <div className="heroSection">
        <div className="container">
          <div className="title">
            <h1>Find a job that suits your interests<br />and skills</h1>
            <p>
            Explore thousands of job opportunities across various industries, tailored to your profile.
            Apply with ease, connect with top employers, and take the next step in your career journey.
            </p>
          </div>
          <div className="image">
            <img src="/heroS.jpg" alt="hero" />
          </div>
        </div>
        <div className="details">
          {details.map((element) => {
            return (
              <div className="card" key={element.id} onClick={() => handleCardClick(element.subTitle)}>
                <div className="icon">{element.icon}</div>
                <div className="content">
                  <p>{element.title}</p>
                  <p>{element.subTitle}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {modal.open && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.35)', zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center' }} onClick={closeModal}>
          <div style={{ background: '#fff', borderRadius: 16, minWidth: 350, minHeight: 200, maxHeight: '80vh', overflowY: 'auto', padding: 32, boxShadow: '0 8px 32px 0 rgba(31,38,135,0.18)' }} onClick={e => e.stopPropagation()}>
            <h2 style={{ marginBottom: 16 }}>{modal.type} Details</h2>
            {modal.loading ? <div>Loading...</div> : (
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {modal.data.length === 0 && <li>No data found.</li>}
                {modal.type === 'Live Job' && modal.data.map(job => <li key={job._id}><b>{job.title}</b> - {job.category} ({job.country}, {job.city})</li>)}
                {modal.type === 'Companies' && modal.data.map((company, index) => <li key={index}><b>{company}</b></li>)}
                {modal.type === 'Employers' && modal.data.map((employer, index) => <li key={index}><b>{employer}</b></li>)}
                {modal.type === 'Job Seekers' && modal.data.map(user => <li key={user._id}><b>{user.name}</b></li>)}
              </ul>
            )}
            <button style={{ marginTop: 24, padding: '8px 24px', background: '#2d5649', color: '#fff', border: 'none', borderRadius: 8, cursor: 'pointer' }} onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </>
  );
};

export default HeroSection;
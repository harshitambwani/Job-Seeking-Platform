import React, { useContext, useState } from "react";
import { Context } from "../main";
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaTimes } from "react-icons/fa";

const MyInfo = () => {
  const { user, isAuthorized } = useContext(Context);
  const [isOpen, setIsOpen] = useState(false);

  if (!isAuthorized) return null;

  const toggleModal = () => {
    setIsOpen(!isOpen);
  };

  return (
    <>
      {/* Floating Info Button */}
      <button
        onClick={toggleModal}
        className="my-info-button"
        title="My Information"
      >
        <FaUser />
      </button>

      {/* Modal */}
      {isOpen && (
        <div className="my-info-modal" onClick={toggleModal}>
          <div className="my-info-content" onClick={(e) => e.stopPropagation()}>
            <div className="my-info-header">
              <h3>My Information</h3>
              <button onClick={toggleModal} className="close-button">
                <FaTimes />
              </button>
            </div>
            
            <div className="my-info-body">
              <div className="info-item">
                <FaUser className="info-icon" />
                <div className="info-details">
                  <label>Name:</label>
                  <span>{user.name || "Not provided"}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FaEnvelope className="info-icon" />
                <div className="info-details">
                  <label>Email:</label>
                  <span>{user.email || "Not provided"}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FaPhone className="info-icon" />
                <div className="info-details">
                  <label>Phone:</label>
                  <span>{user.phone || "Not provided"}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FaMapMarkerAlt className="info-icon" />
                <div className="info-details">
                  <label>Address:</label>
                  <span>{user.address || "Not provided"}</span>
                </div>
              </div>
              
              <div className="info-item">
                <FaUser className="info-icon" />
                <div className="info-details">
                  <label>Role:</label>
                  <span className="role-badge">{user.role || "Not provided"}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default MyInfo; 
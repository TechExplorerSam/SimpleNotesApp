import React, { useRef } from "react";

const Modal = ({ isOpen, onClose, children }) => {
  const modalContentRef = useRef(null);

  if (!isOpen) return null;

  const handleClickInside = (e) => {
    e.stopPropagation(); // Prevents closing when clicking inside the modal.
  };

  return (
    <>
      <div
        className="modal-overlay"
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.46)", // Semi-transparent background
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000,
          pointerEvents: "auto",
        }}
        onClick={onClose}
      ></div>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          zIndex: 1001,
          width: "740px", 
          height: "317px", 
          maxWidth: "90%", 
          maxHeight: "90%", 
        }}
        ref={modalContentRef}
      >

        <div
          style={{
            background: "white",
            width: "100%",
            height: "100%",
            margin: "auto",
            padding: "2%",
            borderRadius: "2px",
            boxShadow: "2px solid black",
            position: "relative",
          }}
        >
          {children}
        </div>
      </div>
    </>
  );
};

export default Modal;

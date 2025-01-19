// Modal.js

import React from "react";
import { useRef } from "react";
const Modal = ({ isOpen, onClose, children }) => {
    const modalContentRef = useRef(null);

    if (!isOpen) return null;

    const handleClickInside = (e) => {
        e.stopPropagation();
      };
    
    

    return (
        // Adding an overlay to the background when the modal is open.
        <>
        <div className="modal-overlay" style={{
                position: 'fixed',  
                top: 0,  
                left: 0,  
                right: 0,  
                bottom: 0,  
                backgroundColor: 'rgba(0, 0, 0, 0.46)', // Semi-transparent background  
                display: 'flex',  
                justifyContent: 'center',  
                alignItems: 'center',  
                zIndex:1000,   
                pointerEvents: 'auto',          
        }} onClick={onClose}></div>
        <div
            onClick={onClose}
            style={{
                position: "fixed",
                top: "344px",
                left: "386px",
                width: "740px",
                height: "317px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex:1001,
                
            }}
            ref={modalContentRef}

        >
            onClick={handleClickInside}
            
            <div
                style={{
                    background: "white",
                    width: "740px",
                height: "317px",
                margin: "auto",
                    padding: "2%",
                    borderRadius: "2px",
                    boxShadow: "2px solid black",
                    position: "absolute",
                    left: "40%",
                    zIndex:'1001'
                }}
            >
                {children}
            </div>
        </div>
   
        </>
         );
};

export default Modal;

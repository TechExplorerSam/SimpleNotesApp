import { useLocation, useNavigate } from 'react-router-dom';
import Modal from './Modal';
import { useEffect, useRef, useState } from 'react';

const Sidebar = () => {
  const [modalIsOpen, setIsOpen] = useState(false);
  const [groupname, setGroupName] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [submittedGroups, setSubmittedGroups] = useState(
    JSON.parse(localStorage.getItem('submittedGroups')) || []
  );
  const [error, setError] = useState({
    groupnameError: null,
    colorError: null,
  });
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const modalRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const getInitials = (groupName) => {
    const words = groupName.split(" ");
    const initials = words
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
    return initials;
  };

  useEffect(() => {
    const checkIfClickedOutside = (e) => {
      if (modalIsOpen && modalRef.current && !modalRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };

    if (modalIsOpen) {
      document.addEventListener('mousedown', checkIfClickedOutside);
    } else {
      document.removeEventListener('mousedown', checkIfClickedOutside);
    }

    return () => {
      document.removeEventListener('mousedown', checkIfClickedOutside); 
    };
  }, [modalIsOpen]);

  const handleSetColor = (color) => {
    setSelectedColor(color);
  };

  const handleGroupClick = (groupname) => {
    localStorage.setItem('selectedGroup', groupname);
    navigate(`/${groupname}`);
  };

  const handleGroupCreation = (e) => {
    e.preventDefault();
    let isError = false;
    setError({
      groupnameError: null,
      colorError: null,
    });

    if (groupname.trim() === '') {
      setError((prev) => ({ ...prev, groupnameError: 'Please enter a group name' }));
      isError = true;
    }

    if (!selectedColor) {
      setError((prev) => ({ ...prev, colorError: 'Please select a color' }));
      isError = true;
    }

    if (isError) return;

    const newGroup = { groupname, color: selectedColor, notes: [] };
    const updatedGroups = [...submittedGroups, newGroup];
    setSubmittedGroups(updatedGroups);
    localStorage.setItem('submittedGroups', JSON.stringify(updatedGroups));
    setGroupName('');
    setSelectedColor('');
    closeModal();
  };

  const openModal = () => {
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
  };

  const colors = ['#B38BFA', '#FF79F2', '#43E6FC', '#F19576', '#0047FF', '#6691FF'];
  const styles = {
    sidebar: {
      display: isMobile && location.pathname !== '/' ? 'none' : 'block',
      width:'100%',
      maxWidth: isMobile ? "100%" : "300px",
      backgroundColor: 'white',
      height: '100%',
      overflowY: 'auto',
      position: 'fixed',
      top: '0',
      left: '0',
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
      padding: isMobile ? "10px" : "20px",
      fontFamily: 'Roboto, sans-serif',
    },
    title: {
      fontSize: isMobile ? "20px" : "24px",
      fontWeight: 'bold',
      marginBottom: '20px',
      textAlign: 'center',
    },
    groupList: {
      marginBottom: '20px',
    },
    groupItem: {
      display: 'flex',
      alignItems: 'center',
      marginBottom: '10px',
      cursor: 'pointer',
      
    },
    groupCircle: {
      width: isMobile ? "30px" : "40px",
      height: isMobile ? "30px" : "40px",
      borderRadius: '50%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: '#fff',
      fontWeight: 'bold',
      marginRight: '10px',
    },
    groupName: {
      fontSize: isMobile ? "14px" : "16px",
      fontWeight: '500',
    },
    addNoteButton: {
      position: 'fixed',
      bottom: '20px',
      left: '20px',
      width: '93px',
      height: '93px',
      transform: 'translateX(-50%)', 
  
      backgroundColor: '#16008B',
      borderRadius: '50%',
      cursor: 'pointer',
      marginLeft: '190px',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      fontSize: '24px',
      color: 'white',
      border: 'none',
    },
    modalLabel: {
      fontSize: '29px',
      fontFamily: 'Roboto',
      fontWeight: '500',
      marginBottom: '8px',
      
    },
    modalInput: {
      width: '100%',
      maxWidth: isMobile ? "100%" : "435px",
      height: '31px',
      paddingLeft: '50px',
      fontFamily: 'Roboto',
      fontSize: '23px',
      padding: '10px',
      marginBottom: '10px',
      borderRadius: '32px',
      border: '1px solid #ccc',
    },
    colorContainer: {
      display: 'inline-flex',
      flexWrap: 'wrap',
      gap: '10px',
      justifyContent: 'center',
  
    },
    colorButton: {
      width: isMobile ? "20px" : "30px",
      height: isMobile ? "20px" : "30px",
      borderRadius: '50%',
      border: 'none',
      cursor: 'pointer',
    },
    modalButton: {
      padding: '10px 20px',
      fontSize: isMobile ? "16px" : "20px",
      borderRadius: '11px',
      border: 'none',
      backgroundColor: '#16008B',
      color: 'white',
      cursor: 'pointer',
      marginTop: '60px',
      marginLeft: isMobile ?"16px":'540px',
      width: '154px',
      height: '38px',
    },
    errorText: {
      color: 'red',
      fontSize: '14px',
    },
  };
  
  useEffect(() => {
    const updateScreenSize = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    window.addEventListener("resize", updateScreenSize);
    return () => window.removeEventListener("resize", updateScreenSize);
  }, []);

  return (
    <div style={styles.sidebar}>
      <h1 style={styles.title}>Pocket Notes</h1>
      <div style={styles.groupList}>
        {submittedGroups.map((group, index) => (
          <div key={index} style={styles.groupItem}  onClick={() => handleGroupClick(group.groupname)} onMouseEnter={(e)=>{e.target.style.backgroundColor='#2F2F2F2B'}} onMouseLeave={(e)=>{e.target.style.backgroundColor='transparent'}} >
            <div
              style={{
                ...styles.groupCircle,
                backgroundColor: group.color,
              }}
            >
              {getInitials(group.groupname)} 
            </div>
            <span style={styles.groupName}>{group.groupname}</span>
          </div>
        ))}
      </div>
      <div >
        <Modal ref={modalRef} isOpen={modalIsOpen}>
          <h1>Create New Group</h1>
          <label style={styles.modalLabel}>Group Name</label>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <input
            type="text"
            placeholder="Enter group name"
            value={groupname}
            style={styles.modalInput}
            onChange={(e) => setGroupName(e.target.value)}
          />
          {error.groupnameError && <p style={styles.errorText}>{error.groupnameError}</p>}
          <br></br>
            <br></br>
          <label style={styles.modalLabel}>Choose Color</label>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          <div style={styles.colorContainer}>
            {colors.map((color) => (
              <button
                key={color}
                style={{ ...styles.colorButton, backgroundColor: color }}
                onClick={() => handleSetColor(color)}
              ></button>
            ))}
          </div>
          {error.colorError && <p style={styles.errorText}>{error.colorError}</p>}
          <button onClick={handleGroupCreation} style={styles.modalButton}>
            Create
          </button>
        </Modal>
      </div>
      <button style={styles.addNoteButton} onClick={openModal}>
        <svg width="35" height="37" viewBox="0 0 35 37" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M34.3672 14.7246V22.1416H0.255859V14.7246H34.3672ZM21.3105 0.779297V37.0098H13.3467V0.779297H21.3105Z" fill="white" />
        </svg>
      </button>
    </div>
  );
};


export default Sidebar;

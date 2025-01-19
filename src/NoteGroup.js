import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const NoteGroup = () => {
  const [textContent, setTextContent] = useState("");
  const { groupName } = useParams();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const [note, setNote] = useState([
    {
      groupName: "My Notes",
      Notes: "This is a sample note.",
      createdon: new Date(),
      creationTime: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    },
  ]);
  const getInitials = (groupName) => {
    const words = groupName.split(" ");
    const initials = words
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
    return initials;
  };
  const updateScreenSize = () => {
    setIsMobile(window.innerWidth <= 768);
  };

  const [group, setGroup] = useState(null);


  useEffect(
    () => {
      const groups = JSON.parse(localStorage.getItem('submittedGroups')) || [];
      const currentGroup = groups.find((group) => group.groupname === groupName);
      if (currentGroup) {
        setGroup(currentGroup);
        setNote(currentGroup.notes);
        const notesWithDateObjects = currentGroup.notes.map(note => ({
          ...note,
          createdon: new Date(note.createdon) 
        }));
        setNote(notesWithDateObjects);
        
      }
    }, [groupName]
  );

  const getOrdinalSuffix = (day) => {
    if (day > 3 && day < 21) return "th"; // for dates like 4th, 5th, 6th, etc.
    switch (day % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  const formatDate = (date) => {
    const validdate=new Date(date);
    const day = validdate.getDate();
    const month = date.toLocaleString("default", { month: "short" });
    const year = date.getFullYear();
    return `${day}${getOrdinalSuffix(day)} ${month} ${year}`;
  };

  const handleNoteSubmit = (e) => {
    
    e.preventDefault();
    if (textContent.trim() === "") {
      alert("Please enter some text");
      return;
    }
    const newNote = {
      groupName: groupName,
      Notes: textContent,
      createdon: new Date(),
      creationTime: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }),
    };
    const updatedNotes = [...note, newNote];
    setNote(updatedNotes);
    const groups = JSON.parse(localStorage.getItem('submittedGroups')) || [];
    const updatedGroups = groups.map((group) => {
      if (group.groupname === groupName) {
        return { ...group, notes: updatedNotes };
      }
      return group;
    });
    localStorage.setItem('submittedGroups', JSON.stringify(updatedGroups));
    alert("Note added successfully");
    setTextContent(""); 
  };

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: isMobile ? "5px" : "10px",

      fontFamily: "Roboto, sans-serif",
    },
    profileCircle: {
      width: isMobile ? "40px" : "50px",
      height: isMobile ? "40px" : "50px",
 borderRadius: "50%",
      backgroundColor: "#FFFFFF",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "#001F8B",
      fontSize: isMobile ? "16px" : "20px",
      fontWeight: "bold",
      cursor: "pointer",
      marginRight: "20px",
      display: "grid",
      placeItems: "center",
      position: "fixed",
      top: isMobile ? "5px" : "10px",
      left: isMobile ? "10px" : "31%",
      transform: isMobile ? "none" : "translateX(-50%)",
 zIndex: "1",
    },
    header: {
      width: "100%",
      backgroundColor: "#001F8B",
      color: "white",
      padding: isMobile ? "10px" : "20px",
      fontSize: isMobile ? "18px" : "24px",
      fontWeight: "bold",
      position: "fixed",
      top: "0",
      zIndex: "-1",
      texAlign: "center",
      
    },
    profileContainer: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
    },
    profileName: {
      fontSize: "28px",
      fontWeight: "500",
      fontFamily: "Roboto",
      paddingLeft: "590px",
    },
    notesContainer: {
      width: "100%",
      maxWidth: "800px",
      margin: isMobile ? "10px auto" : "20px auto",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      overflowY: "auto",
      height: isMobile ? "calc(100vh - 150px)" : "calc(100vh - 200px)",
      paddingTop: isMobile ? "60px" : "80px",
      marginLeft: "450px",
      
    },
    noteCard: {
      backgroundColor: "white",
      borderRadius: "8px",
      padding: "15px",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    },
    noteHeader: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr ",
      gap: "390px",
      justifyContent: "space-between",
      alignItems: "center",
      fontSize: "16px",
      fontWeight: "bold",
      marginBottom: "10px",
      paddingTop: "10px",
    },
    noteText: {
      fontSize: "14px",
      color: "#353535",
      lineHeight: "1.5",
      fontFamily: "Roboto",
    },
    textareaContainer: {
      display: "flex",
      alignItems: "center",
      gap: "10px",
      width: "100%",
      margin: "10 auto",
      backgroundColor: "#001F8B",
      borderRadius: "8px",
      padding: "10px",
      position: "fixed",
      top: "720px",
      zIndex: "-1",
      color: "white",
      justifyContent: "space-between",
      left: "0px",
      right: "0px",
      bottom: "0px",
      flexDirection: isMobile ? "column" : "row",

    },
    textarea: {
      flex: 1,
      height: "211px",
      width: "50%",
      maxWidth: isMobile ? "100%" : "1200px",
      minHeight: isMobile ? "80px" : "100px",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ddd",
      fontSize: "14px",
      position: "static",
      marginLeft: "428px",
    },
    sendButton: {
      backgroundColor: "transparent",
      border: "none",
      width: isMobile ? "40px" : "50px",
      height: isMobile ? "40px" : "50px",
      display: "grid",
      placeItems: "center",
      position: "absolute",
      top: "157px",
      right: "98px",
      borderRadius: "50%",
      color: "white",
      cursor: textContent.trim() ? "pointer" : "not-allowed",
    },
    sendIcon: {
      width: "30px",
      height: "30px",
      fill: textContent.trim() ? "#001F8B" : "#ABABAB",
    },
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <div style={styles.profileContainer}>
          <div style={styles.profileCircle}>{getInitials(groupName)}</div>
          <span style={styles.profileName}>{groupName}</span>
        </div>
      </header>

      <div style={styles.notesContainer}>
        {note.map((item, index) => (
          <div key={index} style={styles.noteCard}>
            <div style={styles.noteHeader}>
              <span>{item.groupName}</span>
              <span>
                {formatDate(item.createdon)} &bull; {item.creationTime}
              </span>
            </div>
            <p style={styles.noteText}>{item.Notes}</p>
          </div>
        ))}
      </div>

      <div style={styles.textareaContainer}>
        <textarea
          style={styles.textarea}
          placeholder="Enter your text here..."
          value={textContent}
          onChange={(e) => setTextContent(e.target.value)}
        />
        <button
          style={styles.sendButton}
          disabled={!textContent.trim()}
          onClick={handleNoteSubmit}
        >
          <svg
            style={styles.sendIcon}
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 35 29"
          >
            <path d="M0 29V18.125L14.5 14.5L0 10.875V0L34.4375 14.5L0 29Z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default NoteGroup;

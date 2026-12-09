import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const NoteGroup = () => {
  const [textContent, setTextContent] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const { groupName } = useParams();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  const [note, setNote] = useState([]);
  const getInitials = (groupName) => {
    const words = groupName.split(" ");
    const initials = words
      .map((word) => word.charAt(0).toUpperCase())
      .join("");
    return initials;
  };

  const [group, setGroup] = useState(null);

  useEffect(
    () => {
      const groups = JSON.parse(localStorage.getItem('submittedGroups')) || [];
      const currentGroup = groups.find((group) => group.groupname === groupName);
      setGroup(currentGroup || null);
      const storedNotes = Array.isArray(currentGroup?.notes) ? currentGroup.notes : [];
      const notesWithDateObjects = storedNotes.map((note) => ({
        ...note,
        createdon: new Date(note.createdon),
      }));
      setNote(notesWithDateObjects);
    }, [groupName]
  );

  const normalizedSearch = searchQuery.trim().toLocaleLowerCase();
  const filteredNotes = note
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => String(item.Notes || "").toLocaleLowerCase().includes(normalizedSearch));

  const getOrdinalSuffix = (day) => {
    if (day > 3 && day < 21) return "th"; 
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
    const month = validdate.toLocaleString("default", { month: "short" });
    const year = validdate.getFullYear();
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

  const handleDeleteNote = (noteIndex) => {
    if (!window.confirm("Delete this note?")) return;

    const updatedNotes = note.filter((_, index) => index !== noteIndex);
    setNote(updatedNotes);
    const groups = JSON.parse(localStorage.getItem("submittedGroups")) || [];
    const updatedGroups = groups.map((savedGroup) =>
      savedGroup.groupname === groupName
        ? { ...savedGroup, notes: updatedNotes }
        : savedGroup
    );
    localStorage.setItem("submittedGroups", JSON.stringify(updatedGroups));
  };

  const styles = {
    container: {
      display: "flex",
      flexDirection: "column",
      alignItems: "stretch",
      width: "100%",
      minHeight: "100vh",
      boxSizing: "border-box",
      padding: "0",
      fontFamily: "Roboto, sans-serif",
    },
    profileCircle: {
      width: "50px",
      height: "50px",
      borderRadius: "50%",
      backgroundColor: "#FFFFFF",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      color: "#001F8B",
      fontSize: "20px",
      fontWeight: "bold",
      cursor: "pointer",
      display: "grid",
      placeItems: "center",
      position: "static",
    },
    header: {
      width: isMobile ? "100%" : "calc(100% - 340px)",
      boxSizing: "border-box",
      left: isMobile ? "0" : "340px",
      backgroundColor: "#001F8B",
      color: "white",
      padding: "16px 24px",
      fontSize: "24px",
      fontWeight: "bold",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      position: "fixed",
      top: "0",
      zIndex: "2",
    },
    profileContainer: {
      display: "flex",
      alignItems: "center",
      paddingLeft: "0",
      gap: "10px",
    },
    profileName: {
      fontSize: "28px",
      fontWeight: "500",
      fontFamily: "Roboto",
    },
    notesContainer: {
      width: isMobile ? "calc(100% - 32px)" : "calc(100% - 380px)",
      maxWidth: "1197px",
      boxSizing: "border-box",
      margin: isMobile ? "90px 16px 280px" : "110px 20px 280px 360px",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      overflowY: "auto",
      height: "calc(100vh - 400px)",
      minHeight: "160px",
    },
    noteCard: {
      backgroundColor: "white",
      borderRadius: "8px",
      padding: "15px",
      boxShadow: "0 2px 4px rgba(0, 0, 0, 0.1)",
    },
    searchInput: {
      width: "100%",
      boxSizing: "border-box",
      padding: "12px 14px",
      marginBottom: "14px",
      border: "1px solid #d8d8e2",
      borderRadius: "8px",
      fontSize: "15px",
    },
    emptyState: {
      padding: "28px 16px",
      color: "#666",
      textAlign: "center",
    },
    noteHeader: {
      display: "flex",
      flexWrap: "wrap",
      gap: "10px",
      justifyContent: "space-between",
      alignItems: "center",
      fontSize: "16px",
      fontWeight: "bold",
      marginBottom: "10px",
      paddingTop: "10px",
    },
    deleteButton: {
      border: "none",
      background: "transparent",
      color: "#8a2635",
      cursor: "pointer",
      fontSize: "13px",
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
      width: isMobile ? "100%" : "calc(100% - 340px)",
      boxSizing: "border-box",
      backgroundColor: "#001F8B",
      borderRadius: "8px",
      padding: "12px 20px",
      position: "fixed",
      top: "auto",
      height: "250px",
      color: "white",
      justifyContent: "space-between",
      left: isMobile ? "0" : "340px",
      right: "0px",
      bottom: "0px",
    },
    textarea: {
      flex: 1,
      height: isMobile ? "180px" : "211px",
      width: "100%",
      maxWidth: "100%",
      boxSizing: "border-box",
      padding: "10px",
      borderRadius: "8px",
      border: "1px solid #ddd",
      fontSize: "14px",
      position: "static",
      marginLeft: "auto",
      marginRight: "auto",
    },
    sendButton: {
      backgroundColor: "transparent",
      border: "none",
      width: "80px",
      height: "80px",
      display: "grid",
      placeItems: "center",
      position: "absolute",
      top: "auto",
      bottom: "12px",
      right: "20px",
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
        {
          isMobile && (
            <button
              style={{ backgroundColor: "transparent", border: "none", color: "white", fontSize: "24px", cursor: "pointer",width:isMobile ? "auto" : "50px",height:isMobile ? "auto" : "50px", }} 
              onClick={() => window.history.back()}
            >
              {"<"}
            </button>
          )
        }
        <div style={styles.profileContainer}>
          <div style={styles.profileCircle}>{getInitials(groupName)}</div>
          <span style={styles.profileName}>{groupName}</span>
        </div>
      </header>

      <div style={styles.notesContainer}>
        <input
          type="search"
          aria-label="Search notes"
          placeholder="Search notes in this group..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={styles.searchInput}
        />
        {filteredNotes.length > 0 ? (
          filteredNotes.map(({ item, index }) => (
            <div key={index} style={styles.noteCard}>
              <div style={styles.noteHeader}>
                <span>{item.groupName}</span>
                <span>
                  {formatDate(item.createdon)} &bull; {item.creationTime}
                </span>
                <button
                  type="button"
                  style={styles.deleteButton}
                  aria-label="Delete note"
                  onClick={() => handleDeleteNote(index)}
                >
                  Delete
                </button>
              </div>
              <p style={styles.noteText}>{item.Notes}</p>
            </div>
          ))
        ) : (
          <p style={styles.emptyState}>
            {normalizedSearch ? "No notes match your search." : "No notes yet. Add your first note below."}
          </p>
        )}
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

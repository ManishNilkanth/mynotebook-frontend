import noteContext from "./noteContext";
import React, { useState } from "react";

const NoteState = (props) => {

    const [notes, setNotes] = useState([]);
    const HOST_URL = "http://localhost:5000/api/notes";

    const getAllNotes = async () => {
        try {
            const response = await fetch(`${HOST_URL}/getAllNotes`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                    "auth-token": localStorage.getItem("token")
                }
            });
            if (!response.ok) {
                throw new Error(`Response status: ${response.status}`);
            }
            const jsonData = await response.json();

            if (jsonData) {
                setNotes(jsonData);
            }
        } catch (error) {
            console.error(error.message);
        }
    }

    const addNote = async ({ title, tag, description }) => {
        try {
            const response = await fetch(`${HOST_URL}/create`, {
                method: "POST",
                headers: {
                    "Content-type": "application/json",
                    "auth-token": localStorage.getItem("token")
                },

                body: JSON.stringify({ title, tag, description })
            });

            const newNote = await response.json();
            if (newNote) {
                setNotes(prevNotes => prevNotes.concat(newNote));
            }

        } catch (error) {
            console.error("error: " + error.message);
        }
    };

    const deleteNote = async (noteId) => {
        try {
            const response = await fetch(`${HOST_URL}/deletenote/${noteId}`, {
                method: "DELETE",
                headers: {
                    "Content-type": "application/json",
                    "auth-token": localStorage.getItem("token")
                }
            });
            const removedNote = await response.json();
            if (removedNote) {
                setNotes(prevNotes =>
                    prevNotes.filter(note => note._id !== removedNote.note._id)
                );
            }

        } catch (error) {
            console.log("error :" + error.message);
        }

    };

    const updateNote = async ({ id, title, tag, description }) => {
        
        try {
            const response = await fetch(`${HOST_URL}/updatenote/${id}`, {
                method: "PUT",
                headers: {
                    "Content-type": "application/json",
                    "auth-token": localStorage.getItem("token")
                },
                body: JSON.stringify({ title: title, tag: tag, description: description })
            })
            const savedData = await response.json();
            setNotes(prevNotes => prevNotes.map((note)=> note._id === savedData._id ? savedData : note));
        }
        catch (error) {
            console.error(error);
        }
    }

    return (
        <noteContext.Provider value={{ notes, addNote, deleteNote, updateNote, getAllNotes, HOST_URL }}>
            {props.children}
        </noteContext.Provider>
    );
};

export default NoteState;

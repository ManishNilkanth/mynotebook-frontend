
import React, { useState, useEffect,useContext} from 'react';

import NoteContext from '../context/notes/noteContext';
import NoteItem from './NoteItem';

import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';

export default function Notes() {

    const { notes, getAllNotes, updateNote } = useContext(NoteContext);
    const navigate = useNavigate();

    // Controls whether the update modal is visible
    const [showUpdateModal, setShowUpdateModal] = useState(false);


    // Stores the details of the note being edited
    const [selectedNote, setSelectedNote] = useState({
        id: "",
        title: "",
        tag: "",
        description: ""
    });

    // Opens the update modal
    const openUpdateModal = (currentNote) => {
        // Store existing note details in state
        setSelectedNote({
            id: currentNote._id,
            title: currentNote.title,
            tag: currentNote.tag,
            description: currentNote.description
        });

        // Open the modal
        setShowUpdateModal(true);
    };

    // Closes the update modal
    const closeUpdateModal = () => {
        setShowUpdateModal(false);
    };

    // Updates state whenever the user types
    const handleInputChange = (event) => {

        const { name, value } = event.target;

        setSelectedNote((previousNote) => ({
            ...previousNote,
            [name]: value
        }));
    };

    // Submits updated note details
    const handleUpdateNote = async (event) => {

        event.preventDefault();
        await updateNote({
            id: selectedNote.id,
            tag: selectedNote.tag,
            title: selectedNote.title,
            description: selectedNote.description
        });

        closeUpdateModal();
    };

    // Fetch all notes when component loads
    useEffect(() => {
        if(localStorage.getItem("token"))
        {
            getAllNotes();
        }
        else{
            navigate("/login");
        }
        // eslint-disable-next-line
    }, []);

    return (
        <div className="container">

            <Modal show={showUpdateModal} onHide={closeUpdateModal} centered>

                <Modal.Header closeButton>
                    <Modal.Title>Update Note</Modal.Title>
                </Modal.Header>

                <Form onSubmit={handleUpdateNote}>

                    <Modal.Body>

                        {/* Note Title */}

                        <Form.Group className="mb-3">
                            <Form.Label>Note Title</Form.Label>

                            <Form.Control
                                type="text"
                                name="title"
                                value={selectedNote.title}
                                onChange={handleInputChange}
                                placeholder="Enter note title"
                                required
                            />
                        </Form.Group>

                        {/* Note Tag */}

                        <Form.Group className="mb-3">
                            <Form.Label>Note Tag</Form.Label>

                            <Form.Control
                                type="text"
                                name="tag"
                                value={selectedNote.tag}
                                onChange={handleInputChange}
                                placeholder="Enter note tag"
                            />
                        </Form.Group>

                        {/* Note Description */}

                        <Form.Group className="mb-3">
                            <Form.Label>Note Description</Form.Label>

                            <Form.Control
                                as="textarea"
                                rows={4}
                                name="description"
                                value={selectedNote.description}
                                onChange={handleInputChange}
                                placeholder="Enter note description"
                                required
                            />
                        </Form.Group>

                    </Modal.Body>

                    <Modal.Footer>

                        <Button
                            variant="secondary"
                            onClick={closeUpdateModal}
                        >
                            Close
                        </Button>

                        <Button
                            variant="primary"
                            type="submit"
                            disabled = {selectedNote.title.length < 5 || selectedNote.tag.length < 5 | selectedNote.description.length < 5}
                        >
                            Update Note
                        </Button>

                    </Modal.Footer>

                </Form>

            </Modal>

            {/* Display All Notes */}

            <div className="row my-3">

                <h1>My Notes</h1>

                {notes.map((currentNote) => (

                    <NoteItem
                        key={currentNote._id}
                        note={currentNote}
                        updateModal={openUpdateModal}
                    />

                ))}

            </div>

        </div>
    );
}

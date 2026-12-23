import React, { useContext, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Notes from './Notes';
import NoteContext from '../context/notes/noteContext';

export default function AddNotes() {
    const {addNote} = useContext(NoteContext);
    const [note, setNote] = useState({title : "",tag : "",description: ""});

    const handleTextChange = (event)=>{
        setNote({...note,[event.target.name]: event.target.value});
    }
    const handleSubmit = (event)=>{
        event.preventDefault();
        addNote(note);
        setNote({title : "",tag : "",description: ""});
    }
    return (
        <div className='container my-5'>
            <Form>
                <Form.Group className="mb-3" controlId="title">
                    <Form.Label>Note Title</Form.Label>
                    <Form.Control name='title' value={note.title} minLength={5}  required onChange={handleTextChange} type="text" placeholder="Enter note title here" />
                </Form.Group>

                <Form.Group className="mb-3" controlId="tag">
                    <Form.Label>Note Tage</Form.Label>
                    <Form.Control name='tag'  value={note.tag} minLength={5}  required type="text" onChange={handleTextChange} placeholder="Enter note tage here" />
                </Form.Group>
                 
                <Form.Group className="mb-3" controlId="description">
                    <Form.Label>Note Description</Form.Label>
                    <Form.Control name='description' minLength={5}  required   value={note.description} type="text" onChange={handleTextChange} as="textarea" rows={3} />
                </Form.Group>
                <Button disabled = {note.title.length < 5 || note.tag.length < 5 | note.description.length < 5} variant="primary" onClick={handleSubmit} type="submit">
                    Add Note
                </Button>
            </Form>
            <div className="container">
                <Notes />
            </div>
        </div>
    )
}

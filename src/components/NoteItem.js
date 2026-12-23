
import { useContext } from 'react';
import Card from 'react-bootstrap/Card';
import NoteContext from '../context/notes/noteContext';

export default function NoteItem(props) {
    const { note,updateModal } = props;
    const { deleteNote} = useContext(NoteContext);

    const handleEditClick = ()=>{
        updateModal(note);
    }
    return (
        <div className='col-md-3'>
            <Card className='my-3' style={{ width: '18rem' }}>
                <Card.Body>
                    <Card.Title>{note.title}</Card.Title>

                    <Card.Subtitle className="mb-2 text-muted">
                        {note.tag}
                    </Card.Subtitle>
                    <Card.Text>
                        {note.description}
                    </Card.Text>

                    <button type="button" className="btn btn-link text-dark p-0 mx-2" onClick={() =>deleteNote(note._id)}>
                        <i className="fa-regular fa-trash-can" style={{ pointerEvents: "none",cursor:"pointer" }}></i>
                    </button>
                    <button type="button" className="btn btn-link text-dark p-0 mx-2" onClick={handleEditClick}>
                        <i className="mx-2 fa-solid fa-pen-to-square" style={{ pointerEvents: "none",cursor:"pointer" }}></i>
                    </button>
                    
                </Card.Body>
            </Card>
        </div>
    );
}

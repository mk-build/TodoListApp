import { useState, useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import { dbGetEntries, dbEditEntry, dbDeleteEntry, dbSubmitEntry } from '../api/api';

export default function Entries() {

    const API_URL = "http://localhost:3000/api";

    const { owner } = useParams()

    const [entries, setEntries] = useState([])

    useEffect(() => {
        dbGetEntries(owner).then(setEntries)
    }, [owner])

    async function editEntry(content = null, complete = null, id) {

        const newEntry = await dbEditEntry(content, complete, id)
        const changedEntries = entries.filter((entry) => entry._id != id)
        setEntries([...changedEntries, newEntry])
    }

    async function deleteEntry(id) {

        dbDeleteEntry(id)
        setEntries(entries.filter((entry) => entry._id != id))
    }

    async function submitEntry(content) {

        const order = Math.max(-1, ...entries.map(e => e.order)) + 1
        const newEntry = await dbSubmitEntry(content, order, owner)
        setEntries(prev => [...prev, newEntry])
    }

    return (
        <div className='entries'>
            <h2>{owner}</h2>
            <ul>
                {[...entries]
                    .sort((a, b) => a.order - b.order)
                    .map((entry) => <Entry key={entry._id} id={entry._id} content={entry.content}
                        deleteEntry={deleteEntry} complete={entry.complete} editEntry={editEntry} />)}
            </ul>
            <NewEntry submitEntry={submitEntry} />
            <Link to="/">Back</Link>
        </div>
    )
}

function Entry(props) {

    const [edit, setEdit] = useState(false)
    const editRef = useRef()

    return (
        <li className={`entry ${props.complete ? "done" : ""}`} onClick={() => { if (!edit) props.editEntry(null, !props.complete, props.id) }}>

            {!edit && <>
                <p>{props.content}</p>
                <button className="EntryEdit" onClick={(e) => {
                    e.stopPropagation()
                    setEdit(true)
                }}>✎</button>
                <button className="entryDelete" onClick={(e) => {
                    e.stopPropagation()
                    if (confirm("Are you sure you want to delete this entry?")) {
                        props.deleteEntry(props.id)
                    }
                }}>X</button>
            </>}
            {edit && <>
                <input autoFocus type='text' ref={editRef} defaultValue={props.content} ></input>
                <button className="editSubmit" onClick={(e) => {
                    e.stopPropagation()
                    props.editEntry(editRef.current.value, null, props.id)
                    setEdit(false)
                }}>✓</button>
                <button className='editEntryReject' onClick={() => {
                    setEdit(false)
                }}>X</button>
            </>}
        </li>
    )
}

function NewEntry(props) {

    const [input, setInput] = useState(false)
    const inputRef = useRef()

    return (
        <div className='addEntry'>
            {!input && <div>
                <button className='addEntryButton' onClick={() => { setInput(true) }}>Add New Entry</button>
            </div>}
            {input && <div>
                <input autoFocus type="text" ref={inputRef} />
                <button className="addEntrySubmit" onClick={() => {
                    props.submitEntry(inputRef.current.value)
                    setInput(false)
                }}>Add</button>
                <button className="addEntryReject" onClick={() => { setInput(false) }}>X</button>
            </div>}
        </div>
    )
}
import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate, useParams } from 'react-router'

export default function Entries() {

    const API_URL = "http://localhost:3000/api";

    const { owner } = useParams()

    const [entries, setEntries] = useState([])

    useEffect(() => {
        async function load() {

            const url = API_URL + "/entries/" + owner
            const options = { method: 'GET' }

            const response = await fetch(url, options)

            if (!response.ok) return
            const json = await response.json()
            setEntries(json)
        }
        load()
    }, [owner])

    async function completeEntry(id) {

        const body = {
            complete: !entries.find((entry) => entry._id == id).complete
        }

        const url = API_URL + "/entries/" + id
        const options = {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        }

        const response = await fetch(url, options)
        if (!response.ok) return
        const json = await response.json()

        const updatedEntries = entries.filter((entry) => entry._id != id)
        setEntries([...updatedEntries, json])
    }

    async function deleteEntry(id) {

        const url = API_URL + "/entries/" + id
        const options = {
            method: 'DELETE'
        }
        const response = await fetch(url, options)
        if (!response.ok) return

        setEntries(entries.filter((entry) => entry._id != id))
    }

    async function submitEntry(content) {

        const body = {
            content: content,
            order: entries.length,
            complete: false,
            owner: owner
        }

        const url = API_URL + "/entries"
        const options = {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        }

        const response = await fetch(url, options)
        if (!response.ok) return
        const json = await response.json()

        setEntries(prev => [...prev, json])
    }

    return (
        <div className='entries'>
            <ul>
                {entries.map((entry) => <Entry key={entry._id} id={entry._id} content={entry.content} deleteEntry={deleteEntry} completeEntry={completeEntry} />)}
            </ul>
            <NewEntry submitEntry={submitEntry} />
        </div>
    )
}

function Entry(props) {

    return (
        <li className={`entry ${entry.complete ? "done" : ""}`} onClick={() => props.completeEntry(props._id)}>
            <p>{props.content}</p>
            <button className = "entryDelete" onClick={() => {
                if (confirm("Are you sure you want to delete this entry?")) {
                    props.deleteEntry(props.id)
                }
            }}>X</button>
        </li>


    )
}

function NewEntry(props) {

    const [input, setInput] = useState(false)
    const inputRef = useRef()

    return (
        <div className='addEntry'>
            {!input && <div>
                <button className='addEntryButton' onClick={() => { setInput(true) }}>Add new Entry</button>
            </div>}
            {input && <div>
                <input type="text" ref={inputRef} />
                <button className="addEntrySubmit"onClick={() => { props.submitEntry(inputRef.current.value); setInput(false) }}>Add</button>
                <button className="addEntryReject"onClick={() => { setInput(false) }}>X</button>
            </div>}
        </div>
    )
}
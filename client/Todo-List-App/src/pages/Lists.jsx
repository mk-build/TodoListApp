import { useEffect, useState, useRef } from "react"
import { Link } from "react-router";

export default function Lists() {

    const API_URL = "http://localhost:3000/api";

    const [lists, setLists] = useState([])

    useEffect(() => {
        async function load() {

            const url = API_URL + "/lists"
            const options = { method: 'GET' }

            const response = await fetch(url, options)

            if (!response.ok) return
            const json = await response.json()
            setLists(json)
        }
        load()
    }, [])

    async function editList(name, oldName, id) {

        const body = {
            name: name,
            oldName: oldName    // The old name is sent so the server can update the entries belonging to the list.
        }

        const url = API_URL + "/lists/" + id
        const options = {
            method: 'PUT',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        }

        const response = await fetch(url, options)
        if (!response.ok) return

        const json = await response.json()

        const updatedLists = lists.filter((list) => list._id != id)
        setLists([...updatedLists, json])
    }


    async function deleteList(id, name) {

        const url = API_URL + "/lists/" + id + "/" + name   // Name is sent to delete associated entries
        const options = {
            method: 'DELETE',
        }
        const response = await fetch(url, options)
        if (!response.ok) return

        setLists(lists.filter((list) => list._id != id))
    }

    async function submitList(name) {

        const body = {
            name: name,
            order: Math.max(-1, ...lists.map(e => e.order)) + 1,
        }

        const url = API_URL + "/lists"
        const options = {
            method: 'POST',
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(body)
        }

        const response = await fetch(url, options)
        if (!response.ok) return
        const json = await response.json()

        setLists(prev => [...prev, json])
    }

    return (
        <div className="lists">
            {[...lists]
                .sort((a, b) => a.order - b.order)
                .map((list) => <List key={list._id} name={list.name} id={list._id} editList={editList} deleteList={deleteList} />)}
            <NewList submitList={submitList} />
        </div>
    )
}

function List(props) {

    const [edit, setEdit] = useState(false)
    const editRef = useRef()

    return (
        <div className="list">

            {!edit && <>
                <Link to={props.name}>{props.name}</Link>
                <button className="editListButton" onClick={(e) => {
                    e.stopPropagation()
                    setEdit(true)
                }}>✎</button>
                <button className="ListDelete" onClick={() => {
                    if (confirm("Are you sure you want to delete this list?")) {
                        props.deleteList(props.id, props.name)
                    }
                }}>X</button>
            </>}
            {edit && <>
                <input autoFocus type="text" defaultValue={props.name} ref={editRef} />
                <button className="editListSubmit" onClick={(e) => {
                    e.stopPropagation()
                    props.editList(editRef.current.value, props.name, props.id)
                    setEdit(false)
                }}>✓</button>
                <button className="editListReject" onClick={(e) => {
                    e.stopPropagation()
                    setEdit(false)
                }}>X</button>
            </>}
        </div>
    )
}

function NewList(props) {

    const [input, setInput] = useState(false)
    const inputRef = useRef()

    return (
        <div className="addList">
            {!input && <div>
                <button className="addListButton" onClick={() => { setInput(true) }}>Add new List</button>
            </div>}
            {input && <div>
                <input type="text" ref={inputRef} />
                <button className="addListSubmit" onClick={() => {
                    props.submitList(inputRef.current.value)
                    setInput(false)
                }}>Add</button>
                <button className="addListReject" onClick={() => { setInput(false) }}>X</button>
            </div>}
        </div>
    )

}
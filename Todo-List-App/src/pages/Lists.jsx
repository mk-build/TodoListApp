import { useEffect, useState, useRef } from "react"
import { Link } from "react-router";
import { dbGetLists, dbEditList, dbDeleteList, dbSubmitList } from "../api/api";

export default function Lists() {

    const API_URL = "http://localhost:3000/api";

    const [lists, setLists] = useState([])

    useEffect(() => {
        dbGetLists().then(setLists)
    }, [])

    async function editList(name, oldName, id) {

        const newList = await dbEditList(name, oldName, id)
        const changedLists = lists.filter((list) => list._id != id)
        setLists([...changedLists, newList])
    }

    async function deleteList(id, name) {

        await dbDeleteList(id, name)
        setLists(lists.filter((list) => list._id != id))
    }

    async function submitList(name) {

        const order = Math.max(-1, ...lists.map(e => e.order)) + 1
        const newList = await dbSubmitList(name, order)
        setLists(prev => [...prev, newList])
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
                <button className="addListButton" onClick={() => { setInput(true) }}>Add New List</button>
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
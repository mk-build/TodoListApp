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

    async function submitList(name) {

        const body = {
            name: name,
            order: lists.length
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
            {lists.map((list) => <List key={list._id} name={list.name} />)}
            <NewList submitList={submitList} />
        </div>
    )
}

function List(props) {

    return (
        <div className="list">
            <Link to={props.name}>{props.name}</Link>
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
                <button className="addListSubmit" onClick={() => { props.submitList(inputRef.current.value); setInput(false) }}>Add</button>
                <button className="addListReject" onClick={() => { setInput(false) }}>X</button>
            </div>}
        </div>
    )

}
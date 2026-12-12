const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3000"

export async function dbGetLists() {
    const route = "lists"
    return request("GET", route)
}

export async function dbGetEntries(owner) {
    const route = "entries/" + owner
    return request("GET", route)
}

export async function dbEditList(name, oldname, id) {

    const route = "lists/" + id
    const body = {
        name: name,
        oldname: oldname
    }
    return request("PUT", route, body)
}

export async function dbEditEntry(content = null, complete = null, id) {

    const route = "entries/" + id
    const body = {}
    if (content != null) body.content = content
    if (complete != null) body.complete = complete

    return request("PUT", route, body)
}

export async function dbDeleteList(id, name) {

    const route = "lists/" + id + "/" + name
    return request("DELETE", route)
}

export async function dbDeleteEntry(id) {

    const route = "entries/" + id
    return request("DELETE", route)
}

export async function dbSubmitList(name, order) {

    const route = "lists"
    const body = {
        name: name,
        order: order
    }
    return request("POST", route, body)
}

export async function dbSubmitEntry(content, order, owner) {

    const route = "entries"
    const body = {
        content: content,
        order: order,
        complete: false,
        owner: owner
    }
    return request("POST", route, body)
}

async function request(method, route, body = null) {

    const url = API_URL + "/api/" + route
    const options = {
        method: method,
        headers: { "Content-Type": "application/json" },
    }
    if (body != null) options.body = JSON.stringify(body)

    const response = await fetch(url, options)

    if (!response.ok) throw new Error(method + " " + route + " Failed. Error status: " + response.status)
    const text = await response.text()
    return text ? JSON.parse(text) : null
}
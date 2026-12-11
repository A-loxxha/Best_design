import { useState, useEffect } from "react"

const API = import.meta.env.VITE_API_URL || "http://localhost:4000/measurements"

export default function Designs(){

    const [measurements, setMeasurements] = useState([])
    const [name, setName] = useState("")
    const [design, setDesign] = useState("")
    const [head, setHead] = useState("")
    const [torso, setTorso] = useState("")
    const [vertical, setVertical] = useState("")
    const [arms, setArms] = useState("")
    const [legs, setLegs] = useState("")
    const [search, setSearch] = useState("")
    const [editingId, setEditingId] = useState(null)
    const [editName, setEditName] = useState("")
    const [editDesign, setEditDesign] = useState("")
    const [editHead, setEditHead] = useState("")
    const [editTorso, setEditTorso] = useState("")
    const [editVertical, setEditVertical] = useState("")
    const [editArms, setEditArms] = useState("")
    const [editLegs, setEditLegs] = useState("")

    useEffect(() => {
        fetch(API)
        .then((response) => response.json())
        .then((data) => setMeasurements(data))
    }, [])

    function handleSubmit(event){
        event.preventDefault()
        const newMeasurement = { name, design, head, torso, vertical, arms, legs }

        fetch(API, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newMeasurement)
        })
        .then((response) => response.json())
        .then((data) => {
            setMeasurements([...measurements, data])
            setName("")
            setDesign("")
            setHead("")
            setTorso("")
            setVertical("")
            setArms("")
            setLegs("")
        })
    }

    function handleDelete(id){
        fetch(`${API}/${id}`, { method: "DELETE" })
        .then(() => {
            setMeasurements(measurements.filter((measurement) => measurement._id !== id))
        })
    }

    function startEdit(measurement){
        setEditingId(measurement._id)
        setEditName(measurement.name)
        setEditDesign(measurement.design)
        setEditHead(measurement.head)
        setEditTorso(measurement.torso)
        setEditVertical(measurement.vertical)
        setEditArms(measurement.arms)
        setEditLegs(measurement.legs)
    }

    function handleUpdate(id){
        fetch(`${API}/${id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: editName,
                design: editDesign,
                head: editHead,
                torso: editTorso,
                vertical: editVertical,
                arms: editArms,
                legs: editLegs
            }),
        })
        .then((response) => response.json())
        .then((updatedData) => {
            setMeasurements(measurements.map((measurement) => (measurement._id === id ? updatedData : measurement)))
            setEditingId(null)
        })
    }

    const filteredMeasurements = measurements.filter((measurement) =>
        (measurement.name || "").toLowerCase().includes(search.toLowerCase())
    )

    return(
        <div>
            <div className="m-3">
                <form className="form-control" onSubmit={handleSubmit}>
                    <label className="form-label">Customer_Name</label><input className="form-control" type="text" value={name} onChange={(event) => setName(event.target.value)}/>
                    <label className="form-label">Design</label><input className="form-control" type="text" value={design} onChange={(event) => setDesign(event.target.value)}/>
                    <label className="form-label">Head, Neck and Shoulders</label><input className="form-control" type="text" value={head} onChange={(event) => setHead(event.target.value)}/>
                    <label className="form-label">Torso Circumference</label><input className="form-control" type="text" value={torso} onChange={(event) => setTorso(event.target.value)}/>
                    <label className="form-label">Torso_Widths & Vertical_Lengths</label><input className="form-control" type="text" value={vertical} onChange={(event) => setVertical(event.target.value)}/>
                    <label className="form-label">Arms & Hands</label><input className="form-control" type="text" value={arms} onChange={(event) => setArms(event.target.value)}/>
                    <label className="form-label">Lower_Body and Legs</label><input className="form-control" type="text" value={legs} onChange={(event) => setLegs(event.target.value)}/>
                    <button className="mt-3 btn btn-primary" type="submit">Submit</button>
                </form>
            </div>

            <div>
                <h3 className="p-4">Search</h3>
                <form className="d-flex m-4" role="search" onSubmit={(event) => event.preventDefault()}>
                    <label className="p-3">Search</label>
                    <input className="form-control" placeholder="Search By Customer_Name" type="text" value={search} onChange={(event) => setSearch(event.target.value)}/>
                </form>
            </div>

            <div className="m-3 border rounded-3 overflow-auto">

                {/* TABLE: tablets and desktops */}
                <div className="d-none d-md-block table-responsive">
                    <table className="table">
                        <thead className="table-primary">
                            <tr>
                                <th>Customer_Name</th>
                                <th>Design</th>
                                <th>Head, Neck and Shoulders</th>
                                <th>Torso Circumference</th>
                                <th>Torso_Widths & Vertical_Lengths</th>
                                <th>Arms & Hands</th>
                                <th>Lower_Body and Legs</th>
                                <th></th>
                            </tr>
                        </thead>
                        <tbody>
                            {filteredMeasurements.map((measurement) => (
                                <tr className="table-light" key={measurement._id}>
                                    {editingId === measurement._id ? (
                                    <>
                                        <td><input className="form-control" value={editName} onChange={(event) => setEditName(event.target.value)} /></td>
                                        <td><input className="form-control" value={editDesign} onChange={(event) => setEditDesign(event.target.value)} /></td>
                                        <td><input className="form-control" value={editHead} onChange={(event) => setEditHead(event.target.value)} /></td>
                                        <td><input className="form-control" value={editTorso} onChange={(event) => setEditTorso(event.target.value)} /></td>
                                        <td><input className="form-control" value={editVertical} onChange={(event) => setEditVertical(event.target.value)} /></td>
                                        <td><input className="form-control" value={editArms} onChange={(event) => setEditArms(event.target.value)} /></td>
                                        <td><input className="form-control" value={editLegs} onChange={(event) => setEditLegs(event.target.value)} /></td>
                                        <td>
                                            <button className="btn btn-secondary m-1" onClick={() => handleUpdate(measurement._id)}>Update</button>
                                            <button className="btn btn-outline-secondary m-1" onClick={() => setEditingId(null)}>Cancel</button>
                                        </td>
                                    </>
                                    ) : (
                                    <>
                                        <td>{measurement.name}</td>
                                        <td>{measurement.design}</td>
                                        <td>{measurement.head}</td>
                                        <td>{measurement.torso}</td>
                                        <td>{measurement.vertical}</td>
                                        <td>{measurement.arms}</td>
                                        <td>{measurement.legs}</td>
                                        <td>
                                            <button className="btn btn-info m-1" onClick={() => startEdit(measurement)}>Edit</button>
                                            <button className="btn btn-danger m-1" onClick={() => handleDelete(measurement._id)}>Delete</button>
                                        </td>
                                    </>
                                    )}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {/* CARDS: phones */}
                <div className="d-md-none">
                    {filteredMeasurements.map((measurement) => (
                        <div className="card mb-3 shadow-sm" key={measurement._id}>
                            <div className="card-body">
                                {editingId === measurement._id ? (
                                <>
                                    <input className="form-control mb-2" placeholder="Customer name" value={editName} onChange={(event) => setEditName(event.target.value)} />
                                    <input className="form-control mb-2" placeholder="Design" value={editDesign} onChange={(event) => setEditDesign(event.target.value)} />
                                    <input className="form-control mb-2" placeholder="Head, Neck and Shoulders" value={editHead} onChange={(event) => setEditHead(event.target.value)} />
                                    <input className="form-control mb-2" placeholder="Torso Circumference" value={editTorso} onChange={(event) => setEditTorso(event.target.value)} />
                                    <input className="form-control mb-2" placeholder="Torso Widths & Vertical Lengths" value={editVertical} onChange={(event) => setEditVertical(event.target.value)} />
                                    <input className="form-control mb-2" placeholder="Arms & Hands" value={editArms} onChange={(event) => setEditArms(event.target.value)} />
                                    <input className="form-control mb-2" placeholder="Lower Body and Legs" value={editLegs} onChange={(event) => setEditLegs(event.target.value)} />

                                    <button className="btn btn-secondary m-1" onClick={() => handleUpdate(measurement._id)}>Update</button>
                                    <button className="btn btn-outline-secondary m-1" onClick={() => setEditingId(null)}>Cancel</button>
                                </>
                                ) : (
                                <>
                                    <h5 className="card-title">{measurement.name}</h5>
                                    <h6 className="card-subtitle mb-3 text-muted">{measurement.design}</h6>

                                    <p className="mb-1"><strong>Head, Neck & Shoulders:</strong> {measurement.head}</p>
                                    <p className="mb-1"><strong>Torso Circumference:</strong> {measurement.torso}</p>
                                    <p className="mb-1"><strong>Widths & Vertical Lengths:</strong> {measurement.vertical}</p>
                                    <p className="mb-1"><strong>Arms & Hands:</strong> {measurement.arms}</p>
                                    <p className="mb-3"><strong>Lower Body & Legs:</strong> {measurement.legs}</p>

                                    <button className="btn btn-info m-1" onClick={() => startEdit(measurement)}>Edit</button>
                                    <button className="btn btn-danger m-1" onClick={() => handleDelete(measurement._id)}>Delete</button>
                                </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
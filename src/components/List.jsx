import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function List(){

    const [title, setTitle] = useState();
    const [description, setDescription] = useState();

    const [list, setList] = useState([]);
    const [loading, setLoading] = useState(false);

    const [tout, setTout] = useState();

    const handleCreate = () => {
        console.log(title, description);
        setLoading(true);
        const url = 'https://randomproject247-default-rtdb.asia-southeast1.firebasedatabase.app/todolist.json';

        const data = {
            id: Date.now(),
            title: title,
            description: description
        }
        ;(async ()=>{
            try {
                const response = await axios.post(url, data);
                console.log(response.data);
                setLoading(false)
                setTitle('');
                setDescription('');
            } catch (error) {
                console.error(error);
                setLoading(false)
            }
        })()
    }

    const handleDelete = (id) => {
        console.log(id);
        if(!confirm('Are you sure?')){ return; }
        const url = `https://randomproject247-default-rtdb.asia-southeast1.firebasedatabase.app/todolist/${id}.json`;
        ;(async ()=>{
            try {
                setLoading(true);
                const response = await axios.delete(url);
                console.log(response.data);
                setLoading(false);
            } catch (error) {
                console.error(error);
                setLoading(false);
            }
        })()
    }

    const handleUpdate = (id, obj) => {
        console.log(obj);
        const url = `https://randomproject247-default-rtdb.asia-southeast1.firebasedatabase.app/todolist/${id}.json`;
        
        setList(prevItems =>
            prevItems.map(item =>
                item.firebaseKey === id ? {firebaseKey: id, title: obj.title, description: obj.description, id: obj.id} : item
            )
        );
      
        clearTimeout(tout);
        setTout(setTimeout(()=>{
            ;(async ()=>{
                        const data = obj;
                        try {
                            setLoading(true);
                            const response = await axios.put(url, data);
                            console.log(response.data);
                            setLoading(false);
                        } catch (error) {
                            console.error(error);
                            setLoading(false);
                        }
                    })()
        }, 5000));
    }

    useEffect(()=>{
        const url = 'https://randomproject247-default-rtdb.asia-southeast1.firebasedatabase.app/todolist.json';
        ;(async ()=>{
            try {
                const response = await axios.get(url);
                //console.log(response.data);
                const data = response.data;
                const arr = data
                    ? Object.entries(data).map(([key, value]) => ({
                        ...value,
                        firebaseKey: key // Optionally keep the key
                    }))
                    : [];
                setList(arr);
                console.log(arr);
            } catch (error) {
                console.error(error);
            }
        })()
    }, [loading])

    return (
        <>
            <div className="container">
                <div className="row">
                    <div className="col-md-12">
                        <input type="text" name="title" className="form-control" placeholder="Enter title" value={title} onChange={(e)=>{setTitle(e.target.value)}}/>
                        <textarea name="discription" className="form-control mt-2" placeholder="Description" value={description} onChange={(e)=>{setDescription(e.target.value)}}></textarea>
                        <button className="btn btn-primary w-100 mt-2" onClick={()=>{handleCreate();}}>Create</button>
                    </div>
                    <div className="col-md-12">
                        
                        <h1 className="my-4">List</h1>
                        { loading && <div className="alert alert-warning">Loading...</div>}
                        {list.sort((a, b) => b.id - a.id).map((item, index)=>(
                            <>
                            <div className="d-block shadow p-4 my-2 rounded-4" key={item.firebaseKey}>
                            
                            <input 
                                type="text" 
                                value={item.title} 
                                onChange={
                                    (e)=>{
                                        handleUpdate(item.firebaseKey, {
                                            id: item.id,
                                            title: e.target.value, 
                                            description: item.description
                                            })
                                        }} 
                                className="form-control"/>
                
                            <textarea 
                                value={item.description} 
                                onChange={
                                    (e)=>{
                                        handleUpdate(item.firebaseKey, {
                                            id: item.id,
                                            title: item.title, 
                                            description: e.target.value
                                        })
                                    }
                                } 
                                className="form-control mt-2" style={{height: '200px'}}></textarea>
                            
                            <button className="btn btn-sm btn-danger mt-2" onClick={()=>{handleDelete(item.firebaseKey)}}>Delete</button>
                            <button className="btn btn-sm btn-success mt-2 ms-2" onClick={()=>{
                                handleUpdate(item.firebaseKey, {
                                            id: Date.now(),
                                            title: item.title, 
                                            description: item.description
                                        })
                            }}>Move Up</button>
                            </div>
                            </>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}
import posts from "../postData.js";


// INDEX
const index = (req, res) => {
    res.json(posts);
}


// SHOW
const show = (req, res) => {
    const id = parseInt(req.params.id);
    const post = posts.find((p) => p.id === id);
    res.json(post)
}


// STORE
const store = (req, res) => {
    res.send("Creazione nuovo post")
}


// UPDATE
const update = (req, res) => {
    const id = req.params.id;
    res.send("Aggiorno completamente il post n. "+ id);
}



// MODIFY
const modify = (req, res) => {
    const id = req.params.id;
    res.send("Aggiorno parzialmente il post n. " + id);
}



// DESTROY
const destroy = (req, res) => {
    const id = req.params.id;
    res.send("Elimino il post n. " + id);
}




export default {index, show, store, update, modify, destroy} ;
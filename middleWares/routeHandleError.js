export default function handleError(err, req, res, next){
    res.status(500);
    res.json({
        error: "Server error",
        message: "Errore interno del server"
    })
}
import posts from "../postData.js"

export default function checkPostExist(req, res, next) {
  const id = parseInt(req.params.id);
  const currentPost = posts.find((p) => p.id === id);

  if (!currentPost) {
    res.status(404);
    res.json({
      error: 404,
      message: "Post not found",
    });
  }

  next();
}

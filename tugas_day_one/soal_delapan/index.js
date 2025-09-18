import { getPost } from "./postService.js";

async function showPost() {
    const posts = await getPost();

    console.log("5 Post pertama:");
    const firstFivePosts = posts.slice(0, 5);
    firstFivePosts.forEach(post => {
        console.log(`${post.id}. ${post.title}`);
    });
};
showPost();
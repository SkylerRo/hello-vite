export const data = [
    {
        animal: "cat",
        image: new URL("../assets/cat.jpeg", import.meta.url).href
    },
    {
        animal: "dog",
        image: new URL("../assets/dog.jpeg", import.meta.url).href
    },
    {
        animal: "not found",
        image: new URL("../assets/notfound.jpg", import.meta.url).href
    }
]
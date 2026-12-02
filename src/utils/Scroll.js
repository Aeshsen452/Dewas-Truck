export const scrollTop = () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

export const scrollDown = () => {
    window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth"
    });
}
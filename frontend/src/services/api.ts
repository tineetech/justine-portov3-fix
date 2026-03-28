export const BE_URL = import.meta.env.VITE_BACKEND_URL;
export const API_URL = import.meta.env.VITE_BACKEND_URL + "/api";

export const checkImage = (url: string, callback: any) => {
    const img = new Image()

    img.onload = () => callback(true)
    img.onerror = () => callback(false)

    img.src = url
}
export const fetchProjects = ({setProjects}: any) => {
    fetch(API_URL + '/projects')
        .then((res) => res.json())
        .then(data => {
            setProjects(data.data)
            console.log(data)
        })
}
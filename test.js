
const createEliments=(arr)=>{
    console.log(arr)
    const htmlElements=arr.map(el => `<span class="btn">${el}</span>`)
    console.log(htmlElements.join(" "))
};

const synonyum =["hello","hi","konnichiwa"]
createEliments(synonyum)


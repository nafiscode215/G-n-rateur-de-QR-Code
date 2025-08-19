const inputData = document.getElementById("inputData")
const displayText = document.getElementById("displayText")
const displayImage = document.getElementById("displayImage")

displayImage.classList.add("hidden")

const generateQrCode = () => {
    if (inputData.value != "") {
        displayImage.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${inputData.value}.com`
        displayText.classList.add("hidden")
        displayImage.classList.remove("hidden")
        displayImage.classList.add("visible")
    }else{
        inputData.classList.add("error")
        setTimeout(()=> {
            inputData.classList.remove("error")
        }, 1000)

    }
}
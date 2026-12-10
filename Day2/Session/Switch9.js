let tombol = "ESC";

switch (tombol) {
    case "W":
        console.log(`Tombol ${tombol}: Karakter maju!`)
        break
    case "A":
        console.log(`Tombol ${tombol}: Karakter mundur!`)
        break
    case "S":
        console.log(`Tombol ${tombol}: Karakter gerak kekiri!`)
        break
    case "D":
        console.log(`Tombol ${tombol}: Karakter gerak kekanan!`)
        break
    case "SPACE":
        console.log(`Tombol ${tombol}: Karakter melompat!`)
        break
    case "ESC":
        console.log(`Tombol ${tombol}: Pause`)
        break

    default:
        console.log("Tombol tidak valid")
        break
}



//Tombol SPACE: Karakter melompat!
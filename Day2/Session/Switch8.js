let statusCode = 404;

switch (statusCode) {
    case 200:
        console.log(`Status ${statusCode}: OK`)
        break
    case 404:
        console.log(`Status ${statusCode}: Not Found - Halamat tidak ditemukan`)
        break
    case 500:
        console.log(`Status ${statusCode}: Internal server error`)
        break
    case 403:
        console.log(`Status ${statusCode}: Forbidden`)
        break
    default:
        console.log("Unknown Status")
        break
}



//Status 404: Not Found - Halaman tidak ditemukan
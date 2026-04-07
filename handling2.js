function parseData (parsingdong){
    try {
        let hasil = JSON.parse(parsingdong)
        console.log(hasil)
    } catch (error) {
        console.log(error.message)
        console.log("JSON nggak valid")
    }
}

parseData('{nama": "Saleem"}');

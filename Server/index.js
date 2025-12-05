import express from 'express'

const app = express()
const port = 4500


app.get('/api/products', (req, res)=>{
    
     const products = [
            {
                id: 1,
                name: "Table Wooden",
                price: "$200"
            },
            {
                id: 2,
                name: "T-shirt",
                price: "$45"
            },
            {
                id: 3,
                name: "Bat",
                price: "$120"
            },
            {
                id: 4,
                name: "Phone",
                price: "$800"
            },
            {
                id: 5,
                name: "Tree Pot",
                price: "$10"
            },
            {
                id: 6,
                name: "Shoe",
                price: "$400"
            },
        ]


        if(req.query.search) {
            const filterPro = products.filter((product=> product.name.includes(req.query.search)))
            res.send(filterPro)
            return;
        }





    setTimeout(()=>{
        res.send(products)
    }, 4000)
})

app.listen(port, ()=>{
    console.log("Server is running 4500 port");
    
})



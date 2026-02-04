import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs')

const cats = [{
    name: 'Whiskers',
    age: 3,
    breed: 'Siamese'
}, {
    name: 'Mittens',
    age: 5,
    breed: 'Maine Coon'
},{
    name: "miow",
    age: 3,
    breed: "fur"
    }]


app.get('/', (req, res) => {
    const { minAge } = req.query;
    if (req.query.minAge){
        var filtered = cats;
        filtered = cats.filter(c => c.age > parseInt(req.query.minAge))
        console.log(req.url)
        res.render('cats', {cats:filtered, minAge})
    }
    return res.render('cats',{cats, minAge})
})

app.listen(3000)
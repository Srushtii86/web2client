import express from 'express';
import path from 'path';
import {fileURLToPath} from 'url';

const file = fileURLToPath(import.meta.url);
const dir = path.dirname(file);

const app = express();

app.use(express.json());
app.use(express.static('public'));
app.get('/', (req, res)=>{
    res.sendFile(path.join(dir, 'public', 'index.html'));
});


app.listen(4000, (()=>{
    console.log("Client application started");
    console.log('REST API URL : http://localhost:4000');
}));
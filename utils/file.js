const fs = require('fs').promises;
const filepath = './database.json';

async function readData(){
    try{
        const data = await fs.readFile(filepath, "utf-8");
        return JSON.parse(data);
    }catch (error){
        console.error("Error reading file:", error);
    }
}
async function writeData(data){
    try{
        const data = await fs.writeFile(filepath, JSON.stringify(data, null, 2));
    }catch (error){
        console.error("Error reading file:", error);
    }
}

module.exports = {
    readData,
    writeData
}

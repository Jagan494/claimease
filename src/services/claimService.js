import multer from "multer"
import { uploadClaimRepo } from "../repositories/policyRepository.js";
import fs from "fs" 
import os from "os"
import path from "path";

import { v4 as uuidv4 } from 'uuid'; 
export const claimService = async(req,res) => {
    try {
        
       if (!req.file) {
            throw new Error('No file uploaded or file is not a PDF.')
        }
        console.log(req)

        const policyId = req.params.id;
        const user =  req.user 
        const s3Key = `${policyId}/${uuidv4()}_${req.file.originalname}`;
        console.log(s3Key)
        const claimRes = await uploadClaimRepo(policyId, s3Key, req.file, user)

        
        // fs.writeFileSync((path.join(process.cwd(), 'temp_claim.pdf')), "dummy data")
        // const bufferData = fs.readFileSync((path.join(process.cwd(), 'temp_claim.pdf')))
        // console.log(bufferData.toLocaleString())

        // const filePath = path.join(process.cwd(), 'uploads', 'claim.pdf');
        // console.log('Resolved path:', path.resolve(filePath));
        // console.log('Extension:', path.extname(filePath));
        // console.log('Filename:', path.basename(filePath));

        // Delete file
        // fs.unlink(path.join(process.cwd(), ''), (err) => {
        //     if (err) throw err;
        //     console.log('File deleted');
        // });

        const reader = fs.createReadStream((path.join(process.cwd(),'claims.csv')))
        reader.on('data',(chunk)=>{
            console.log(chunk.toString());
        })
        const writableStream = fs.createWriteStream('output.txt');
        // Pipe the data from readable to writable stream
        reader.pipe(writableStream);

        // Handle completion and errors
        writableStream.on('finish', () => {
        console.log('File copy completed!');
        });
        
        // // Access file details via req.file
        // console.log('File uploaded to:', req.file);
        
        
        
    } catch (error) {
        console.log("error in claimService: ", error.message)
        throw new Error(error)
    }
}
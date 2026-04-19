// // seed.js
// import pkg from 'pg';
import { faker } from '@faker-js/faker';
import fs from "fs"
// import { configDotenv } from 'dotenv';



// const { Pool } = pkg;

// const pool = new Pool({
//   user: 'postgres',
//   host: 'localhost',
//   database: 'quickbuy',
//   password: 'asdfghjkl',
//   port: 5432,
// });
// async function linkPoliciesToUsers() {
//   try {
//     // Step 1: Get all customers
//     const usersRes = await pool.query(
//       "SELECT id FROM users WHERE role = 'customer'"
//     );
//     const users = usersRes.rows;

//     if (users.length === 0) {
//       console.log("❌ No customer users found");
//       return;
//     }

//     // Step 2: Get all policies
//     const policiesRes = await pool.query("SELECT id FROM policies");
//     const policies = policiesRes.rows;

//     // Step 3: Assign random user to each policy
//     for (let policy of policies) {
//       const randomUser =
//         users[Math.floor(Math.random() * users.length)];

//       await pool.query(
//         "UPDATE policies SET user_id = $1 WHERE id = $2",
//         [randomUser.id, policy.id]
//       );

//       console.log(`Policy ${policy.id} → User ${randomUser.id}`);
//     }

//     console.log("✅ Linking completed");
//     process.exit();
//   } catch (err) {
//     console.error("❌ Error:", err);
//     process.exit(1);
//   }
// }

// linkPoliciesToUsers();

// import { createClient } from "redis";

// const client = createClient();

// client.on('error', err => console.log('Redis Client Error', err));

// await client.connect();
// await client.set('Name', 'Jagan');
// const value = await client.get('name');
// console.log(value); // >>> value


// await client.hSet('user-session:123', {
//     name: 'John',
//     surname: 'Smith',
//     company: 'Redis',
//     age: 29
// })

// let userSession = await client.hGetAll('user-session:123');
// console.log(JSON.stringify(userSession))



// document.addEventListener('DOMContentLoaded', () => {
//     console.log("script executed")
//     const uploadForm = document.getElementById("uploadForm")

//     uploadForm.addEventListener('submit', async (e) => {
//         e.preventDefault()

//         const fileInput = document.getElementById('claimFile')
//         const file = fileInput.files[0]
//         console.log(fileInput.files[0])

//         const formData = new FormData()
//         formData.append('claimPdf', file)
//         formData.append('user', 'jagan')

//         try {
//             for (let [key, value] of formData.entries()) {
//                 console.log(key, value);
//             }
//             const response = await fetch('http://localhost:3000/upload-claim',{
//                 method : 'POST',
//                 body: formData
//             })
//         } catch (error) {
            
//         }
//     })
// })

// const generateClaimRecord = () => {
//     return {
//         policyId: `POL${faker.number.int({ min: 10000, max: 99999 })}`,
//         customerName: faker.person.fullName(),
//         claimAmount: faker.number.int({ min: 5000, max: 500000 }),
//         claimDate: faker.date.past({ years: 2 }).toISOString().split('T')[0]
//     }
// }

// function generateClaims(count = 10) {
//   return Array.from({ length: count }, generateClaimRecord);
// }

// const convertToCSV = (fakeClaims) =>{
//     const headers = ['policyId', 'customerName', 'claimAmount', 'claimDate'];
//     const rows = fakeClaims.map(r => `${r.policyId},${r.customerName},${r.claimAmount},${r.claimDate}`);
//     return [headers.join(','), ...rows].join('\n');
// }   

// const fakeClaims = generateClaims(100000);
// const csvData = convertToCSV(fakeClaims);
// fs.writeFileSync('claims.csv', csvData, 'utf8');
// console.log('CSV file created: claims.csv');


import cluster from 'cluster';
import os from 'os'
import express from 'express'

if(cluster.isPrimary){
    console.log(`process running ${process.pid}`)
    for (let index = 0; index < os.availableParallelism(); index++) {
        cluster.fork()
    }
    cluster.on('exit',(worker)=>{
        cluster.fork()
    })
}else{
    const app = express()
    app.get('/',(req,res) => {
        res.send(`Hello from Worker ${process.pid}`)
    })

    app.listen(8000, ()=>{
        console.log(`Worker ${process.pid}`)
    })
}

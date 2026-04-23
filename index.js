// const express = require('express');
// const port = 3000;
// const app = express();
// app.use(express.json());

// let dataa = [{ name: 'ramos' }];
// app.get('/', (req, res) => {
//     res.send('Hello World!');
// });

// app.get('/data', (req, res) => {   
//     const data = {
//         message: 'This is some data from the server',
//         timestamp: new Date()
//     };
//     res.json(data); 
//     }   
// );

// app.get("/theboys", (req, res) => {
//     const users = [
//         { id: 1, name: "Billy butcher" },
//         { id: 2, name: "Mother's Milk" },
//         { id: 3, name: "Hughie Campbell" },
//         { id: 4, name: "Frenchie" },
//         { id: 5, name: "Kimiko" },
//     ];
//     res.json(users);
// });

// app.get("/theboys/:id", (req, res) => {
//     const userId = parseInt(req.params.id);
//     const users = [
//         { id: 1, name: "Billy butcher" },
//         { id: 2, name: "Mother's Milk" },
//         { id: 3, name: "Hughie Campbell" },
//         { id: 4, name: "Frenchie" },
//         { id: 5, name: "Kimiko" },
//     ];
//     const user = users.find(u => u.id === userId);
//     if (user) {
//         res.json(user);
//     }

//     else {
//         res.status(404).json({ error: "User not found" });
//     }   

// });


// app.get("/theboys/:id/:name", (req, res) => {
//     const userId = parseInt(req.params.id);
//     const userName = req.params.name;
//     const users = [
//         { id: 1, name: "Billy b utcher" , description: "The leader of The boys known for ruthfulness and hatred for supes" },
//         { id: 2, name: "Mother's Milk" , description: "A loyal and dependable member of The boys. He is known for his strength and strategic thinking." },
//         { id: 3, name: "Hughie Campbell" , description: "A young and inexperienced member of The boys ,he brings the human and hope side of the gang" },
//         { id: 4, name: "Frenchie" , description: "A skilled fighter and a loyal member of The boys. He is known for his resourcefulness and street smarts."},
//         { id: 5, name: "Kimiko" , description: "A mute and deadly member of The  boys. She is known for her superhuman strength and agility." },
//     ];
//     const user = users.find( u => u.id === userId && u.name.toLowerCase() === userName.toLowerCase() );
//     if (user) {
//         res.json(user);
//     }
//     else{
//         res.status(404).json({ error: "User not found" });
//     }
// });

// app.get("/theboys/:id/:name/:description", (req, res) => {
//     const userId = parseInt(req.params.id);
//     const userName = req.params.name;
//     const userDescription = req.params.description;
//     const users = [
//         { id: 1, name: "Billy butcher" , description: "The leader of The boys known for ruthfulness and hatred for supes" },
//         { id: 2, name: "Mother's Milk" , description: "A loyal and dependable member of The boys. He is known for his strength and strategic thinking." },
//         { id: 3, name: "Hughie Campbell" , description: "A young and inexperienced member of The boys ,he brings the human and hope side of the gang" },
//         { id: 4, name: "Frenchie" , description: "A skilled fighter and a loyal member of The boys. He is known for his resourcefulness and street smarts."},
//         { id: 5, name: "Kimiko" , description: "A mute and deadly member of The  boys. She is known for her superhuman strength and agility." },
//     ];
//     const user = users.find( u => u.id === userId && u.name.toLowerCase() === userName.toLowerCase() && u.description.toLowerCase() === userDescription.toLowerCase() );
//     if (user) {
//         res.json(user);
//     }
//     else{
//         res.status(404).json({ error: "User not found" });
//     }
// });



// app.get("/theseven", (req, res) => {
//     const  members = [
//             { id: 1, name: "Homelander" },
//             { id: 2, name: "Queen Maeve" },
//             { id: 3, name: "A-Train" },
//             { id: 4, name: "The Deep" },
//             { id: 5, name: "Black Noir" },
//             { id: 6, name: "Starlight" },
//             { id: 7, name: "Stormfront" },
//         ]
//     res.json(members);

// });

// app.get("/theseven/:id", (req, res) => {
//     const memberId = parseInt(req.params.id);
//     members = [
//             { id: 1, name: "Homelander" , description: " the leader of The Seven, known for his immense power and ruthless nature." },
//             { id: 2, name: "Queen Maeve", description: "A member of The Seven, known for her strength and combat skills. She is often seen as a symbol of hope and justice." },
//             { id: 3, name: "A-Train" , description: "A member of The Seven, known for his super speed. He is often portrayed as arrogant and self-centered." },
//             { id: 4, name: "The Deep" , description: "A member of The Seven, known for his ability to communicate with sea creatures. He is often depicted as a comedic character with a troubled past." },
//             { id: 5, name: "Black Noir" , description: "A mysterious and silent member of The Seven, known for his combat skills and stealth. He is often portrayed as a dark and enigmatic figure." },
//             { id: 6, name: "Starlight" , description: "A member of The Seven, known for her ability to emit powerful light. She is often depicted as a symbol of hope and morality within the group." },
//             { id: 7, name: "Stormfront" , description: "A member of The Seven, known for his ability to manipulate electricity and weather. He is often portrayed as a charismatic and controversial figure with a dark past." },
//         ] 
//         const member  = members.find(m => m.id === memberId);
//         if (member) {
//             res.json(member);
//         }
//         else {
//             res.status(404).json({ error: "Member not found" });
//         }
// }); 

// app.get("/payback", (req, res) => {
//     const paybackMembers = [
//         { id: 1, name: "solider boy" },
//         { id: 2, name: "Black Noir" },
//         { id: 3, name: "Crimson Countess:" },
//         { id: 4, name: "Gunpowder" },
//         { id: 5, name: "Mindstorm" },
//         { id: 6, name: "TNT Twins " },
//         { id: 7, name: "Swatto" },
//     ];
//  res.send(`${JSON.stringify(paybackMembers)})`);});    

// app.get("/payback/:id", (req,res)=>{
//     const membersId = parseInt(req.params.id);
//      const paybackMembers = [
//         { id: 1, name: "solider boy", description: "A member of the Payback team, known for his loyalty and combat skills was an abusive, narcissistic bully who constantly insulted, physically beat, and undermined his teammates." },
//         { id: 2, name: "Black Noir", description: "A member of the Payback team, known for his mysterious nature and combat abilities." },
//         { id: 3, name: "Crimson Countess:", description: "A member of the Payback team, known for her leadership and tactical skills." },
//         { id: 4, name: "Gunpowder", description: "A member of the Payback team, known for his explosive abilities and reckless behavior." },
//         { id: 5, name: "Mindstorm", description: "A member of the Payback team, known for his psychic powers and strategic mind." },
//         { id: 6, name: "TNT Twins ", description: "A member of the Payback team, known for their synchronized explosive attacks." },
//         { id: 7, name: "Swatto", description: "A member of the Payback team, known for his agility and stealth capabilities." },
//     ];

//     const member = paybackMembers.find( p=> p.id === membersId)
//     if (member){
//         res.json(member)
//     } else {
//             res.status(404).json({ error: "Member not found" });
//         }
// })
  

// app.post('/api/data1', (req,res)=>{
//     const newData = req.body;
//     console.log(newData);
//     dataa.push(newData);
//     res.status(201).json(newData);
// })


// app.delete('/api/data1', (req,res)=>{
//     const newData = req.body;
//     console.log(newData);
//     dataa.pop(newData)
//     res.status(200).json({ message: "Data deleted successfully" });
// })
// app.listen(port, () => {
//     console.log(`Server is running on port ${port}`);
// });

